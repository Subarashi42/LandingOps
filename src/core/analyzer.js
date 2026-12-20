// Landing analyzer. Pure function: (aircraft, condition, landing site) -> assessment.
// Simplified flight physics with real-world structure; NOT a certified performance model.
//
//  approach speed  V = sqrt(2 m g / (rho S CLapp)), raised for wing/tail damage and engine loss
//  touchdown       flare (most land-based jets) bleeds ~5% speed and cuts sink rate to ~20%;
//                  carrier jets (F/A-18) fly the glide slope straight into the ground
//  rollout         a(v) = braking (mu g, scaled by gear health) + aero drag (½ rho v² S CDg / m,
//                  doubled while aerobraking nose-high) + reverse thrust + arresting systems
//  hangar sites    bay arresting system adds 0.45 g, rear wall at L
//  runway sites    touchdown zone 150-914 m, aiming point 305 m, BAK-12 cables 457 m from each end,
//                  300 m overrun then barrier; head/crosswind change groundspeed, crab and drift
import { KT } from './aircraft.js';
export { KT };
export const G = 9.81, RHO = 1.225;
const clamp01 = v => Math.max(0, Math.min(1, v));
const D2R = Math.PI / 180;

export const RUNWAY = { aim: 305, tdz: [150, 914], cableFromEnd: 457, overrun: 300, cableRunout: 290 };
export const siteOf = h => (h && h.kind ? h : { kind: 'hangar', ...h });

export function powerState(type, s) {
  const n = type.engine.count, dE = s.dE;
  if (n === 1 && dE >= 70) return { label: 'FLAMEOUT', thrust: 0, asym: 0 };
  if (n >= 2 && dE >= 50) return { label: n === 2 ? 'SINGLE ENGINE' : 'ENGINES DEGRADED', thrust: (n - 1) / n * (1 - dE / 200), asym: n === 2 ? 1 : .4 };
  return { label: 'NORMAL', thrust: 1 - dE / 250, asym: 0 };
}

// Approach speed in knots for a given total mass.
export function approachSpeed(type, mass, s, pw = powerState(type, s)) {
  const base = Math.sqrt(2 * mass * G / (RHO * type.aero.S * type.aero.CLapp)) / KT;
  const wing = Math.max(s.dL, s.dR) / 100;
  return base * (1 + .12 * wing + .04 * s.dT / 100) * (pw.label === 'FLAMEOUT' ? 1.15 : pw.label === 'NORMAL' ? 1 : 1.05);
}

// Ground roll from touchdown speed v0 (m/s ground speed) to a stop. Returns samples every 0.05 s.
export function rolloutSim(type, s, site, v0, mass, td = 0) {
  const belly = s.gear < 25, dt = .05, out = [{ d: 0, v: v0, t: 0 }];
  const brake = belly ? .32 * G : type.aero.mu * G * (.35 + .65 * s.gear / 100);
  const arrestor = site.kind === 'hangar' ? .45 * G : 0;
  const rev = (type.aero.reverse || 0) * (s.dE > 50 ? .5 : 1);
  const cables = site.kind === 'runway' && site.cable && type.hook ? [RUNWAY.cableFromEnd, site.L - RUNWAY.cableFromEnd] : [];
  let d = 0, v = v0, t = 0, cable = null, cableDecel = 0;
  while (v > 0 && t < 120) {
    const nose = type.approach.aerobrake && !belly && v > .6 * v0 ? 2 : 1;            // nose-high aerobraking
    let a = brake + arrestor + .5 * RHO * v * v * type.aero.S * type.aero.CDg * nose / mass + (v > 10 ? rev : 0);
    if (!cable) for (const c of cables) if (td + d < c && td + d + v * dt >= c && v > 2) { cable = { at: c, v }; cableDecel = v * v / (2 * RUNWAY.cableRunout * (type.navyHook ? .8 : 1)); }
    if (cable) a = Math.max(a, cableDecel);
    const vn = Math.max(0, v - a * dt); d += (v + vn) / 2 * dt; v = vn; t += dt;
    out.push({ d, v, t, a });
  }
  return { dist: d, time: t, samples: out, cable };
}

