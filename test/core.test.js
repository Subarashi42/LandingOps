import test from 'node:test';
import assert from 'node:assert/strict';
import { AIRCRAFT, defaultsFor } from '../src/core/aircraft.js';
import { analyze } from '../src/core/analyzer.js';
import { predict, sampleAt } from '../src/core/trajectory.js';

const run = (id, over = {}, bay = {}) => {
  const t = AIRCRAFT[id], s = { ...defaultsFor(t), ...over }, h = { ...t.hangar, ...bay }, A = analyze(t, s, h);
  return { t, s, h, A, P: predict(t, s, h, A) };
};

test('every aircraft is CLEAR in its default bay', () => {
  for (const id of Object.keys(AIRCRAFT)) assert.equal(run(id).A.verdict, 'CLEAR', id);
});
test('right wing damage drifts right, left wing drifts left', () => {
  assert.ok(run('falcon', { dR: 60 }).A.drift > 0);
  assert.ok(run('falcon', { dL: 60 }).A.drift < 0);
});
test('aim offset opposes drift', () => {
  const { A } = run('falcon', { dR: 60 });
  assert.ok(A.aim < 0 && Math.abs(A.aim * 2 + A.drift) < 1e-9);
});
test('heavier aircraft needs a longer rollout', () => {
  assert.ok(run('falcon', { mass: 18000 }).A.rollout > run('falcon', { mass: 9000 }).A.rollout);
});
test('gear failure forces a belly landing and caps the score', () => {
  const { A } = run('falcon', { gear: 10 });
  assert.equal(A.mode, 'BELLY'); assert.ok(A.score <= 55);
});
test('undersized bay aborts', () => {
  assert.equal(run('falcon', {}, { L: 120 }).A.verdict, 'ABORT');
  assert.equal(run('falcon', {}, { H: 5 }).A.verdict, 'ABORT');
});
test('VTOL lands vertically when light, rolls when heavy or engines are out', () => {
  assert.equal(run('wasp').A.mode, 'VERTICAL');
  assert.equal(run('wasp', { mass: 7500, fuelPct: 100 }).A.mode, 'ROLLING');
  assert.equal(run('wasp', { dE: 80 }).A.mode, 'ROLLING');
  assert.ok(run('wasp').A.rollout < 5);
});
test('path times never go backwards and the path ends at rest', () => {
  for (const id of Object.keys(AIRCRAFT)) {
    const { P } = run(id, { dR: 40, dE: 30 });
    for (let i = 1; i < P.samples.length; i++) assert.ok(P.samples[i].t >= P.samples[i - 1].t - 1e-9, `${id} t[${i}]`);
    assert.equal(P.samples[P.events.stop].v, 0);
  }
});
test('touchdown matches the analyzer and sits on the ground', () => {
  const { A, P } = run('falcon'), td = P.samples[P.events.td];
  assert.ok(Math.abs(td.s - A.td) < 1e-6 && td.alt === 0);
});
test('predicted path reports an impact when the bay is too short', () => {
  assert.equal(run('falcon', {}, { L: 120 }).P.events.impact, true);
  assert.equal(run('falcon').P.events.impact, false);
});
test('damage widens the predicted uncertainty corridor', () => {
  const w = p => Math.max(...p.samples.map(s => s.spread));
  assert.ok(w(run('falcon', { dL: 80, dT: 50 }).P) > w(run('falcon').P));
});
test('sampleAt clamps to the path', () => {
  const { P } = run('falcon');
  assert.equal(sampleAt(P, -5).t, 0); assert.equal(sampleAt(P, 1e9).t, P.duration);
});
