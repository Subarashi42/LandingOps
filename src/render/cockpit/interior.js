// Builds a cockpit interior from its layout. Pilot's frame (see kit.js). The tub is fitted to the real
// fuselage cross-section and the canopy sill of the aircraft, so it never pokes through the skin.
import * as THREE from 'three';
import { fusAt, fusPoint, sillAt } from '../../core/aircraft.js';
import { Kit, box, cyl, ball, caps, ring, pack, atlasUV, canvas } from './kit.js';
import { Screens, hasPage } from './displays.js';
import { carve, grid, paneRegion, windowParts } from './shell.js';
import { LAYOUTS } from './layouts.js';

const BLK = '#141617', DK = '#232729', MID = '#3b4144', STEEL = '#9aa3a6', RED = '#a3231b', YEL = '#d9ac1c', WHT = '#d9ddda', STRAP = '#8a8468', H = Math.PI / 2;
const lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---- printed plates (panel faces and console sub-panels): paint, fasteners and legends on one atlas ---------
class Plates {
  constructor(size = 2048) { this.size = size; this.list = []; }
  add(kit, w, h, draw, geo = null) { const it = { w, h, draw, geo, m: kit.m.clone() }; this.list.push(it); return it; }
  finish(kit, lite) {
    const S = lite ? 1024 : this.size, base = canvas(S), leg = canvas(S), b = base.getContext('2d'), l = leg.getContext('2d'); l.fillStyle = '#000'; l.fillRect(0, 0, S, S);
    const { at, scale } = pack(this.list, S, 2000); let seed = 9; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (const it of this.list) {
      const r = at.get(it), k = r.w / it.w, X = v => r.x + (v + it.w / 2) * k, Y = v => r.y + v * k;       // plate metres: x from centre, v down from the top
      const D = {
        fill: (c, x0 = -it.w / 2, v0 = 0, w = it.w, h = it.h) => { b.fillStyle = c; b.fillRect(X(x0), Y(v0), w * k, h * k); },
        frame: (c, x0, v0, w, h, lw = .0007) => { b.strokeStyle = c; b.lineWidth = Math.max(.8, lw * k); b.strokeRect(X(x0), Y(v0), w * k, h * k); },
        text: (t, x, v, s = .0052, al = 'center', col = '#e4e7e2') => { for (const c of [b, l]) { c.font = `600 ${Math.max(4, s * k)}px "IBM Plex Mono", ui-monospace, Menlo, monospace`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = c === b ? col : '#7dffb4'; c.fillText(t, X(x), Y(v)); } },
        dot: (c, x, v, rad) => { b.fillStyle = c; b.beginPath(); b.arc(X(x), Y(v), Math.max(.8, rad * k), 0, 7); b.fill(); },
        arc: (c, x, v, rad) => { b.strokeStyle = c; b.lineWidth = Math.max(.7, .0006 * k); b.beginPath(); b.arc(X(x), Y(v), rad * k, Math.PI * .75, Math.PI * 2.25); b.stroke(); },
        wear: () => { for (let i = 0; i < it.w * it.h * 26000; i++) { b.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,255,255'},${(rnd() * .06).toFixed(3)})`; b.fillRect(r.x + rnd() * r.w, r.y + rnd() * r.h, 1 + rnd() * 2, 1 + rnd() * 2); } },
      };
      b.save(); b.beginPath(); b.rect(r.x - 2, r.y - 2, r.w + 4, r.h + 4); b.clip(); it.draw(D); b.restore();
      const g = atlasUV(it.geo || new THREE.PlaneGeometry(it.w, it.h), r, S);
      kit.stack.push(it.m); kit.add('plate', g, '#ffffff'); kit.stack.pop();
    }
    const tex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
    return { map: tex(base), legend: tex(leg) };
  }
}

// ---- controls: local frame of a plate, +z out of the surface, position (x, -v) ------------------------------
const CTL = {
  k(K, x, y) { K.add('gloss', cyl(.0085, .0098, .013, 18), BLK, [x, y, .0065], [H, 0, 0]); K.add('matte', box(.0016, .008, .001, 0), WHT, [x, y + .0038, .0135]); },
  r(K, x, y) { K.add('gloss', cyl(.0105, .0105, .004, 20), DK, [x, y, .002], [H, 0, 0]); K.add('gloss', box(.0055, .021, .011, .002), BLK, [x, y, .009], [0, 0, -.6]); K.add('matte', box(.0014, .007, .001, 0), WHT, [x + .004, y + .006, .0149], [0, 0, -.6]); },
  t(K, x, y, i = 0) { K.add('metal', cyl(.0048, .0052, .004, 6), STEEL, [x, y, .002], [H, 0, 0]); const up = i % 3 ? .42 : -.42; K.add('metal', cyl(.0026, .0016, .016, 10), '#c5cccd', [x, y - Math.sin(-up) * .007, .0105], [H - up, 0, 0]); },
  g(K, x, y) { K.add('gloss', box(.0135, .023, .014, .002), RED, [x, y, .007]); K.add('metal', cyl(.0015, .0015, .015, 6), STEEL, [x, y + .0105, .0125], [0, 0, H]); },
  b(K, x, y, i = 0, c) { K.add('gloss', box(.0165, .0125, .006, .0015), c || ['#24292b', '#2b3032', '#3a2f17'][i % 3], [x, y, .003]); },
};
const LABEL_DY = { k: .0155, r: .0175, t: .0165, g: .0185, b: .0125 };

// Console: adjoining sub-panels down a strip of width w, each a printed plate with its real controls.
function console3d(K, P, specs, w, len, paint) {
  const parsed = specs.map(s => { const [name, list] = s.split('|'); return { name, c: list.split(',').map(q => [q[0], q.slice(2)]) }; }), per = Math.max(2, Math.floor(w / .05));
  const units = parsed.map(p => .35 + Math.ceil(p.c.length / per)), tot = units.reduce((a, b) => a + b, 0); let v = 0;
  parsed.forEach((p, n) => {
    const h = Math.min(.12, len * units[n] / tot), v0 = v; v += h;
    K.at([0, -v0 - h / 2, .001], null, () => {
      const rows = Math.ceil(p.c.length / per), ch = (h - .014) / rows, pos = p.c.map((_, i) => { const r = i / per | 0, m = Math.min(per, p.c.length - r * per); return [((i % per) - (m - 1) / 2) * (w / per), .0125 + ch * (r + .58)]; });
      P.add(K, w - .003, h - .003, D => {
        D.fill(paint); D.wear(); D.frame('rgba(0,0,0,.55)', -w / 2 + .002, .0005, w - .007, h - .004); D.text(p.name, 0, .0062, .0056);
        for (const sx of [-1, 1]) for (const vv of [.005, h - .008]) { D.dot('#15181a', sx * (w / 2 - .0065), vv, .0026); D.dot('#8b9496', sx * (w / 2 - .0065), vv, .0019); }
        p.c.forEach(([k, l], i) => { if (k === 'r') for (let a = 0; a < 5; a++) D.dot('#dfe3de', pos[i][0] + Math.cos(-2.4 + a * .42) * .0145, pos[i][1] + Math.sin(-2.4 + a * .42) * .0145, .0007); if (k === 'k') D.arc('#cfd4cf', pos[i][0], pos[i][1], .0125); D.text(l, pos[i][0], pos[i][1] - LABEL_DY[k] - .001, .0044); });
      });
      p.c.forEach(([k], i) => CTL[k](K, pos[i][0], h / 2 - pos[i][1], i + n));
    });
  });
  K.add('matte', box(w, v, .05, .003), DK, [0, -v / 2, -.026]);
  return v;
}

function bezel(K, x, y, w, h, osb) {                                      // raised display housing with option buttons
  const t = osb ? .015 : .008, d = .013;
  for (const sy of [1, -1]) K.add('matte', box(w + 2 * t, t, d, .003), BLK, [x, y + sy * (h + t) / 2, d / 2]);
  for (const sx of [1, -1]) K.add('matte', box(t, h, d, .003), BLK, [x + sx * (w + t) / 2, y, d / 2]);
  for (let i = 0; i < osb; i++) { const u = (i + .5) / osb - .5; for (const s of [1, -1]) { K.add('gloss', box(.0085, .0055, .003, .001), MID, [x + u * w, y + s * (h + t) / 2, d + .001]); K.add('gloss', box(.0055, .0085, .003, .001), MID, [x + s * (w + t) / 2, y + u * h, d + .001]); } }
  if (osb) for (const s of [1, -1]) K.add('gloss', cyl(.004, .0045, .006, 12), DK, [x + s * (w + t) / 2, y - (h + t) / 2, d + .002], [H, 0, 0]);
}

// ---- hand controls ------------------------------------------------------------------------------------------
function grip(K, s = 1) {                                                 // contoured stick grip, y up
  K.add('gloss', caps(.0185 * s, .075 * s), BLK, [0, 0, 0], [.12, 0, 0], [1, 1, 1.28]); K.add('gloss', box(.047 * s, .046 * s, .052 * s, .012), BLK, [0, .058 * s, -.008 * s], [.25, 0, 0]);
  K.add('gloss', cyl(.027 * s, .03 * s, .012 * s, 18), DK, [0, -.052 * s, .004 * s]);
  for (const [x, y] of [[-.013, .068], [.011, .072], [.0, .05]]) { K.add('metal', cyl(.0055 * s, .0065 * s, .009 * s, 12), '#4a5053', [x * s, y * s, .021 * s], [H - .25, 0, 0]); K.add('gloss', ball(.0048 * s, 10), BLK, [x * s, (y + .001) * s, .026 * s]); }
  K.add('gloss', cyl(.0052 * s, .0052 * s, .006 * s, 12), RED, [-.015 * s, .085 * s, .008 * s]); K.add('metal', box(.011 * s, .026 * s, .011 * s, .003), '#31373a', [0, .028 * s, -.033 * s], [-.25, 0, 0]);
}
const boot = (K, x, y, z, r, h) => { for (let i = 0; i < 5; i++) K.add('fabric', ring(r * (1 - i * .15), h * .13, 20), BLK, [x, y + h * i * .22, z], [H, 0, 0]); };
function throttle(K, o) {                                                 // quadrant block on the left console; returns nothing
  const [x, y, z] = o.p, two = o.n === 2;
  if (o.style === 'lever') { K.rod('metal', '#565d5f', [x, y - .06, z + .16], [x, y + .03, z - .02], .011); K.at([x, y + .045, z - .04], [-1.0, 0, 0], () => { K.add('gloss', caps(.018, .1), BLK); K.add('gloss', box(.05, .035, .04, .008), DK, [0, .07, 0]); for (const a of [-.012, .012]) K.add('metal', cyl(.005, .006, .008, 10), STEEL, [a, .091, 0]); }); return; }
  K.add('matte', box(.135, .05, .25, .008), DK, [x, y - .012, z]); for (const s of two ? [-1, 1] : [0]) K.add('matte', box(.011, .002, .19, 0), '#050606', [x + s * .021, y + .0142, z]);
  const tz = z - .015;
  for (const s of two ? [-1, 1] : [0]) {
    const gx = x + s * .021, gw = two ? .036 : o.style === 'f35' ? .07 : .05; K.add('metal', box(.008, .05, .02, .002), '#5b6264', [gx, y + .03, tz]);
    K.add('gloss', box(gw, .046, o.style === 'f35' ? .105 : .085, .013), BLK, [gx, y + .07, tz], [.18, 0, 0]); if (s <= 0) K.add('gloss', cyl(.006, .007, .012, 12), MID, [gx - gw / 2 - .003, y + .078, tz + .012], [0, 0, H]);
    K.add('gloss', box(gw * .7, .012, .02, .004), '#2c3234', [gx, y + .083, tz - .04]); K.add('metal', cyl(.0055, .0065, .009, 12), STEEL, [gx, y + .096, tz + .01]); K.add('gloss', cyl(.005, .005, .008, 10), s > 0 ? RED : MID, [gx + .008, y + .092, tz + .032]);
  }
  K.add('matte', box(.016, .03, .07, .004), BLK, [x + .062, y + .028, z + .07]); K.add('gloss', box(.013, .014, .03, .003), YEL, [x + .062, y + .048, z + .06]);
}

function seat(K, o) {
  const a = o.recline, top = .135, hipY = -.8, sh = y => .2 + (-y) * 0 - (-.12 - y) * Math.tan(a), hz = sh(hipY), col = o.cushion, W = .43;   // back plane z at height y
  const L = (top - hipY) / Math.cos(a), mid = [0, (top + hipY) / 2, (sh(top) + hz) / 2];
  K.at(mid, [-a * -1, 0, 0], () => {                                       // leaning back: top edge aft
    K.add('matte', box(W, L, .06, .01), DK, [0, 0, .04]); for (const s of [1, -1]) { K.add('metal', box(.035, L + .05, .07, .006), '#52595b', [s * (W / 2 + .005), .01, .045]); K.add('matte', box(.07, L * .62, .05, .014), MID, [s * .16, -.07, .004], [0, s * -.35, 0]); }
    K.add('fabric', box(.3, L * .56, .05, .02), col, [0, -.1, .002]); for (const y of [-.22, -.08, .06]) K.add('fabric', box(.302, .004, .052, 0), '#25281f', [0, y, .001]);
    const hy = L / 2 - .1; K.add('matte', box(o.kind === 'mb' ? .3 : .26, .2, .085, .022), o.kind === 'mb' ? '#2a2e30' : DK, [0, hy, .02]); K.add('fabric', box(.19, .13, .035, .015), '#1e2122', [0, hy - .01, -.028]);
    if (o.kind === 'mb') for (const s of [1, -1]) K.add('metal', cyl(.028, .028, .3, 14), '#3d4447', [s * .155, hy - .03, .06]);
    else if (o.kind === 'aces') for (const s of [1, -1]) { K.add('metal', cyl(.011, .011, .16, 10), STEEL, [s * .15, hy + .02, .01]); K.add('metal', cyl(.016, .016, .03, 10), BLK, [s * .15, hy + .105, .01]); }
    for (const s of [1, -1]) { K.tube('fabric', STRAP, [[s * .07, hy - .03, .03], [s * .078, hy - .1, -.02], [s * .095, hy - .2, -.042], [s * .1, -.08, -.034], [s * .085, -.3, -.04]], .011, 20, 5); K.add('metal', box(.04, .03, .012, .003), STEEL, [s * .098, -.02, -.045]); }
  });
  K.at([0, hipY, hz - .22], [.1, 0, 0], () => { K.add('matte', box(W, .1, .46, .015), DK, [0, -.06, 0]); K.add('fabric', box(.37, .055, .43, .025), col, [0, .005, 0]); for (const z of [-.12, .04]) K.add('fabric', box(.372, .057, .004, 0), '#25281f', [0, .005, z]); for (const s of [1, -1]) { K.add('matte', box(.04, .13, .44, .012), MID, [s * .215, -.005, .01]); K.add('fabric', box(.045, .006, .24, .002), STRAP, [s * .1, .036, .06], [0, s * .5, 0]); } K.add('metal', box(.05, .014, .045, .004), STEEL, [0, .04, .0]); });
  const striped = (x, y, z, r, rot) => { const n = 20; for (let i = 0; i < n; i++) { const t = new THREE.TorusGeometry(r, .0075, 6, 3, Math.PI * 2 / n); t.rotateZ(i / n * Math.PI * 2); K.add('gloss', t, i % 2 ? YEL : '#101112', [x, y, z], rot, [1, 1.25, 1]); } };
  if (o.handle === 'centre' || o.handle === 'loop') striped(0, hipY + .07, hz - .435, o.handle === 'loop' ? .036 : .045, [-.35, 0, 0]);
  if (o.handle === 'side') for (const s of [1, -1]) striped(s * .222, hipY + .11, hz - .28, .042, [0, H, 0]);
  K.rod('metal', '#5d6466', [-.15, -1.08, hz - .05], [-.15, top, sh(top) + .14], .016); K.rod('metal', '#5d6466', [.15, -1.08, hz - .05], [.15, top, sh(top) + .14], .016);
}

function combiner(K, o, y0, z0, dirY = 1) {                                // HUD projector, frame and combiner glass
  const { w, h, style } = o, tilt = .5 * dirY, g = new THREE.Shape(), r = style === 'wide' ? .04 : .016, hw = w / 2;
  g.moveTo(-hw, 0); g.lineTo(hw, 0); g.lineTo(hw, h - r); g.quadraticCurveTo(hw, h, hw - r, h); g.lineTo(-hw + r, h); g.quadraticCurveTo(-hw, h, -hw, h - r); g.closePath();
  K.at([0, y0, z0], [tilt, 0, 0], () => {
    K.add('glass', new THREE.ShapeGeometry(g, 8), '#ffffff', [0, 0, 0], [0, 0, 0], [1, dirY, 1]);
    if (style === 'wide') { K.add('gloss', box(w + .006, .012, .012, .003), BLK, [0, 0, 0]); K.tube('gloss', BLK, [[-hw, 0, 0], [-hw, h * .5 * dirY, 0], [-hw + .002, (h - r) * dirY, 0], [-hw + r * .6, (h - r * .18) * dirY, 0], [0, h * dirY, 0], [hw - r * .6, (h - r * .18) * dirY, 0], [hw - .002, (h - r) * dirY, 0], [hw, h * .5 * dirY, 0], [hw, 0, 0]], .0022, 80, 5); }
    else for (const s of [1, -1]) { K.add('gloss', box(.007, h, .022, .002), BLK, [s * (hw + .003), h / 2 * dirY, -.004]); if (style === 'frame') K.add('gloss', box(w, .005, .012, .001), BLK, [0, (s > 0 ? h : 0) * dirY, 0]); }
  });
  if (dirY > 0) { K.add('matte', box(w * .74, .045, .2, .012), '#1c1f20', [0, y0 - .02, z0 - .1]); K.add('gloss', cyl(.052, .056, .012, 28), '#0a1216', [0, y0 + .003, z0 - .035]); K.add('gloss', cyl(.04, .04, .004, 28), '#123a33', [0, y0 + .0095, z0 - .035]); if (style !== 'wide') for (const s of [1, -1]) K.rod('gloss', BLK, [s * (hw + .002), y0 - .03, z0 - .13], [s * (hw + .002), y0 + h * .62, z0 + h * .28], .005, 8); }
}

const gearHandle = (K, x, y, bad) => { K.add('matte', box(.034, .1, .006, .002), DK, [x, y, .003]); K.add('metal', box(.008, .014, .05, .002), STEEL, [x, y - .028, .028]); K.add('lamp', cyl(.0165, .0165, .016, 20), bad ? '#ff3020' : '#6d1a14', [x, y - .028, .056], [0, 0, H]); };

// ---- rows x columns wall fitted inside the fuselage ------------------------------------------------------------
const halfAt = (m, y, z) => { const f = fusAt(m, z), q = 1 - Math.abs((y - f.yc) / f.hh) ** f.n; return q <= 0 ? 0 : f.hw * q ** (1 / f.n); };

function tub(K, type, e, L) {
  const m = type.model, floorY = -1.1, zs = []; for (let z = -1.2; z <= .95; z += .05) zs.push(z);
  const rows = [], cap = [];
  for (const z of zs) {
    const mz = e.z - z, s = sillAt(m, mz); if (!s) continue; const sy = s.y - e.y, fl = Math.max(floorY, fusAt(m, mz).yc - fusAt(m, mz).hh + .05 - e.y), r = [];
    for (let j = 0; j <= 14; j++) { const u = j / 14, y = lerp(sy + .002, fl, u), want = lerp(s.x - .014, .47, clamp((sy - y) / .07, 0, 1)), in2 = y + e.y > fusAt(m, mz).yc + 1e-3 || j > 0 ? halfAt(m, y + e.y, mz) - .025 : 1; r.push([Math.max(.1, Math.min(want, j === 0 ? s.x - .012 : in2)), y, z]); }
    rows.push(r); cap.push([[s.x - .002, sy + .012, z], [s.x - .02, sy + .014, z], [s.x - .04, sy - .004, z], [s.x - .03, sy - .03, z]]);
  }
  for (const s of [1, -1]) {
    K.add('matte', grid(rows.map(r => r.map(([x, y, z]) => [s * x, y, z])), s < 0), L.paint); K.add('matte', grid(cap.map(r => r.map(([x, y, z]) => [s * x, y, z])), s < 0), '#2a2e30');
    for (let i = 4; i < rows.length - 3; i += 5) { const a = rows[i].slice(2, 14).map(([x, y, z]) => [s * (x + .003), y, z]); K.tube('matte', L.paint, a, .0105, 20, 8); K.add('matte', ball(.0105, 10), L.paint, a[0]); }   // frames
  }
  const fl = rows.map(r => r[14]); K.add('matte', grid(fl.map(([x, y, z]) => [[-x, y, z], [x, y, z]])), '#2b3032');
  for (const r of [rows[0], rows[rows.length - 1]]) K.add('matte', grid(r.map(([x, y, z]) => [[-x, y, z], [x, y, z]]), r === rows[0]), '#1b1e20');
  return { rows };
}
// Decks closing the cockpit under the glass, ahead of the panel and behind the seat.
function decks(K, m, e, zA, zB) {
  const strip = (z0, z1, c, dy, crown) => { const r = []; for (let i = 0; i <= 26; i++) { const z = lerp(z0, z1, i / 26), s = sillAt(m, e.z - z); if (!s) continue; r.push(Array.from({ length: 9 }, (_, j) => { const u = j / 4 - 1; return [u * (s.x - .004), s.y - e.y + dy + crown * (1 - u * u), z]; })); } if (r.length > 1) K.add('fabric', grid(r), c); };
  const c = m.canopy; strip(-(c.z + c.lf * .995 - e.z), zA, '#141617', -.012, .012); strip(zB, e.z - c.z + c.la * .99, '#24282a', -.014, .02);
}

function glareshield(K, m, e, o, color) {
  const r = [], edge = []; for (let i = 0; i <= 14; i++) {
    const u = i / 14, z = lerp(o.z0, -1.14, u), s = sillAt(m, e.z - z), hw = Math.min(o.w * (1 - .12 * u), (s ? s.x : .1) - .012), y = o.y - .045 * u, cr = o.crown * (1 + .2 * u);
    r.push(Array.from({ length: 25 }, (_, j) => { const q = j / 12 - 1; return [q * hw, y - cr * Math.abs(q) ** 2.6, z]; }));
  }
  K.add('fabric', grid(r, true), color); const lip = r[0]; K.tube('fabric', color, lip.map(([x, y, z]) => [x, y - .007, z]), .0095, 48, 6);
  K.add('fabric', grid(r.map(q => q.map(([x, y, z]) => [x * .995, y - .02, z]))), '#0c0d0e'); void edge;
  for (let i = -4; i <= 4; i++) { const [x, y, z] = lip[12 + i * 2.5 | 0]; K.add('metal', cyl(.0022, .0022, .002, 6), '#3a3f41', [x, y + .0025, z - .03]); }
}

// ---- single-seat cockpits ----------------------------------------------------------------------------------------
export function buildInterior(type, lite) {
  const L = LAYOUTS[type.model.cockpit.layout]; return L.deck ? flightDeck(type, L, lite) : fighter(type, L, lite);
}
const SC = 'screen';
function finish(type, K, St, P, screens, lite, o) {
  const inst = new Screens(type, screens, 1024), tex = P.finish(K, lite);
  for (const it of screens) { const r = inst.at.get(it), g = atlasUV(it.round ? new THREE.CircleGeometry(it.w / 2, 36) : new THREE.PlaneGeometry(it.w, it.h), r, 1024); K.stack.push(it.m); K.add(SC, g, '#ffffff'); K.stack.pop(); }
  return { kit: K, stick: St, inst, tex, ...o };
}
function fighter(type, L, lite) {
  const m = type.model, e = m.cockpit, K = new Kit(), St = new Kit(), P = new Plates(), screens = [], pn = L.panel;
  tub(K, type, e, L); decks(K, m, e, -.95, .3); glareshield(K, m, e, L.hood2, L.hood); seat(K, L.seat);

  // main panel: shaped face plate with displays, dials, switches and legends
  const right = pn.half, left = right.slice().reverse().map(([x, v]) => [-x, v]), out = [...right, ...left], hP = Math.max(...right.map(q => q[1])), wP = 2 * Math.max(...right.map(q => q[0]));
  const wallX = v => { const y = pn.y - v * Math.cos(pn.tilt) + e.y, z = pn.z + v * Math.sin(pn.tilt); return halfAt(m, y, e.z - z) - .03; };
  const pts = out.filter(([x, v], i) => !(x === 0 && i > 0 && i < out.length - 1 && out[i - 1][0] === 0)).map(([x, v]) => new THREE.Vector2(Math.sign(x) * Math.min(Math.abs(x), Math.max(.1, wallX(v))), -v));
  K.at([0, pn.y, pn.z], [-pn.tilt, 0, 0], () => {
    const shape = new THREE.Shape(pts), face = new THREE.ShapeGeometry(shape), uv = face.attributes.uv, ps = face.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, ps.getX(i) / wP + .5, 1 + ps.getY(i) / hP);
    K.add('matte', new THREE.ExtrudeGeometry(shape, { depth: .02, bevelEnabled: true, bevelSize: .003, bevelThickness: .003, bevelSegments: 1 }), L.panelPaint, [0, 0, -.0245]);
    P.add(K, wP, hP, D => {
      D.fill(L.panelPaint); D.wear(); for (const [x, v] of right) for (const s of [1, -1]) D.dot('#14171a', s * (x - .012), clamp(v, .01, hP - .012), .0028);
      for (const [, x, v, w, h] of L.screens) { D.frame('rgba(0,0,0,.4)', x - w / 2 - .02, v - h / 2 - .02, w + .04, h + .04); }
      for (const [k, x, v, d] of L.gauges) { D.dot('rgba(0,0,0,.35)', x, v, d / 2 + .007); for (let a = 0; a < 4; a++) D.dot('#8b9496', x + Math.cos(a * H + H / 2) * (d / 2 + .0075), v + Math.sin(a * H + H / 2) * (d / 2 + .0075), .0016); void k; }
      for (const [k, x, v, l] of L.ctl) D.text(l, x, v - LABEL_DY[k] - .002, .0046); for (const [t, x, v] of L.label) D.text(t, x, v, .0048); D.text('LDG GEAR', L.gear[0], L.gear[1] - .056, .0046);
    }, face);
    for (const [kind, x, v, w, h, osb] of L.screens) { if (!hasPage(kind)) throw new Error('page ' + kind); bezel(K, x, -v, w, h, osb); K.at([x, -v, .005], null, () => screens.push({ kind, w, h, m: K.m.clone() })); }
    for (const [kind, x, v, d] of L.gauges) { K.add('matte', ring(d / 2 + .0015, .0034), BLK, [x, -v, .003], [0, 0, 0], [1, 1, 1.6]); K.at([x, -v, .0035], null, () => screens.push({ kind, w: d, h: d, round: true, m: K.m.clone() })); if (['asi', 'alt', 'adi', 'hsi'].includes(kind)) K.add('gloss', cyl(.0045, .005, .009, 12), BLK, [x - d * .42, -v - d * .46, .006], [H, 0, 0]); }
    L.ctl.forEach(([k, x, v, l], i) => CTL[k](K, x, -v, i, /FIRE/.test(l) ? '#6b1d16' : /CAUT/.test(l) ? '#6b5412' : undefined)); gearHandle(K, L.gear[0], -L.gear[1]);
    K.at([L.gear[0] + .034, -L.gear[1] + .022, .004], null, () => screens.push({ kind: 'gearlt', w: .028, h: .028, m: K.m.clone() }));
  });
  // side consoles with hand controls at the front
  const yC = L.stick === 'side' ? -.5 : -.53, zF = -.56, wall = z => halfAt(m, yC + e.y, e.z - z) - .03, xi = .245, xo = Math.min(.46, wall(zF), wall(.2)), w = xo - xi, xm = (xo + xi) / 2, head = .27, len = .6;
  for (const [s, list] of [[-1, L.left], [1, L.right]]) {
    K.add('matte', box(w, .06, head, .006), L.paint, [s * xm, yC - .031, zF + head / 2]); K.add('matte', box(.012, .55, head + len, .004), L.paint, [s * (xi + .004), yC - .31, zF + (head + len) / 2]);
    K.at([s * xm, yC, zF + head], [-H, 0, 0], () => console3d(K, P, list, w, len, L.paint));
  }
  throttle(K, { p: [-xm, yC + .012, zF + head / 2 + .02], ...L.throttle });
  if (L.stick === 'side') {                                              // fixed force-sensing stick on the right console with an arm rest
    boot(K, xm, yC, zF + .13, .036, .03); K.add('metal', cyl(.011, .014, .05, 14), STEEL, [xm, yC + .04, zF + .13]); K.at([xm, yC + .115, zF + .125], [.1, 0, .08], () => grip(K)); K.add('fabric', box(w * .7, .04, .15, .016), '#1d2021', [xm, yC + .03, zF + .3]);
  } else {
    const cyc = L.stick === 'cyclic', pz = -.34; boot(K, 0, -1.07, pz - .02, .06, .07); St.ao = false;
    if (cyc) St.tube('metal', '#3a4042', [[0, 0, 0], [0, .2, -.06], [0, .38, -.05], [0, .5, .0]], .012, 24, 10); else St.rod('metal', '#4b5255', [0, 0, 0], [0, .47, .0], .015, 14, .012);
    St.at([0, cyc ? .555 : .53, 0], [.05, 0, 0], () => grip(St, 1.12)); St.origin = [0, -1.06, pz];
    K.add('matte', box(.2, .1, .13, .01), L.paint, [xm, yC + .01, zF + .12]); CTL.k(K, xm, yC + .2, 0);   // map case / utility box instead of a side stick
  }
  // rudder pedals, map lights, canopy handle, oxygen hose, breaker panel, vents
  for (const s of [1, -1]) { const x = s * .12; K.rod('metal', '#4e5557', [x, -.72, -1.08], [x, -.95, -.98], .011); K.add('metal', box(.085, .115, .014, .004), '#565e60', [x, -.965, -.95], [-.5, 0, 0]); for (const v of [-.03, 0, .03]) K.add('metal', box(.075, .006, .006, .001), STEEL, [x, -.965 + v, -.94 - v * .5], [-.5, 0, 0]); }
  const wx = (y, z) => Math.min(.47, halfAt(m, y + e.y, e.z - z) - .025);
  K.rod('gloss', YEL, [-wx(-.42, -.3) + .012, -.42, -.34], [-wx(-.42, -.2) + .012, -.42, -.22], .007); K.add('metal', cyl(.014, .014, .02, 14), STEEL, [-wx(-.42, -.34) + .01, -.42, -.35], [0, 0, H]);
  K.tube('fabric', '#2c3432', [[-.34, yC + .01, .02], [-.28, -.42, .08], [-.2, -.46, -.02], [-.13, -.42, .06]], .016, 40, 10); for (let i = 0; i < 12; i++) K.add('fabric', ring(.0165, .0022, 12), '#1b2120', [-.34 + i * .0145, yC + .02 + Math.sin(i / 12 * Math.PI) * .05, .03 + i * .004], [0, H, .8]);
  for (const s of [1, -1]) { const x = s * (wx(-.4, .12) - .012); K.add('matte', box(.016, .06, .05, .006), DK, [x, -.4, .12]); K.add('gloss', cyl(.011, .013, .03, 14), BLK, [x - s * .015, -.375, .12], [.5, 0, s * .6]); }
  // HUD, AoA indexer, standby compass, mirrors
  if (L.hud) { const zh = L.hood2.z0 - .02, yh = L.hood2.y + .012; combiner(K, L.hud, yh, zh); if (L.hud.index) K.at([-(L.hud.w / 2 + .035), yh + .055, zh + .03], null, () => { K.add('matte', box(.03, .078, .03, .004), BLK, [0, 0, -.016]); screens.push({ kind: 'aoaix', w: .022, h: .066, m: K.m.clone() }); }); }
  if (L.bows[0].dz > 0) {
    const z = -L.bows[0].dz + .02, s = sillAt(m, e.z - z), yt = s.c.y + s.c.h - e.y; const mir = (x, y, rz) => { K.add('gloss', box(.1, .038, .01, .005), BLK, [x, y, z + .03], [.2, x * -1.2, rz]); K.add('mirror', box(.09, .03, .003, .002), '#cfd6d8', [x, y, z + .036], [.2, x * -1.2, rz]); };
    const at = k => [s.c.w * Math.sin(k) * .84, s.c.y + s.c.h * Math.cos(k) * .86 - e.y, -k * .8]; if (L.mirrors) for (const k of L.mirrors === 'bow3' ? [-.75, 0, .75] : [-.62, .62]) mir(...at(k));
    K.add('gloss', ball(.02, 16), BLK, [.06, yt - .065 - (L.mirrors === 'bow3' ? .012 : 0), z + .025]); K.add('lamp', cyl(.0135, .0135, .002, 16), '#5f7f70', [.06, yt - .065 - (L.mirrors === 'bow3' ? .012 : 0), z + .045], [H, 0, 0]);
    for (const q of [1, -1]) { const [x, y] = at(q * 1.2); K.rod('gloss', MID, [x - q * .004, y + .022, z + .018], [x + q * .006, y - .022, z + .018], .0055, 10); }
  }
  return finish(type, K, St, P, screens, lite, { layout: L });
}

// ---- ATLAS: two-crew flight deck ------------------------------------------------------------------------------------
function flightDeck(type, L, lite) {
  const m = type.model, e = m.cockpit, K = new Kit(), St = new Kit(), P = new Plates(), screens = [], X0 = e.x, fl = -1.15, zAft = 1.35;
  const px = x => -(x - e.x), toP = ([x, y, z]) => [px(x), y - e.y, e.z - z];
  { // cabin liner: the fuselage section offset inward, with the same window cut-outs
    const rows = []; for (let i = 0; i <= 60; i++) { const z = lerp(e.z - zAft, 17.0, i / 60), f = fusAt(m, z), g = { ...f, hw: Math.max(.02, f.hw - .07), hh: Math.max(.02, f.hh - .07) }; rows.push(Array.from({ length: 97 }, (_, j) => { const [x, y] = fusPoint(g, j / 96 * 2 * Math.PI); return [x, y, z]; })); }
    const g = carve(grid(rows), L.windows.panes.map(p => paneRegion(L.windows, p))), q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setXYZ(i, ...toP([q.getX(i), q.getY(i), q.getZ(i)])); K.add('liner', g, '#7d8685');
    for (const f of windowParts(m, L.windows).frame) { const a = f.attributes.position; for (let i = 0; i < a.count; i++) a.setXYZ(i, ...toP([a.getX(i), a.getY(i), a.getZ(i)])); f.computeVertexNormals(); K.add('liner', f, '#2b2f31'); }
    const fr = []; for (let i = 0; i <= 12; i++) { const z = lerp(zAft, -1.5, i / 12), h = halfAt(m, fl + e.y, e.z - z) - .08; fr.push([[X0 - h, fl, z], [X0 + h, fl, z]]); } K.add('matte', grid(fr), '#31373a');
    const bh = Array.from({ length: 49 }, (_, j) => { const f = fusAt(m, e.z - zAft), [x, y] = fusPoint({ ...f, hw: f.hw - .06, hh: f.hh - .06 }, j / 48 * 2 * Math.PI); return toP([x, y, e.z - zAft]); }); K.add('liner', grid([bh, bh.map(() => [X0, 0, zAft])]), '#59625f'); K.add('matte', box(.7, 1.75, .03, .01), '#4d5654', [X0, fl + .9, zAft - .03]); K.add('metal', cyl(.02, .02, .05, 14), STEEL, [X0 + .28, fl + .85, zAft - .06], [H, 0, 0]);
  }
  // glareshield with autopilot panel
  const gw = z => Math.min(1.5, halfAt(m, -.3 + e.y, e.z - z) - .1), hood = []; for (let i = 0; i <= 10; i++) { const z = lerp(-.72, -1.5, i / 10), h = gw(z); hood.push(Array.from({ length: 25 }, (_, j) => { const u = j / 12 - 1; return [X0 + u * h, -.235 - .05 * Math.abs(u) ** 4 - .165 * i / 10, z]; })); }
  K.add('fabric', grid(hood, true), L.hood); K.add('fabric', grid(hood.map(r => r.map(([x, y, z]) => [x, y - .03, z]))), '#0c0d0e'); K.tube('fabric', L.hood, hood[0].map(([x, y, z]) => [x, y - .014, z]), .016, 60, 8);
  const row = (list, cols, w, h) => D => { D.fill(L.panelPaint); D.wear(); D.frame('rgba(0,0,0,.5)', -w / 2 + .002, .002, w - .004, h - .004); list.forEach(([, l], i) => D.text(l, (i % cols - (cols - 1) / 2) * (w / cols), (i / cols | 0) * (h / Math.ceil(list.length / cols)) + .011, .0062)); };
  const bank = (p, r, w, h, cols, list) => K.at(p, r, () => { K.add('matte', box(w + .008, h + .008, .04, .004), DK, [0, -h / 2, -.0215]); K.at([0, -h / 2, .001], null, () => P.add(K, w, h, row(list, cols, w, h))); const rh = h / Math.ceil(list.length / cols); list.forEach(([k], i) => CTL[k](K, (i % cols - (cols - 1) / 2) * (w / cols), -((i / cols | 0) * rh + rh * .62), i)); });
  bank([X0, -.252, -.742], [-.12, 0, 0], .62, .07, 11, ['r CRS 1', 't F/D', 'k SPD', 'b N1', 'k HDG', 'b LNAV', 'b APP', 'k ALT', 'k V/S', 't F/D', 'r CRS 2'].map(s => [s[0], s.slice(2)]));
  // main instrument panel
  const Wp = 2 * Math.min(1.35, halfAt(m, -.5 + e.y, e.z + .8) - .12), hP = .42; K.at([X0, -.3, -.8], [-.2, 0, 0], () => {
    K.add('matte', box(Wp, hP, .03, .006), L.panelPaint, [0, -hP / 2, -.0165]); K.at([0, -hP / 2, 0], null, () => P.add(K, Wp, hP, D => { D.fill(L.panelPaint); D.wear(); for (let i = 0; i < 12; i++) for (const v of [.012, hP - .012]) D.dot('#14171a', (i - 5.5) * Wp / 12, v, .0035); D.text('CAPT', -.55, .012, .007); D.text('F/O', .55, .012, .007); D.text('LDG GEAR', .25, .318, .006); }));
    for (const s of [-1, 1]) for (const [k, x] of [['pfd', .66], ['nd', .43]]) { const X = s * x; bezel(K, X, -.165, .185, .215, 4); K.at([X, -.165, .005], null, () => screens.push({ kind: k, w: .185, h: .215, m: K.m.clone() })); }
    for (const [k, x] of [['eicas', -.11], ['fcs', .11]]) { bezel(K, x, -.165, .185, .215, 4); K.at([x, -.165, .005], null, () => screens.push({ kind: k, w: .185, h: .215, m: K.m.clone() })); }
    for (const [k, x] of [['adi', -.27], ['alt', -.27 + 0], ['asi', .27]]) { const v = k === 'alt' ? .18 : .09; K.add('matte', ring(.034, .0035), BLK, [x, -v, .003], [0, 0, 0], [1, 1, 1.6]); K.at([x, -v, .0035], null, () => screens.push({ kind: k, w: .064, h: .064, round: true, m: K.m.clone() })); }
    gearHandle(K, .27, -.2); K.at([.31, -.19, .004], null, () => screens.push({ kind: 'gearlt', w: .03, h: .03, m: K.m.clone() })); for (const s of [-1, 1]) { for (const v of [.1, .17, .24]) CTL.r(K, s * .805, -v); bezel(K, s * .95, -.165, .17, .215, 0); K.at([s * .95, -.165, .005], null, () => screens.push({ kind: 'cdu', w: .17, h: .215, m: K.m.clone() })); }
  });
  // centre pedestal: two CDUs, four power levers, flap lever, trim wheels
  K.add('matte', box(.44, .48, 1.0, .015), L.paint, [X0, fl + .24, .02]); const pt = fl + .485;
  K.at([X0, pt, -.48], [-H + .35, 0, 0], () => { K.add('matte', box(.44, .2, .05, .006), L.paint, [0, -.1, -.02]); for (const s of [-1, 1]) { bezel(K, s * .11, -.075, .13, .085, 0); K.at([s * .11, -.075, .006], null, () => screens.push({ kind: 'cdu', w: .13, h: .085, m: K.m.clone() })); for (let i = 0; i < 24; i++) K.add('gloss', box(.011, .009, .005, .001), MID, [s * .11 + (i % 8 - 3.5) * .0165, -.14 - (i / 8 | 0) * .015, .006]); } });
  K.add('matte', box(.3, .07, .26, .02), DK, [X0, pt + .02, -.16]); for (let i = 0; i < 4; i++) { const x = X0 + (i - 1.5) * .045; K.rod('metal', STEEL, [x, pt + .03, -.12], [x, pt + .15, -.2], .006); K.add('gloss', caps(.0135, .02), BLK, [x, pt + .16, -.206], [0, 0, H]); K.add('matte', box(.006, .002, .2, 0), '#050606', [x, pt + .0555, -.16]); }
  for (const s of [-1, 1]) { K.add('gloss', cyl(.1, .1, .022, 36), BLK, [X0 + s * .2, pt, -.14], [0, 0, H]); K.add('matte', box(.023, .012, .03, .002), WHT, [X0 + s * .2, pt + .095, -.14]); } K.rod('metal', STEEL, [X0 + .165, pt, .02], [X0 + .165, pt + .09, -.02], .006); K.add('gloss', box(.045, .014, .03, .005), WHT, [X0 + .165, pt + .1, -.024]);
  bank([X0, pt + .002, .04], [-H, 0, 0], .4, .44, 6, ['k VHF 1', 'k VHF 2', 'k HF', 't SEL', 'r XPDR', 'k CODE', 't ADF', 'k NAV 1', 'k NAV 2', 'k ICS', 't PA', 'r MODE', 'b CARGO', 'g RAMP', 'g JETT', 't LIGHT', 'k DOME', 'k PNL', 't TEST', 'b A/P', 'b TRIM', 'g PARK', 'k RUD', 'k AIL'].map(s => [s[0], s.slice(2)]));
  // overhead panel
  bank([X0, .83, .32], [H - .3, 0, 0], .74, .62, 10, [...'BATT,GEN 1,GEN 2,GEN 3,GEN 4,APU,EXT PWR,BUS TIE,INV 1,INV 2,PUMP 1,PUMP 2,PUMP 3,PUMP 4,XFEED,DUMP,TANK L,TANK R,CTR,QTY,START 1,START 2,START 3,START 4,IGN,FIRE 1,FIRE 2,FIRE 3,FIRE 4,TEST,BLEED L,BLEED R,PACK 1,PACK 2,TEMP,PRESS,WING AI,ENG AI,W/SHLD L,W/SHLD R,LDG L,LDG R,TAXI,STROBE,NAV,BEACON,SEATBELT,DOME,ELT,WIPER'.split(',')].map((l, i) => [/FIRE|DUMP|ELT/.test(l) ? 'g' : /TEMP|QTY|WIPER|DOME|IGN/.test(l) ? 'r' : i % 7 === 6 ? 'b' : 't', l]));
  K.add('matte', box(.8, .1, .68, .02), L.paint, [X0, .83, .04], [-.3, 0, 0]);
  // crew stations: seats, yokes on columns, HUD combiners, side panels, pedals
  St.ao = false; St.origin = [0, 0, 0]; St.yokes = [0, 2 * X0];
  for (const cx of [0, 2 * X0]) {
    K.at([cx, 0, 0], null, () => {
      seat(K, { kind: 'crew', recline: .16, handle: 'none', cushion: L.cushion }); for (const s of [1, -1]) K.add('fabric', box(.055, .04, .32, .014), '#2a2e30', [s * .27, -.6, -.02]); K.add('metal', cyl(.07, .12, .24, 20), '#51585a', [0, -1.02, -.08]);
      K.rod('metal', '#4b5255', [0, fl, -.6], [0, -.55, -.5], .026); for (const s of [1, -1]) { K.add('metal', box(.09, .12, .016, .004), '#565e60', [s * .13, -.98, -.88], [-.5, 0, 0]); K.rod('metal', '#4e5557', [s * .13, -.75, -1.0], [s * .13, -.97, -.9], .01); }
      K.rod('gloss', BLK, [-.13, .3, -.45], [-.137, .135, -.46], .007); K.rod('gloss', BLK, [.13, .3, -.45], [.137, .135, -.46], .007); K.add('matte', box(.3, .07, .2, .02), '#2a2e30', [0, .33, -.4]); combiner(K, { w: .27, h: .32, style: 'posts' }, .135, -.46, -1);
    });
    const out = cx ? 1 : -1; bank([cx + out * .5, -.52, -.52], [-H, 0, out * .1], .2, .4, 3, ['k OXY', 'k INTPH', 't MASK', 'k MAP LT', 'r AUDIO', 't STBY', 'k CDU', 't HTR', 'r TILLER'].map(s => [s[0], s.slice(2)]));
  }
  for (const cx of St.yokes) St.at([cx, -.5, -.47], [-.35, 0, 0], () => { St.add('gloss', box(.16, .05, .05, .015), BLK); for (const s of [1, -1]) { St.tube('gloss', BLK, [[s * .07, 0, 0], [s * .15, .005, .01], [s * .175, .05, .02], [s * .165, .12, .02]], .0155, 24, 10); St.add('gloss', box(.035, .03, .035, .008), DK, [s * .163, .135, .02]); St.add('gloss', cyl(.005, .005, .008, 10), s > 0 ? MID : RED, [s * .163, .145, .04], [H, 0, 0]); } });
  return finish(type, K, St, P, screens, lite, { layout: L });
}

// Seated pilot for the external view: helmet, visor, mask, torso, arms on the controls, legs.
export function buildPilot(type) {
  const L = LAYOUTS[type.model.cockpit.layout], K = new Kit(), deck = !!L.deck, seats = deck ? [0, 2 * type.model.cockpit.x] : [0], suit = { falcon: '#6b5d43', wasp: '#5d5a45', atlas: '#4a5461' }[type.id] || '#4c553f', a = deck ? .16 : L.seat.recline;
  for (const cx of seats) K.at([cx, 0, 0], null, () => {
    const hip = [0, -.7, .2 - .58 * Math.tan(a) - .04], sh = [0, -.27, .13];
    K.add('gloss', ball(.132, 24), '#c9cdc9', [0, .0, .085], [0, 0, 0], [.95, 1.02, 1.08]); if (!deck) { K.add('gloss', new THREE.SphereGeometry(.136, 22, 12, Math.PI * 1.17, Math.PI * .66, 1.05, .78), '#1c1708', [0, .0, .08]); K.add('gloss', caps(.036, .03), '#232829', [0, -.085, -.045], [.7, 0, 0]); K.tube('fabric', '#2c3432', [[0, -.11, -.05], [.03, -.24, -.06], [.1, -.4, .02]], .014, 20, 8); } else { K.add('matte', ball(.1, 18), '#a07a62', [0, -.03, .05]); for (const s of [1, -1]) K.add('gloss', cyl(.035, .035, .03, 16), BLK, [s * .13, -.01, .085], [0, 0, H]); }
    K.rod('fabric', suit, hip, sh, .15, 18, .165); K.add('fabric', caps(.075, .27, 16), suit, [0, -.25, .14], [0, 0, H]); K.add('fabric', box(.27, .26, .1, .03), deck ? suit : '#39402f', [0, -.4, .04], [-a, 0, 0]);
    const rH = !deck && L.stick === 'side' ? [.34, -.4, -.4] : deck ? [.16, -.42, -.42] : [.03, -.5, -.34], lH = deck ? [-.16, -.42, -.42] : [-.34, -.44, -.38];
    for (const [s, h] of [[1, rH], [-1, lH]]) { const el = [s * .3, -.5, -.02]; K.rod('fabric', suit, [s * .2, -.26, .13], el, .05, 12, .058); K.rod('fabric', suit, el, h, .038, 12, .048); K.add('matte', ball(.042, 12), '#2d3230', h); }
    for (const s of [1, -1]) { const kn = [s * .13, -.6, -.46]; K.rod('fabric', suit, [s * .09, -.72, hip[2]], kn, .065, 14, .082); K.rod('fabric', suit, kn, [s * .12, -.97, -.82], .045, 12, .06); K.add('gloss', box(.085, .1, .2, .03), BLK, [s * .12, -.98, -.86], [.5, 0, 0]); }
  });
  return K;
}
