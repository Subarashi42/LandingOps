// Predicted landing path. Pure function -> timestamped samples.
// Coordinates: s = metres along the bay/runway from the entrance/threshold, x = lateral offset.
// The approach follows the aircraft's own glide slope and approach attitude (pitch = AoA - glide),
// flares or flies straight in, decrabs a crosswind before touchdown, and then replays the analyzer's
// rollout simulation, so the animation and the numbers always agree.
// Attitude is continuous through touchdown: the flare and aerobraking pitch stay inside the type's tail
// clearance, the wings come level before the wheels touch, and lateral offset and bank settle smoothly.
import { KT, RUNWAY, siteOf } from './analyzer.js';
import { strikePitch, strutSag } from './ground.js';
const D2R = Math.PI / 180;

export function predict(type, s, siteIn, A) {
  const site = siteOf(siteIn), runway = site.kind === 'runway';
  const dmg = Math.max(s.dL, s.dR, s.dT, s.dE) / 100, asym = (s.dR - s.dL) / 100;
  const vert = A.mode === 'VERTICAL', out = [], hd = type.handling;
  let t = 0;
  const push = o => out.push({ t, spark: false, crab: 0, ...o });

  const gl = (vert ? 6 : A.glide) * D2R;
  const len = vert ? 60 + 2 * type.length : runway ? 1500 : 140 + 3 * type.length;   // final approach length
  const hover = 6, wob = hd.wob * (.4 + 3.5 * dmg) + Math.abs(A.cross || 0) * .02, bank0 = asym * 10;
  const fr = hd.freq / 16, flareH = Math.max(4, type.span * .6);
  const aoa = vert ? 0 : type.approach.aoa, N = Math.ceil(len / 2);
  const dDec = A.flare ? 80 : 25, sDec = A.td - dDec;

  // glide slope through the aiming point; a flare of height hf bends it smoothly onto td
  const aimS = A.aimS ?? A.td, tg = Math.tan(gl), floatD = Math.max(0, A.td - aimS);
  const hf = A.flare ? flareH : 0, posF = aimS - hf / tg, Dfl = A.td - posF, kF = A.flare ? 1 + floatD * tg / Math.max(.1, hf) : 1;
  const level = pos => { const k = Math.max(0, Math.min(1, 1 - (A.td - pos) / Math.max(60, Math.min(Dfl, 260)))); return k * k * (3 - 2 * k); };   // wings level for touchdown
  const altAt = pos => vert ? hover + tg * (A.td - pos) : !A.flare ? Math.max(0, tg * (A.td - pos))
    : pos < posF ? tg * (aimS - pos) : hf * Math.pow(Math.max(0, 1 - (pos - posF) / Dfl), kF);
  const basePitch = aoa - A.glide, tdPitch = !A.flare ? basePitch : Math.min(aoa + 2, A.belly ? 5 : strikePitch(type, 0) - 1.8);
  for (let i = 0; i <= N; i++) {
    const sd = (len * i) / N, u = sd / len, pos = A.td - len + sd;
    const v = vert ? A.vapp * KT * (1 - u) + .5 : A.vref * KT - (A.flare ? (1 - Math.min(1, (A.td - pos) / Math.max(30, Dfl))) * .05 * A.vref * KT : 0);
    const alt = altAt(pos), inFlare = A.flare && pos >= posF;
    const gsv = vert ? v : Math.max(5, v - A.head * KT);
    if (i) t += (pos - out[out.length - 1].s) / ((gsv + out[out.length - 1].gs) / 2);
    const damp = Math.max(0, 1 - u * .8), fu = inFlare ? Math.min(1, (pos - posF) / Dfl) : 0;
    push({
      s: pos, x: A.aim + wob * Math.sin(sd * fr) * damp * (1 - .8 * level(pos)), alt, gs: gsv,
      pitch: vert ? 8 * (1 - u) : basePitch + (tdPitch - basePitch) * Math.sin(Math.PI / 2 * fu),
      bank: (bank0 + wob * 2 * Math.cos(sd * fr) * damp) * (1 - (vert ? .7 : .85) * level(pos)), v, heading: 0, phase: 'APPROACH', spread: .4 + wob,
      crab: pos < sDec ? A.crab : A.crab * Math.max(0, 1 - (pos - sDec) / dDec),          // decrab just before touchdown
    });
  }

  let impact = false, td, cableIdx = -1;
  const endL = runway ? site.L + RUNWAY.overrun : site.L;
  if (vert) {
    for (let alt = hover; alt > 0; alt -= 1.2 * .25) {
      t += .25;
      push({ s: A.td, x: A.aim, alt, gs: 0, pitch: 0, bank: bank0 * .3 * Math.min(1, alt / 3), v: 0, heading: 0, phase: 'DESCENT', spread: .4 + wob * .3 });
    }
    t += .25; td = out.length;
    push({ s: A.td, x: A.aim, alt: 0, gs: 0, pitch: 0, bank: 0, v: 0, heading: 0, phase: 'STOPPED', spread: .4 });
  } else {
    td = out.length - 1;
    const R = A.roll.samples, step = Math.max(1, Math.round(.1 / .05)), v0 = R[0].v;
    const aero = type.approach.aerobrake && !A.belly, aeroPitch = aero ? Math.min(aoa - 2, strikePitch(type, 1) - 1.5) : 0;
    const t0 = out[td], x0 = t0.x - A.aim, derot = aero ? .5 : .6, windK = A.head * KT / Math.max(1, v0);
    for (let i = step; i < R.length; i += step) {
      const r = R[i], f = Math.min(1, r.d / Math.max(1, A.rollout)), pos = A.td + r.d;
      const settle = Math.exp(-r.t / derot), hold = r.v > .6 * v0 ? 1 : Math.max(0, (r.v / v0 - .35) / .25);
      const nose = (aeroPitch + (t0.pitch - aeroPitch) * settle) * (aero ? hold * hold * (3 - 2 * hold) : 1), bank = t0.bank * Math.exp(-r.t / .35);
      const xr = A.aim + A.drift * Math.pow(f, 1.3) + x0 * Math.exp(-r.t / 1.2), va = r.v * (1 + windK);   // airspeed: ground speed plus headwind, fading out
      const hitWall = runway ? pos + type.length / 2 >= endL - .5 : pos + type.length / 2 >= site.L - .5;
      if (hitWall && r.v > 1) {
        impact = true; t = out[td].t + r.t;
        push({ s: Math.min(pos, endL - type.length / 2 - .5), x: xr, alt: 0, gs: 0, pitch: nose, bank, v: 0, heading: 0, phase: 'IMPACT', spread: .6 });
        break;
      }
      t = out[td].t + r.t;
      const phase = A.cable && pos >= A.cable.at ? 'ARRESTED' : runway && pos > site.L ? 'OVERRUN' : 'ROLLOUT';
      if (phase === 'ARRESTED' && cableIdx < 0) cableIdx = out.length;
      push({ s: pos, x: xr, alt: 0, gs: r.v, pitch: Math.max(0, nose), bank, v: va, heading: 0, phase, spark: A.belly,
        spread: .4 + dmg * 1.5 + Math.abs(A.drift) * .12 * f + type.span * .02 });
    }
    if (!impact) push({ ...out[out.length - 1], v: 0, gs: 0, pitch: 0, bank: 0, phase: 'STOPPED', spread: .6 });
  }
  const stop = out.length - 1, last = out[stop];
  for (const dt of [.7, 1.4, 2.5]) out.push({ ...last, t: last.t + dt, phase: impact ? 'IMPACT' : 'STOPPED' });

  for (let i = 0; i < out.length; i++) {                                   // heading from track + crab
    const n = out[i + 1], ds = n ? n.s - out[i].s : 0;
    const track = ds > 1e-6 ? Math.atan2(n.x - out[i].x, ds) / D2R : (out[i - 1] ? out[i - 1].heading - (out[i - 1].crab || 0) : 0);
    out[i].heading = track + (out[i].crab || 0);
  }
  return { samples: out, duration: out[out.length - 1].t, events: { td, stop, impact, cable: cableIdx } };
}

const F = ['s', 'x', 'alt', 'heading', 'pitch', 'bank', 'v', 'spread', 'gs', 'crab'];
export function sampleAt(path, time) {
  const a = path.samples, t = Math.max(0, Math.min(time, path.duration));
  let lo = 0, hi = a.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (a[m].t <= t) lo = m; else hi = m; }
  const p = a[lo], q = a[hi], d = q.t - p.t, u = d > 1e-6 ? Math.min(1, Math.max(0, (t - p.t) / d)) : 0;
  const o = { phase: p.phase, spark: p.spark, t, vs: d > 1e-6 ? (q.alt - p.alt) / d : 0, sag: strutSag(t - a[path.events.td].t) };
  for (const k of F) o[k] = p[k] + (q[k] - p[k]) * u;
  return o;
}
