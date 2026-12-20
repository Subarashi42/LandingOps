import test from 'node:test';
import assert from 'node:assert/strict';
import { AIRCRAFT, TYPES, fusAt, fusRatio } from '../src/core/aircraft.js';
import { makeField, thermo, sampleCloud, traceStreamlines, esat, sampleSlice, sampleSurface } from '../src/core/flow.js';

const falcon = AIRCRAFT.falcon, base = { V: 250, alphaDeg: 6, Tc: 15, RH: 75 };
const env = e => ({ V: e.V, Tc: e.Tc, RH: e.RH });

test('free-stream point has no cooling: thermo(V) returns ambient', () => {
  const t = thermo(250, env(base)); assert.ok(Math.abs(t.T - 15) < 1e-6 && Math.abs(t.pr - 1) < 1e-9);
  assert.ok(Math.abs(t.rh - 0.75) < 1e-6);
});
test('faster local air is lower pressure and colder', () => {
  const a = thermo(250, env(base)), b = thermo(320, env(base));
  assert.ok(b.pr < a.pr && b.T < a.T && b.rh > a.rh);
});
test('saturation vapour pressure matches known values', () => {
  assert.ok(Math.abs(esat(20) - 23.4) < .5 && Math.abs(esat(0) - 6.11) < .1);
});
test('air is faster above the wing than below, for every aircraft', () => {
  for (const t of TYPES) {
    const f = makeField(t, base), o = [0, 0, 0], wp = t.model.wing.pts, x = (wp[0][0] + wp[1][0]) / 2, z = f.zq(x) - .3, y = f.yAt(x);
    assert.ok(f.vel(x, y + .5 * f.k, z, o) > f.vel(x, y - .5 * f.k, z, o), t.id);
  }
});
test('free stream far from the aircraft is unchanged', () => {
  const f = makeField(falcon, base), o = [0, 0, 0], s = f.vel(60, 40, 60, o);
  assert.ok(Math.abs(s - 250) / 250 < .05);
});
test('sideslip turns the free stream sideways', () => {
  const o = [0, 0, 0]; makeField(falcon, { ...base, betaDeg: 8 }).vel(80, 60, 80, o);
  assert.ok(o[0] > 250 * Math.sin(8 * Math.PI / 180) * .9);
});
test('a cloud forms in fast, cold, humid air over the wing', () => {
  const f = makeField(falcon, base), c = sampleCloud(f, env(base));
  assert.ok(c.stats.cloud > 0 && c.stats.rhmax > 1 && c.stats.Tmin < 15 && c.stats.vmax > 250);
  let sy = 0, n = c.points.length / 4; for (let i = 0; i < n; i++) sy += c.points[i * 4 + 1];
  assert.ok(sy / n > falcon.model.wing.y, 'cloud sits above wing height on average');
});
test('slow flight at landing speed makes no cloud at moderate humidity', () => {
  const e = { V: 60, alphaDeg: 8, Tc: 15, RH: 60 }, c = sampleCloud(makeField(falcon, e), env(e));
  assert.equal(c.stats.cloud, 0);
});
test('dry air makes no cloud even at high speed', () => {
  const e = { ...base, RH: 15 }; assert.equal(sampleCloud(makeField(falcon, e), env(e)).stats.cloud, 0);
});
test('streamlines never enter the aircraft, for every aircraft and attitude', () => {
  for (const t of TYPES) for (const a of [4, 30]) {
    const f = makeField(t, { V: 200, alphaDeg: a }), r = traceStreamlines(f, { n: 300 });
    let inside = 0, pts = 0;
    for (const l of r.lines) for (let i = 0; i < l.n; i++) { pts++; if (f.isSolid(l.p[i * 3], l.p[i * 3 + 1], l.p[i * 3 + 2])) inside++; }
    assert.equal(inside, 0, `${t.id} at ${a}°: ${inside} of ${pts} points inside`);
  }
});
test('streamlines travel downstream with increasing time', () => {
  const f = makeField(falcon, base), r = traceStreamlines(f, { n: 200 });
  assert.equal(r.lines.length, 200);
  for (const l of r.lines) {
    assert.ok(l.p[(l.n - 1) * 3 + 2] < l.p[2], 'ends downstream');
    for (let i = 1; i < l.n; i++) assert.ok(l.tau[i] >= l.tau[i - 1]);
  }
});
test('streamlines hug the fuselage and both wing surfaces (not a block of air)', () => {
  for (const id of ['f15', 'f22', 'falcon']) {
    const t = AIRCRAFT[id], f = makeField(t, base), r = traceStreamlines(f, { n: 900 }), m = t.model;
    const near = new Set(); let above = 0, below = 0;
    for (const l of r.lines) for (let i = 0; i < l.n; i++) {
      const x = l.p[i * 3], y = l.p[i * 3 + 1], z = l.p[i * 3 + 2];
      if (z > t.z0 && z < t.z1) { const d = fusRatio(fusAt(m, z), x, y); if (d > 1 && d < 1.12) near.add(Math.floor((z - t.z0) / t.length * 20)); }
      const wp = m.wing.pts, ax = Math.abs(x);
      if (ax > wp[0][0] + .5 && ax < wp[1][0] - .3) { const h = y - f.yAt(x); if (h > 0 && h < .3) above++; if (h < 0 && h > -.3) below++; }
    }
    assert.ok(near.size >= 14, `${id}: lines within 12% of the skin over ${near.size}/20 of the length`);
    assert.ok(above > 100 && below > 100, `${id}: ${above} points just above the wing, ${below} just below`);
    const z0s = r.lines.map(l => l.p[2]);
    assert.ok(Math.max(...z0s) - Math.min(...z0s) > 5, 'seeds start at the surfaces they follow, not on one plane');
  }
});
test('wingtip vortex: upwash outboard of the tip, downwash inboard', () => {
  const t = AIRCRAFT.f16, f = makeField(t, { V: 150, alphaDeg: 10 }), o = [0, 0, 0], z = t.model.wing.pts[2][1] - 3;
  f.vel(f.tip + 1, f.yAt(f.tip), z, o); const out = o[1] - 150 * Math.sin(10 * Math.PI / 180);
  f.vel(f.tip - 1.5, f.yAt(f.tip), z, o); const inn = o[1] - 150 * Math.sin(10 * Math.PI / 180);
  assert.ok(out > 0 && inn < 0, `outboard ${out.toFixed(1)} inboard ${inn.toFixed(1)}`);
});
test('past the stall AoA the flow over the upper wing slows and turns turbulent', () => {
  const t = AIRCRAFT.f16, o = [0, 0, 0];
  const stat = a => { const f = makeField(t, { V: 150, alphaDeg: a }), sp = [];
    for (let i = 0; i < 200; i++) { const x = 1.2 + 3 * (i % 20) / 20, c = (Math.floor(i / 20) + .5) / 10, ch = t.model.wing.pts, le = ch[0][1] + (ch[1][1] - ch[0][1]) * (x - 1.2) / 3.5, te = ch[3][1] + (ch[2][1] - ch[3][1]) * (x - 1.2) / 3.5;
      sp.push(f.vel(x, f.yAt(x) + .4, le + (te - le) * (.6 + .4 * c), o) / 150); }
    const mu = sp.reduce((a, b) => a + b) / sp.length; return { mu, sd: Math.sqrt(sp.reduce((a, b) => a + (b - mu) ** 2, 0) / sp.length) }; };
  const lo = stat(8), hi = stat(34);
  assert.ok(hi.mu < lo.mu && hi.sd > lo.sd, `attached ${JSON.stringify(lo)} separated ${JSON.stringify(hi)}`);
});
test('LEX aircraft shed vortices; the F-15 does not', () => {
  assert.equal(makeField(AIRCRAFT.f18, { V: 150, alphaDeg: 20 }).lexV.length, 2);
  assert.equal(makeField(AIRCRAFT.f15, { V: 150, alphaDeg: 20 }).lexV.length, 0);
});
test('lift grows with AoA up to the stall, then falls', () => {
  const cl = a => makeField(AIRCRAFT.f16, { V: 150, alphaDeg: a }).CL;
  assert.ok(cl(5) < cl(15) && cl(15) < cl(25) && cl(40) < cl(25));
});
test('slice and surface sampling return speeds and mark the aircraft as solid', () => {
  const f = makeField(AIRCRAFT.f22, base), sl = sampleSlice(f, 0, 48);
  assert.ok(sl.data.some(v => v === -1) && sl.data.some(v => v > 1));
  const sf = sampleSurface(f, new Float32Array([2, .5, 0]), new Float32Array([0, 1, 0]));
  assert.ok(sf[0] > .5 && sf[0] < 2);
});
test('works for every aircraft type', () => {
  for (const t of TYPES) {
    const f = makeField(t, base), s = sampleCloud(f, env(base), { nx: 20, ny: 10, nz: 30 }).stats;
    assert.ok(Number.isFinite(s.vmax) && s.cells > 0, t.id);
  }
});