export function analyze(type, s, siteIn) {
  const site = siteOf(siteIn), runway = site.kind === 'runway';
  const mass = s.mass + (s.fuelPct / 100) * type.fuelMax;
  const wing = Math.max(s.dL, s.dR) / 100, dE = s.dE / 100, pw = powerState(type, s);
  const vref = approachSpeed(type, mass, s, pw);                                       // kt
  const head = runway ? site.head || 0 : 0, cross = runway ? site.cross || 0 : 0;      // kt
  const canHover = !!type.vtol && mass <= type.vtol.hoverMax * (1 - .5 * dE) && s.dE < 70;
  const belly = s.gear < 25;
  const mode = canHover ? 'VERTICAL' : belly ? 'BELLY' : 'ROLLING';
  const glide = pw.label === 'FLAMEOUT' ? 6 : type.approach.glide + (pw.label === 'NORMAL' ? 0 : .5);
  const flare = mode !== 'VERTICAL' && type.approach.flare;
  const vtdAir = (flare ? .95 : 1) * vref * KT;
  const gs = Math.max(5, vtdAir - head * KT);                                          // touchdown ground speed, m/s
  const crab = mode === 'VERTICAL' ? 0 : Math.asin(Math.max(-.9, Math.min(.9, cross / vref))) / D2R;
  const sink = mode === 'VERTICAL' ? 1.2 : (vref * KT - head * KT) * Math.tan(glide * D2R) * (flare ? .22 : 1);
  const sinkLim = type.gearLimit * Math.max(.3, s.gear / 100) * (belly ? .6 : 1);

  // touchdown point
  let td, tdMin, tdMax;
  if (runway) {
    tdMin = RUNWAY.tdz[0]; tdMax = RUNWAY.tdz[1];
    td = mode === 'VERTICAL' ? RUNWAY.aim : RUNWAY.aim + (flare ? gs * 1.4 : 0);
  }
  const roll = mode === 'VERTICAL' ? { dist: 3, time: 2, samples: [{ d: 0, v: 1.2, t: 0 }, { d: 3, v: 0, t: 2 }], cable: null }
    : rolloutSim(type, s, site, gs, mass, td || 0);
  if (!runway) {                                                                      // hangar: fit the touchdown in the bay
    tdMin = type.length / 2 + 4;
    tdMax = site.L - roll.dist - 12 - type.length / 2;
    const win = tdMax - tdMin;
    td = win < 0 ? tdMin : tdMin + Math.min(win * .25, 30);
  }
  const rollout = roll.dist, win = tdMax - tdMin;
  // glide-path intercept: the runway aiming point; the flare then floats the aircraft on to td
  const aimS = runway ? (mode === 'VERTICAL' ? td : RUNWAY.aim) : td - (flare ? Math.min(gs * .8, Math.max(0, td - tdMin + 20)) : 0);

  // lateral behaviour
  const asym = (s.dR - s.dL) / 100, sg = asym >= 0 ? 1 : -1;
  const xr = cross / type.approach.xwind;
  const drift = sg * (Math.abs(asym) * .12 + (1 - s.gear / 100) * .04 + (s.dT / 100) * .05) * rollout
    + .015 * rollout * Math.sign(cross) * Math.min(2, Math.abs(xr)) - .015 * rollout * pw.asym;
  const margin = 2 + type.span * .04;
  const aim = -drift / 2;
  let cw, widM, hgtM, lenM;
  if (runway) {
    cw = Math.max(0, site.W / 2 - type.gearTrack / 2 - 3);
    widM = site.W / 2 - (type.gearTrack / 2 + Math.abs(drift) / 2 + 1);
    hgtM = Infinity;
    lenM = site.L - (td + rollout);
  } else {
    cw = Math.max(0, site.W / 2 - (type.span / 2 + margin));
    widM = site.W / 2 - (type.span / 2 + Math.abs(drift) / 2 + margin);
    hgtM = site.H - type.tailH - 1.5;
    lenM = tdMax - td;
  }

  // score
  const cond = 1 - .5 * Math.max(s.dL, s.dR, s.dT, s.dE) / 100 - .3 * (1 - s.gear / 100);
  let score;
  if (runway) {
    score = 100 * (.25 * clamp01(lenM / 300) + .2 * clamp01(widM / 6) + .15 * clamp01((sinkLim - sink) / (sinkLim * .5))
      + .1 * (td >= tdMin && td <= tdMax ? 1 : 0) + .3 * cond);
    if (lenM < 0) score = Math.min(score, lenM < -RUNWAY.overrun ? 20 : 40);
    if (widM < 0) score = Math.min(score, 35);
    if (sink > sinkLim && !belly) score = Math.min(score, 45);
    if (Math.abs(cross) > type.approach.xwind) score = Math.min(score, 60);
    // wind workload: crosswind approaching the type's demonstrated limit and tailwind both eat into margin
    const xr = Math.abs(cross) / type.approach.xwind;
    score -= 30 * Math.max(0, Math.min(1, xr) - .55) / .45 + 1.5 * Math.max(0, -head - 3);
  } else {
    score = 100 * (.3 * clamp01(lenM / 40) + .25 * clamp01(widM / 4) + .15 * clamp01(hgtM / 3) + .3 * cond);
    if (lenM < 0 || widM < 0 || hgtM < 0) score = Math.min(score, 35);
  }
  score = Math.max(0, score);
  if (belly) score = Math.min(score, 55);
  if (pw.label === 'FLAMEOUT') score = Math.min(score, 65);

  // hazards
  const hazards = [], warn = t => hazards.push({ level: 'warn', text: t }), info = t => hazards.push({ level: 'info', text: t });
  if (runway) {
    if (lenM < -RUNWAY.overrun) warn(`BARRIER ENGAGEMENT: STOPS ${(-lenM).toFixed(0)} M PAST RUNWAY END`);
    else if (lenM < 0) warn(`OVERRUN: STOPS ${(-lenM).toFixed(0)} M INTO OVERRUN AREA`);
    else if (lenM < 300) warn(`RUNWAY REMAINING THIN: ${lenM.toFixed(0)} M`);
    if (widM < 0) warn(`RUNWAY EXCURSION RISK: ${(-widM).toFixed(1)} M OFF THE EDGE`);
    if (td > tdMax) warn('LONG LANDING: TOUCHDOWN PAST THE TOUCHDOWN ZONE');
    if (sink > sinkLim && !belly) warn(`HARD LANDING: SINK ${sink.toFixed(1)} M/S EXCEEDS ${sinkLim.toFixed(1)} M/S`);
    if (Math.abs(cross) > type.approach.xwind) warn(`CROSSWIND ${Math.abs(cross).toFixed(0)} KT EXCEEDS ${type.approach.xwind} KT LIMIT`);
    else if (Math.abs(cross) > .7 * type.approach.xwind) warn(`CROSSWIND ${Math.abs(cross).toFixed(0)} KT: ${Math.round(100 * Math.abs(cross) / type.approach.xwind)}% OF ${type.approach.xwind} KT LIMIT`);
    if (head < -5) warn(`TAILWIND ${(-head).toFixed(0)} KT: LONGER GROUND ROLL`);
    if (roll.cable) info(`HOOK ENGAGES BAK-12 CABLE AT ${roll.cable.at.toFixed(0)} M (${(roll.cable.v / KT).toFixed(0)} KT)`);
    else if (site.cable && !type.hook) info('NO TAILHOOK: ARRESTING CABLE UNAVAILABLE');
  } else {
    if (lenM < 0) warn(`ROLLOUT EXCEEDS BAY BY ${(-lenM).toFixed(0)} M`);
    else if (lenM < 25) warn(`REAR BUFFER THIN: ${lenM.toFixed(0)} M`);
    if (widM < 0) warn(`WINGTIP STRIKE RISK: ${(-widM).toFixed(1)} M SHORT`);
    else if (widM < 2) warn(`LATERAL MARGIN THIN: ${widM.toFixed(1)} M`);
    if (hgtM < 0) warn('TAIL CLEARANCE LOST'); else if (hgtM < 1.5) warn('TAIL CLEARANCE THIN');
  }
  if (belly) warn('GEAR COLLAPSE - BELLY LANDING'); else if (s.gear < 50) warn('BRAKING DEGRADED');
  if (wing > .6) warn('WING STRUCTURE NEAR LIMIT');
  if (Math.abs(drift) > .15 * type.span) warn(`ASYMMETRIC DRIFT ${Math.abs(drift).toFixed(1)} M`);
  if (mass > type.mass.max + .35 * type.fuelMax) warn('OVERWEIGHT LANDING');
  if (pw.label === 'FLAMEOUT') warn('ENGINE FLAMEOUT: STEEP GLIDE, NO GO-AROUND');
  else if (pw.label !== 'NORMAL') warn(`${pw.label} APPROACH: REDUCED GO-AROUND THRUST`);
  if (type.vtol && !canHover) warn('HOVER LIMIT EXCEEDED - ROLLING LANDING');
  if (!hazards.some(h => h.level === 'warn')) hazards.unshift({ level: 'ok', text: 'NO ACTIVE HAZARDS' });

  const tw = type.engine.dry * type.engine.count * pw.thrust * 1000 / (mass * G);
  const margins = runway
    ? [{ l: 'Runway remaining', v: lenM, good: 300, d: 0, u: 'm' }, { l: 'Gear to runway edge', v: widM, good: 6, d: 1, u: 'm' },
      { l: 'Sink-rate margin', v: sinkLim - sink, good: sinkLim * .5, d: 1, u: 'm/s' }]
    : [{ l: 'Length', v: lenM, good: 40, d: 0, u: 'm' }, { l: 'Width', v: widM, good: 4, d: 1, u: 'm' }, { l: 'Height', v: hgtM, good: 3, d: 1, u: 'm' }];
  const verdict = score >= 70 ? 'CLEAR' : score >= 40 ? 'MARGINAL' : 'ABORT';
  return {
    site: site.kind, mass, vref, vapp: mode === 'VERTICAL' ? type.vtol.vapp : vref, vtd: gs, decel: rollout > 0 ? gs * gs / (2 * rollout) : 0,
    rollout, roll, drift, aim, aimS, margin, cw, widM, hgtM, lenM, tdMin, tdMax, win, td, score, verdict, hazards, mode, belly,
    glide, flare, sink, sinkLim, crab, head, cross, gs, tw, power: pw.label, margins, cable: roll.cable,
  };
}
