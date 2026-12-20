// Ground contact. Pure geometry shared by the trajectory, the renderer and the tests.
//
// `alt` in a landing path is the height of the lowest tyre (or, gear up, the lowest part of the airframe)
// above the ground. The fuselage axis is NOT at a fixed height above that: it depends on pitch, bank, strut
// extension and where the wheels are. groundPose() solves for it, so the tyres touch the surface exactly
// and nothing else goes through it, at any attitude.
//
//  strut travel   struts hang fully extended in the air, compress to the static ride height after touchdown
//  each wheel     extends on its own to follow the ground (nose gear while aerobraking, the high side in a bank)
//  tail clearance strikePitch() is the attitude at which the airframe would scrape: the flare and the
//                 aerobraking attitude are limited by it, as they are for a real pilot
import { fusAt } from './aircraft.js';
const D2R = Math.PI / 180;
export const isBelly = gear => gear < 25;

// Wheel and strut dimensions: the model draws exactly these.
export function gearSpec(t) {
  const sc = Math.max(1, t.gearH / 1.5), big = t.span > 20, dual = t.gearH > 3;
  const r = Math.min(.65, (big ? .3 : .34) * sc), w = .24 * sc;
  return { sc, dual, r, w, rNose: r * .78, stroke: .2 * sc, half: dual ? w * 1.15 : w / 2 };
}
const WH = new WeakMap();
export function wheels(t) {
  let a = WH.get(t); if (a) return a;
  const g = gearSpec(t); a = [];
  for (const [x, z] of t.model.gear) for (const sg of x === 0 ? [1] : [1, -1]) a.push({ x: sg * x, z, r: x === 0 ? g.rNose : g.r, half: g.half, nose: x === 0 });
  WH.set(t, a); return a;
}

// Lowest airframe points [x, y, z]: fuselage, nozzles, intakes, nacelles, tips and ventral fins.
const ST = new WeakMap();
export function structure(t) {
  let a = ST.get(t); if (a) return a;
  const m = t.model; a = [];
  for (let i = 0; i <= 60; i++) { const z = t.z0 + .02 + (t.length - .04) * i / 60, f = fusAt(m, z); if (f.hh > 0) { a.push([0, f.yc - f.hh, z]); for (const s of [1, -1]) a.push([s * f.hw * .7, f.yc - f.hh * .75, z]); } }
  for (const n of m.nozzles || []) for (const s of [1, 0, -1]) a.push([n.x + s * n.r * .7, n.y - (n.h || n.r) * (s ? .75 : 1), n.z]);
  for (const it of m.intakes || []) for (const s of [1, -1]) for (const z of [it.z, it.z - it.len]) a.push([it.x + s * it.w / 2, it.y - it.h / 2, z]);
  for (const s of [1, -1]) {
    for (const e of m.engines || []) for (const z of [e.z + e.len / 2, e.z - e.len / 2]) a.push([s * e.x, e.y - e.r, z]);
    for (const k of ['wing', 'stab']) { const q = m[k]; for (const [x, z] of q.pts) a.push([s * x, q.y + x * Math.tan((q.dih || 0) * D2R) - q.th * .25, z]); }
  }
  for (const f of m.fins) if (f.cant > 90) for (const [h, z] of f.pts) a.push([f.x + Math.sign(f.x || 1) * Math.sin(f.cant * D2R) * h, f.y + Math.cos(f.cant * D2R) * h, z]);
  ST.set(t, a); return a;
}

// Height of a model-frame point above the fuselage origin for a pitch (nose up) and bank (right wing down).
// Same rotation as the renderer: group order YXZ with pitch on x and -bank on z, body turned to face -z.
const heightOf = (x, y, z, cp, sp, cb, sb) => (x * sb + y * cb) * cp + z * sp;

// Static height of the fuselage axis: on its wheels, or resting on the airframe with the gear collapsed.
export const bellyHeight = t => Math.max(...structure(t).filter(p => Math.abs(p[0]) < 3.5).map(p => -p[1]));
export const rideHeight = (t, gear) => (isBelly(gear) ? bellyHeight(t) : t.gearH);

// Gear that failed to extend: how far below the axis its tyre shows (tucked against the belly above it).
export function stowedBottom(t, w) {
  let b = 0; for (const q of structure(t)) if (Math.abs(q[2] - w.z) < .6 && Math.abs(q[0]) < 3.5) b = Math.max(b, -q[1]);
  return Math.min(bellyHeight(t) - .04, b + w.r * .4);
}

// Solve the height of the fuselage origin. sag: 0 = struts extended (airborne) .. 1 = static load.
export function groundPose(t, gear, { alt = 0, pitch = 0, bank = 0, sag = 1 }) {
  const p = pitch * D2R, b = bank * D2R, cp = Math.cos(p), sp = Math.sin(p), cb = Math.cos(b), sb = Math.sin(b);
  if (isBelly(gear)) {
    let low = Infinity; for (const q of structure(t)) low = Math.min(low, heightOf(...q, cp, sp, cb, sb));
    return { y: alt - low, ext: wheels(t).map(() => 0) };
  }
  const h = t.gearH, { stroke } = gearSpec(t), ay = Math.abs(sb * cp), disc = Math.sqrt(1 - ay * ay), W = wheels(t);
  const bottom = (w, e) => heightOf(w.x, -h + w.r - e, w.z, cp, sp, cb, sb) - w.r * disc - w.half * ay;
  const eMain = stroke * (1 - sag);
  let y = -Infinity;                                        // the mains carry the aircraft; the nose leg only follows
  for (const w of W) if (!w.nose) y = Math.max(y, -bottom(w, eMain));
  for (const w of W) if (w.nose) y = Math.max(y, -bottom(w, sag < 1e-3 ? stroke : -.15 * stroke));
  y += alt;
  const ext = W.map(w => {                                  // strut length that puts this tyre on the surface, within its travel
    const gap = y + bottom(w, 0);
    return Math.max(-.15 * stroke, Math.min(stroke, gap / (cb * cp)));
  });
  return { y, ext };
}

// Lowest clearance of the airframe itself (not the tyres) above the ground for a pose.
export function clearance(t, gear, pose) {
  const { y } = groundPose(t, gear, pose), p = (pose.pitch || 0) * D2R, b = (pose.bank || 0) * D2R;
  let low = Infinity; for (const q of structure(t)) low = Math.min(low, heightOf(...q, Math.cos(p), Math.sin(p), Math.cos(b), Math.sin(b)));
  return y + low;
}

// Pitch at which the tail would scrape with the mains on the ground and the struts at `sag`.
const SP = new Map();
export function strikePitch(t, sag = 1) {
  const k = `${t.id}|${sag}`; if (SP.has(k)) return SP.get(k);
  let lo = 0, hi = 30;
  for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (clearance(t, 100, { pitch: m, sag }) > 0) lo = m; else hi = m; }
  SP.set(k, lo); return lo;
}

// Strut compression after touchdown: quick, slightly underdamped settle (seconds since the wheels touched).
export const strutSag = tau => (tau <= 0 ? 0 : 1 - Math.exp(-5 * tau) * (Math.cos(6 * tau) + .5 * Math.sin(6 * tau)));
