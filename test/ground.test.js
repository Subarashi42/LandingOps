import test from 'node:test';
import assert from 'node:assert/strict';
import { TYPES, AIRCRAFT, defaultsFor, sillAt, canopyAt, fusAt } from '../src/core/aircraft.js';
import { analyze } from '../src/core/analyzer.js';
import { predict, sampleAt } from '../src/core/trajectory.js';
import { groundPose, clearance, wheels, gearSpec, strikePitch, rideHeight, bellyHeight, strutSag, isBelly } from '../src/core/ground.js';

const D2R = Math.PI / 180;
// Independent check of the lowest tyre point: rotate the rim itself, without the closed form used by groundPose.
function tyreBottoms(t, pose, pitch, bank) {
  const p = pitch * D2R, b = bank * D2R;
  return wheels(t).map((w, i) => {
    let low = Infinity;
    for (let k = 0; k < 360; k++) for (const dx of [-w.half, w.half]) {
      const a = k * D2R, x = w.x + dx, y = -t.gearH + w.r - pose.ext[i] + w.r * Math.cos(a), z = w.z + w.r * Math.sin(a);
      low = Math.min(low, pose.y + (x * Math.sin(b) + y * Math.cos(b)) * Math.cos(p) + z * Math.sin(p));
    }
    return low;
  });
}
const sites = t => [{ kind: 'hangar', ...t.hangar }, { kind: 'runway', L: 2700, W: 45, head: 5, cross: 0, cable: false }];
const cases = { nominal: {}, 'wing hit': { dR: 90 }, 'left wing': { dL: 60, dT: 40 }, 'gear fail': { gear: 10 }, 'weak gear': { gear: 40 }, 'engine out': { dE: 85 }, heavy: { fuelPct: 100 } };

