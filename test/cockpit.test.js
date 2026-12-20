import test from 'node:test';
import assert from 'node:assert/strict';

// Minimal DOM canvas stub: the interior draws its labels and instruments onto 2D canvases. Every drawing call is a
// no-op here; measureText returns a plausible width so text fitting runs.
const ctx2d = () => new Proxy({ measureText: s => ({ width: String(s).length * 6 }), createLinearGradient: () => ({ addColorStop() {} }), createRadialGradient: () => ({ addColorStop() {} }), getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) },
  { get: (o, k) => (k in o ? o[k] : typeof k === 'string' ? () => {} : undefined), set: (o, k, v) => ((o[k] = v), true) });
globalThis.document ??= { createElement: () => { const c = { width: 0, height: 0, style: {}, getContext: () => (c._x ||= ctx2d()) }; return c; } };

const { AIRCRAFT, TYPES } = await import('../src/core/aircraft.js');
const { LAYOUTS } = await import('../src/render/cockpit/layouts.js');
const { hasPage } = await import('../src/render/cockpit/displays.js');
const { cockpitFor, LAYER } = await import('../src/render/cockpit/index.js');
const types = TYPES || Object.values(AIRCRAFT);

test('every aircraft has its own cockpit layout', () => {
  const seen = new Set();
  for (const t of types) {
    const e = t.model.cockpit; assert.ok(e, `${t.id}: no cockpit eye`);
    const L = LAYOUTS[e.layout]; assert.ok(L, `${t.id}: layout ${e.layout} missing`);
    const key = JSON.stringify(L); assert.ok(!seen.has(key), `${t.id}: layout duplicates another aircraft`); seen.add(key);
  }
  assert.equal(new Set(types.map(t => t.model.cockpit.layout)).size, types.length, 'one layout per aircraft');
});

test('every display and gauge in a layout has a page to draw', () => {
  for (const [id, L] of Object.entries(LAYOUTS)) {
    for (const s of L.screens || []) assert.ok(hasPage(s[0]), `${id}: screen page ${s[0]}`);
    for (const g of L.gauges || []) assert.ok(hasPage(g[0]), `${id}: gauge ${g[0]}`);
  }
});

test('interiors build in real geometry, on the cockpit layers, within a sane budget', () => {
  for (const t of types) {
    const ck = cockpitFor(t, false);
    let meshes = 0, cockpitLayer = 0;
    ck.group.traverse(o => { if (o.isMesh) { meshes++; if (o.layers.test({ mask: 1 << LAYER.COCKPIT })) cockpitLayer++; } });
    const tris = ck.tris();
    assert.ok(meshes >= 5, `${t.id}: ${meshes} meshes`); assert.equal(cockpitLayer, meshes, `${t.id}: every interior mesh is drawn in the cockpit pass`);
    assert.ok(tris > 15000 && tris < 160000, `${t.id}: ${tris} triangles`);
    ck.pilot.traverse(o => { if (o.isMesh) assert.ok(!o.layers.test({ mask: 1 << LAYER.COCKPIT }), `${t.id}: pilot figure must stay out of the seat view`); });
    assert.equal(cockpitFor(t, false), ck, `${t.id}: interior is cached per type`);
  }
});

test('instrument state drives the displays without throwing', () => {
  // same shape as instrumentState() in main.js: nominal approach, then a damaged rollout with an engine out
  const st = (t, hurt) => ({ t: 8, ias: hurt ? 60 : 140, gs: 138, alt: hurt ? 0 : 120, vs: hurt ? 0 : -700, pitch: 8, roll: 2, hdg: 271, trk: 270, course: 270, aoa: 12, aoaRef: t.approach.aoa, drift: 1, fuel: 2000, fuelMax: t.fuelMax, mass: 15000,
    eng: Array.from({ length: t.engine.count }, (_, i) => ({ rpm: hurt && i === 0 ? 12 : 82, egt: 780, ff: 3000, noz: 34 })), gear: hurt ? 40 : 100, dmg: { dE: hurt ? 80 : 0, gear: hurt ? 40 : 100, fuelPct: 50, dW: hurt ? 30 : 0 },
    phase: hurt ? 'ROLLOUT' : 'APPROACH', s: 300, x: 1, L: 2700, W: 45, runway: true, stop: 1100, head: 0, cross: hurt ? 12 : 0, loc: .2, gsDev: -.3, cable: false, vapp: 140, vertical: t.id === 'wasp' });
  for (const t of types) { const ck = cockpitFor(t, false); for (const h of [false, true]) assert.doesNotThrow(() => ck.draw(st(t, h), 1000, 0), `${t.id}${h ? ' damaged' : ''}`); assert.doesNotThrow(() => ck.setDay(true), t.id); }
});
