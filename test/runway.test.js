import test from 'node:test';
import assert from 'node:assert/strict';
import { AIRCRAFT, TYPES, defaultsFor } from '../src/core/aircraft.js';
import { analyze, RUNWAY } from '../src/core/analyzer.js';
import { predict, sampleAt } from '../src/core/trajectory.js';

const RW = { kind: 'runway', L: 2700, W: 45, head: 0, cross: 0, cable: false };
const run = (id, over = {}, site = {}) => {
  const t = AIRCRAFT[id], s = { ...defaultsFor(t), ...over }, S = { ...RW, ...site }, A = analyze(t, s, S);
  return { t, s, S, A, P: predict(t, s, S, A) };
};
const FIGHTERS = ['f15', 'f16', 'f18', 'f22', 'f35'];

test('fighter models match published length, span and height within 3%', () => {
  for (const id of FIGHTERS) {
    const t = AIRCRAFT[id];
    for (const [k, v] of [['length', t.length], ['span', t.span], ['height', t.tailH]]) assert.ok(Math.abs(v / t.spec[k] - 1) < .03, `${id} ${k} ${v.toFixed(2)} vs ${t.spec[k]}`);
  }
});
test('every aircraft is CLEAR on the default runway', () => {
  for (const t of TYPES) { const { A } = run(t.id); assert.equal(A.verdict, 'CLEAR', `${t.id}: ${A.hazards.map(h => h.text)}`); }
});
test('each fighter has its own approach speed and ground roll', () => {
  const v = FIGHTERS.map(id => run(id).A), rolls = new Set(v.map(a => Math.round(a.rollout / 10))), combos = new Set(v.map(a => `${Math.round(a.vapp)}|${a.td}|${a.sink.toFixed(1)}`));
  assert.equal(rolls.size, 5); assert.equal(combos.size, 5);
  for (const a of v) assert.ok(a.vapp > 120 && a.vapp < 165 && a.rollout > 400 && a.rollout < 1100);
});
test('approach speed follows wing loading: the F-16 is faster than the big-winged F-15', () => {
  assert.ok(run('f16').A.vapp > run('f15').A.vapp + 8);
});
test('F/A-18E flies a no-flare carrier approach: lands on the aiming point with a firm sink rate', () => {
  const hornet = run('f18').A, viper = run('f16').A;
  assert.equal(hornet.td, RUNWAY.aim); assert.ok(hornet.sink > 3 && hornet.sink < hornet.sinkLim);
  assert.ok(viper.td > RUNWAY.aim && viper.sink < 1.5);
});
test('the glide slope passes through the aiming point at the aircraft\'s own angle', () => {
  for (const id of ['f16', 'f18']) {
    const { A, P } = run(id), pt = P.samples.find(q => q.s >= RUNWAY.aim - 800), want = Math.tan(A.glide * Math.PI / 180) * (RUNWAY.aim - pt.s);
    assert.ok(Math.abs(pt.alt - want) < 1.5, `${id}: ${pt.alt.toFixed(1)} vs ${want.toFixed(1)}`);
  }
});
test('engine loss: single-engine jets flame out, twins fly a single-engine approach', () => {
  assert.equal(run('f16', { dE: 80 }).A.power, 'FLAMEOUT'); assert.equal(run('f35', { dE: 80 }).A.power, 'FLAMEOUT');
  assert.equal(run('f15', { dE: 80 }).A.power, 'SINGLE ENGINE');
  const fo = run('f16', { dE: 80 }).A; assert.ok(fo.glide > 5 && fo.score <= 65 && fo.hazards.some(h => /FLAMEOUT/.test(h.text)));
});
test('crosswind beyond the aircraft limit is flagged; within it the jet crabs', () => {
  const ok = run('f15', {}, { cross: 20 }).A, bad = run('f16', {}, { cross: 30 }).A;
  assert.ok(Math.abs(ok.crab) > 4 && !ok.hazards.some(h => /CROSSWIND/.test(h.text)));
  assert.ok(bad.hazards.some(h => /CROSSWIND 30 KT EXCEEDS 25/.test(h.text)) && bad.score <= 60);
});
test('headwind shortens and tailwind lengthens the ground roll', () => {
  const calm = run('f22').A.rollout; assert.ok(run('f22', {}, { head: 20 }).A.rollout < calm && run('f22', {}, { head: -10 }).A.rollout > calm);
});
test('BAK-12 cable stops a hooked jet with failed brakes; aircraft without hooks cannot use it', () => {
  const free = run('f16', { gear: 30 }, { L: 1800 }).A, hooked = run('f16', { gear: 30 }, { L: 1800, cable: true }).A;
  assert.ok(hooked.cable && hooked.rollout < free.rollout);
  assert.equal(run('atlas', {}, { cable: true }).A.cable, null);
});
test('a short runway overruns, and the predicted path ends at the barrier', () => {
  const { A, P } = run('f35', { mass: 20000, fuelPct: 100, gear: 40 }, { L: 1200, head: -10 });
  assert.ok(A.lenM < 0 && A.hazards.some(h => /OVERRUN|BARRIER/.test(h.text)));
  assert.ok(P.samples.some(q => q.phase === 'OVERRUN' || q.phase === 'IMPACT'));
});
test('runway path: touchdown on the runway, then a stop with the aircraft decelerating', () => {
  const { A, P } = run('f15'), td = P.samples[P.events.td];
  assert.ok(Math.abs(td.s - A.td) < 1e-6 && td.alt === 0);
  const r = P.samples.slice(P.events.td + 1, P.events.stop); for (let i = 1; i < r.length; i++) assert.ok(r[i].v <= r[i - 1].v + 1e-9);
  assert.equal(sampleAt(P, P.duration).v, 0);
});
test('F-15 holds its nose up to aerobrake after touchdown; F/A-18 lowers it at once', () => {
  const nose = id => { const { P } = run(id); return P.samples[P.events.td + 5].pitch; };
  assert.ok(nose('f15') > 6 && nose('f18') < 4);
});

test('runway wind workload: strong crosswind and tailwind reduce the score but stay landable', async () => {
  const { analyze } = await import('../src/core/analyzer.js');
  const { AIRCRAFT, defaultsFor } = await import('../src/core/aircraft.js');
  const t = AIRCRAFT.f16, base = { kind: 'runway', L: 2700, W: 45, head: 5, cross: 0, cable: false };
  const s = defaultsFor(t), calm = analyze(t, s, base), xw = analyze(t, s, { ...base, cross: Math.round(t.approach.xwind * .9), head: 8 }), tail = analyze(t, s, { ...base, head: -10 });
  assert.ok(xw.score < calm.score - 10 && xw.score >= 40, `crosswind ${xw.score} vs calm ${calm.score}`);
  assert.ok(xw.hazards.some(h => /OF \d+ KT LIMIT/.test(h.text)));
  assert.ok(tail.score < calm.score && tail.score >= 40, `tailwind ${tail.score}`);
});