test('parked: every tyre rests exactly on the surface and the airframe is clear of it', () => {
  for (const t of TYPES) {
    const q = groundPose(t, 100, {}); assert.ok(Math.abs(q.y - t.gearH) < 1e-9, t.id);
    for (const h of tyreBottoms(t, q, 0, 0)) assert.ok(Math.abs(h) < 1e-6, `${t.id} tyre ${h}`);
    assert.ok(clearance(t, 100, {}) > .3, `${t.id} airframe clearance ${clearance(t, 100, {})}`);
  }
});
test('landing at both sites, in every condition: no tyre or airframe goes through the ground, and the mains stay on it', () => {
  for (const t of TYPES) for (const S of sites(t)) for (const [name, o] of Object.entries(cases)) {
    const s = { ...defaultsFor(t), ...o }, A = analyze(t, s, S), P = predict(t, s, S, A), tTd = P.samples[P.events.td].t;
    for (let k = 0; k <= 400; k++) {
      const time = P.duration * k / 400, p = sampleAt(P, time), q = groundPose(t, s.gear, p), id = `${t.id}/${S.kind}/${name} t=${time.toFixed(2)}`;
      assert.ok(clearance(t, s.gear, p) > -1e-6, `${id}: airframe ${clearance(t, s.gear, p).toFixed(3)} m, pitch ${p.pitch.toFixed(1)}`);
      if (isBelly(s.gear)) continue;
      const h = tyreBottoms(t, q, p.pitch, p.bank);
      assert.ok(Math.min(...h) > -.002, `${id}: tyre ${Math.min(...h)}`);
      if (time > tTd + .01) { const mains = h.filter((_, i) => !wheels(t)[i].nose); assert.ok(Math.min(...mains) < .012, `${id}: floating ${Math.min(...mains)}`); }
      if (time > tTd + 3 && p.phase === 'STOPPED') for (const g of h) assert.ok(Math.abs(g) < .01, `${id}: parked tyre off the ground ${g}`);
    }
  }
});
test('touchdown has no visual snap: height, pitch, bank and lateral offset are continuous', () => {
  for (const t of TYPES) for (const S of sites(t)) for (const [name, o] of Object.entries(cases)) {
    const s = { ...defaultsFor(t), ...o }, A = analyze(t, s, S), P = predict(t, s, S, A), t0 = P.samples[P.events.td].t;
    let a = null;
    for (let k = -120; k <= 240; k++) {                           // 2 s before to 4 s after, at 60 fps
      const p = sampleAt(P, t0 + k / 60), y = groundPose(t, s.gear, p).y, id = `${t.id}/${S.kind}/${name} ${(k / 60).toFixed(2)} s`;
      if (a) {
        const dy = y - a.y; if (a.dy !== undefined) assert.ok(Math.abs(dy - a.dy) < .09, `${id}: height jump ${(dy - a.dy).toFixed(3)}`);
        assert.ok(Math.abs(p.pitch - a.p.pitch) < .35, `${id}: pitch step ${(p.pitch - a.p.pitch).toFixed(2)}`);
        assert.ok(Math.abs(p.bank - a.p.bank) < .35, `${id}: bank step ${(p.bank - a.p.bank).toFixed(2)}`);
        const dx = p.x - a.p.x; if (a.dx !== undefined) assert.ok(Math.abs(dx - a.dx) < .06, `${id}: lateral jump ${(dx - a.dx).toFixed(3)}`);
        a = { y, p, dx, dy };
      } else a = { y, p };
    }
  }
});
test('flare and aerobraking attitudes stay below the tail-strike angle of each type', () => {
  for (const t of TYPES) for (const S of sites(t)) {
    const s = defaultsFor(t), A = analyze(t, s, S), P = predict(t, s, S, A);
    if (A.mode === 'VERTICAL') continue;
    for (const p of P.samples.slice(P.events.td + 5, P.events.stop)) assert.ok(p.pitch < strikePitch(t, 1), `${t.id} ${p.pitch}`);
  }
});
test('gear collapsed: the aircraft rests on its airframe, lower than on its wheels', () => {
  for (const t of TYPES) {
    const q = groundPose(t, 10, {}); assert.ok(Math.abs(q.y - bellyHeight(t)) < 1e-9 && q.y < t.gearH, t.id);
    assert.equal(rideHeight(t, 10), bellyHeight(t)); assert.equal(rideHeight(t, 100), t.gearH);
  }
});
test('struts: extended in the air, settle to static load within a second, never past their travel', () => {
  assert.equal(strutSag(-1), 0); assert.equal(strutSag(0), 0); assert.ok(Math.abs(strutSag(1) - 1) < .02);
  for (const t of TYPES) { const { stroke } = gearSpec(t), q = groundPose(t, 100, { alt: 20, pitch: 5, sag: 0 }); for (const e of q.ext) assert.ok(Math.abs(e - stroke) < 1e-9); }
});
test('nose wheel stays up while aerobraking and follows the ground as the nose comes down', () => {
  const t = AIRCRAFT.f15, i = wheels(t).findIndex(w => w.nose), at = pitch => tyreBottoms(t, groundPose(t, 100, { pitch }), pitch, 0)[i];
  assert.ok(at(7) > .3); assert.ok(Math.abs(at(1)) < .01); assert.ok(Math.abs(at(0)) < 1e-6);
});
test('canopy sits on the fuselage: the sill meets the skin and the pilot\'s eye is inside the glass', () => {
  for (const t of TYPES) {
    const m = t.model, e = m.cockpit; if (!m.canopy) continue;
    const c = canopyAt(m, e.z), s = sillAt(m, e.z), f = fusAt(m, e.z);
    assert.ok(e.y - s.y > .25 && e.y - s.y < .5, `${t.id} sill ${(e.y - s.y).toFixed(2)} m below the eye`);
    assert.ok(c.y + c.h - e.y > .18, `${t.id} head clearance ${(c.y + c.h - e.y).toFixed(2)}`);
    assert.ok(e.y - 1.1 > f.yc - f.hh, `${t.id} cockpit floor inside the fuselage`);
    assert.ok(s.x < f.hw, `${t.id} sill inside the body`);
  }
});
test('over-the-nose view clears the touchdown point at approach attitude', () => {
  for (const t of TYPES) {
    const e = t.model.cockpit; if (!t.model.canopy) continue; let a = 90;
    for (let z = e.z + .9; z < t.z1; z += .05) { const f = fusAt(t.model, z); a = Math.min(a, Math.atan2(e.y - (f.yc + f.hh), z - e.z) / D2R); }
    assert.ok(a > t.approach.aoa + 1.5, `${t.id}: ${a.toFixed(1)}° over the nose, needs ${t.approach.aoa}°`);
  }
});
