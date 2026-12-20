// Aircraft catalogue. Pure data + geometry helpers. No rendering imports, so the analyzer,
// trajectory, flow solver, worker and renderer all read exactly the same aircraft.
//
// Model frame (metres): +z = nose, +x = port (left), +y = up. Origin on the fuselage axis.
// Real aircraft use approximate public figures (dimensions, weights, wing area, thrust).
//
//  fus.st      fuselage stations [z, halfWidth, halfHeight, centreY, n]; n is the superellipse
//              exponent of the cross-section (2 = ellipse, <2 chined/diamond, >2 boxy)
//  wing/lex/stab  planform [span x, z] corners: rootLE, tipLE, tipTE, rootTE; y = height, th = root thickness
//  fins        [span h, z] corners; x = root position, y = root height, cant = deg from vertical (outward +)
//  intakes     side/chin intakes; nozzles = exhausts; engines = podded nacelles; rotors = tilt rotors
//  aero        S wing area m², CLapp approach lift coefficient, CDg ground-roll drag coefficient,
//              mu braking friction, stall = AoA (deg) where flow separates over the wing
//  gear        wheel stations [x, z]: wheelbase and track follow the published figures
//  canopy      bubble: centre z, base height y, half-width r, height h, front/aft half-lengths lf/la with
//              profile exponents pf/pa (2 = ellipse, lower = more pointed). null = flight-deck windows
//  cockpit     pilot's design eye point (x, y, z); layout = interior in src/render/cockpit/layouts.js
//  approach    glide (deg), aoa (deg on approach), flare (false = carrier-style no-flare), xwind limit (kt)

const KT = 0.5144;

// ---------------------------------------------------------------- fighters
const f15 = {
  id: 'f15', hangar: { L: 340, W: 29, H: 12 }, name: 'F-15C Eagle', short: 'F-15C', role: 'Air-superiority fighter', group: 'Fighters',
  spec: { length: 19.43, span: 13.05, height: 5.63, empty: 12700, mtow: 30845, engines: '2 × F100-PW-220', thrust: '2 × 106 kN (AB)' },
  mass: { min: 12700, max: 20000, def: 13500, step: 100 }, fuelMax: 6100,
  aero: { S: 56.5, CLapp: 1.04, CDg: .2, mu: .3, stall: 30 },
  engine: { count: 2, dry: 65, ab: 106 },
  approach: { glide: 3, aoa: 12, flare: true, aerobrake: true, xwind: 30 },
  handling: { wob: .7, freq: .8 }, gearH: 1.75, gearLimit: 3.6, hook: true,
  model: {
    fus: { st: [[-9.83, 1.2, .5, 0, 2.4], [-9, 1.35, .55, 0, 2.5], [-7.5, 1.55, .62, 0, 3], [-5, 1.6, .78, 0, 3.4], [0, 1.5, .85, 0, 3.4],
      [2, 1.4, .85, .05, 3.2], [4.5, .8, .85, .3, 2.6], [5.5, .76, .8, .35, 2.5], [7, .6, .6, .33, 2.2], [8.6, .33, .33, .22, 2], [9.6, 0, 0, .16, 2]] },
    wing: { pts: [[1.4, 1.5], [6.52, -3.6], [6.52, -5.1], [1.4, -6.6]], y: .3, th: .42, dih: -1 },
    stab: { pts: [[1.4, -6.6], [4.3, -8.9], [4.3, -9.8], [1.4, -9.95]], y: .05, th: .2, dih: 0 },
    fins: [-1, 1].map(s => ({ x: s * 1.45, y: .85, cant: 2, th: .2, pts: [[0, -5.6], [3.05, -8.5], [3.05, -9.55], [0, -9.5]] })),
    intakes: [-1, 1].map(s => ({ x: s * 1.42, y: -.05, z: 4.7, w: 1.0, h: 1.35, len: 4.6, kind: 'box', rake: .55 })),
    nozzles: [-1, 1].map(s => ({ x: s * .65, y: 0, z: -9.83, r: .56, len: 1.3, kind: 'round' })),
    gear: [[0, 3.55], [1.38, -1.87]], canopy: { y: .93, z: 6, r: .5, h: .6, lf: 1.5, la: 2.1, pf: 1.75, pa: 1.7 }, cockpit: { x: 0, y: 1.27, z: 6, layout: 'f15', hud: '#5dff8f' },
    livery: { base: '#8a939a', patches: ['#7d8994', '#97a0a7'], text: 'EAGLE', tag: 'AF 86-0156' },
  },
};

const f16 = {
  id: 'f16', hangar: { L: 400, W: 25, H: 11 }, name: 'F-16C Fighting Falcon', short: 'F-16C', role: 'Multirole fighter', group: 'Fighters',
  spec: { length: 15.06, span: 9.96, height: 4.88, empty: 8570, mtow: 19187, engines: '1 × F110-GE-129', thrust: '131 kN (AB)' },
  mass: { min: 8570, max: 14000, def: 9000, step: 50 }, fuelMax: 3200,
  aero: { S: 27.87, CLapp: 1.1, CDg: .13, mu: .3, stall: 26 },
  engine: { count: 1, dry: 76, ab: 131 },
  approach: { glide: 3, aoa: 13, flare: true, aerobrake: true, xwind: 25 },
  handling: { wob: .5, freq: 1.1 }, gearH: 1.8, gearLimit: 3.0, hook: true,
  model: {
    fus: { st: [[-7.76, .45, .45, 0, 2], [-6.9, .52, .5, 0, 2], [-5.5, .64, .66, 0, 2.3], [-3, .76, .8, 0, 2.6], [0, .76, .85, 0, 2.6],
      [2, .7, .85, .1, 2.6], [3.8, .64, .75, .2, 2.3], [5.2, .55, .55, .2, 2], [6.6, .3, .3, .1, 2], [7.3, 0, 0, .04, 2]] },
    wing: { pts: [[.75, .2], [4.73, -3.0], [4.73, -4.1], [.75, -4.6]], y: -.05, th: .3, dih: 0 },
    lex: { pts: [[.5, 4.1], [.98, .6], [.98, .2], [.5, .2]], y: .02, th: .1 },
    stab: { pts: [[.55, -5.4], [2.79, -7.2], [2.79, -7.85], [.55, -7.65]], y: -.1, th: .16, dih: -10 },
    fins: [{ x: 0, y: .6, cant: 0, th: .22, pts: [[0, -3.6], [2.5, -5.8], [2.5, -6.9], [0, -7.2]] },
      ...[-1, 1].map(s => ({ x: s * .42, y: -.45, cant: 165, th: .1, pts: [[0, -5.1], [.65, -5.9], [.65, -6.5], [0, -6.6]] }))],
    intakes: [{ x: 0, y: -.98, z: 2.75, w: 1.0, h: .74, len: 3.6, kind: 'chin', rake: .35 }],
    nozzles: [{ x: 0, y: 0, z: -7.76, r: .5, len: 1.1, kind: 'round' }],
    tipRails: .25,
    gear: [[0, 1.95], [1.18, -2.05]], canopy: { y: .7, z: 4.2, r: .47, h: .62, lf: 1.6, la: 1.9, pf: 1.8, pa: 1.75 }, cockpit: { x: 0, y: 1.06, z: 4.25, layout: 'f16', hud: '#5dff8f' },
    livery: { base: '#7e8a92', patches: ['#6f7b84', '#8d98a0'], text: 'VIPER', tag: 'AF 90-0700' },
  },
};

const f18 = {
  id: 'f18', hangar: { L: 390, W: 29, H: 11 }, name: 'F/A-18E Super Hornet', short: 'F/A-18E', role: 'Carrier strike fighter', group: 'Fighters',
  spec: { length: 18.31, span: 13.62, height: 4.88, empty: 14552, mtow: 29937, engines: '2 × F414-GE-400', thrust: '2 × 98 kN (AB)' },
  mass: { min: 14552, max: 21000, def: 15500, step: 100 }, fuelMax: 6560,
  aero: { S: 46.45, CLapp: 1.43, CDg: .14, mu: .3, stall: 40 },
  engine: { count: 2, dry: 62, ab: 98 },
  approach: { glide: 3, aoa: 8.1, flare: false, aerobrake: false, xwind: 30 },
  handling: { wob: .45, freq: 1.0 }, gearH: 1.6, gearLimit: 7.6, hook: true, navyHook: true,
  model: {
    fus: { st: [[-9.31, .95, .5, 0, 2.5], [-7.5, 1.0, .6, 0, 2.8], [-4, 1.2, .8, 0, 3.2], [0, 1.25, .85, 0, 3.2], [2.5, 1.05, .85, .1, 3],
      [4.8, .72, .85, .3, 2.4], [6.4, .6, .65, .27, 2.2], [8, .35, .35, .15, 2], [9, 0, 0, .1, 2]] },
    wing: { pts: [[1.6, .6], [6.81, -1.2], [6.81, -2.75], [1.6, -4.4]], y: .15, th: .4, dih: -3 },
    lex: { pts: [[.62, 5.6], [1.75, 1.4], [1.75, .6], [.62, .6]], y: .24, th: .12 },
    stab: { pts: [[1.0, -6.0], [3.6, -7.9], [3.6, -8.7], [1.0, -9.05]], y: 0, th: .2, dih: -2 },
    fins: [-1, 1].map(s => ({ x: s * 1.0, y: .45, cant: 20, th: .2, pts: [[0, -3.7], [3.0, -6.4], [3.0, -7.5], [0, -7.9]] })),
    intakes: [-1, 1].map(s => ({ x: s * 1.08, y: -.42, z: 2.7, w: .72, h: .92, len: 3.2, kind: 'caret', rake: .45 })),
    nozzles: [-1, 1].map(s => ({ x: s * .56, y: 0, z: -9.31, r: .5, len: 1.2, kind: 'round' })),
    gear: [[0, 4.55], [1.6, -1.4]], canopy: { y: .92, z: 5.15, r: .49, h: .59, lf: 1.5, la: 1.8, pf: 1.75, pa: 1.75 }, cockpit: { x: 0, y: 1.25, z: 5.2, layout: 'f18', hud: '#5dff8f' },
    livery: { base: '#8d969d', patches: ['#848e95', '#959ea4'], text: 'NAVY', tag: 'NK 202' },
  },
};

const f22 = {
  id: 'f22', hangar: { L: 360, W: 29, H: 11 }, name: 'F-22A Raptor', short: 'F-22A', role: 'Stealth air-dominance fighter', group: 'Fighters',
  spec: { length: 18.92, span: 13.56, height: 5.08, empty: 19700, mtow: 38000, engines: '2 × F119-PW-100', thrust: '2 × 156 kN (AB)' },
  mass: { min: 19700, max: 27000, def: 20500, step: 100 }, fuelMax: 8200,
  aero: { S: 78.04, CLapp: 1.04, CDg: .16, mu: .3, stall: 45 },
  engine: { count: 2, dry: 116, ab: 156 },
  approach: { glide: 3, aoa: 12, flare: true, aerobrake: true, xwind: 30 },
  handling: { wob: .35, freq: 1.2 }, gearH: 1.6, gearLimit: 3.6, hook: true,
  model: {
    fus: { st: [[-9.62, 1.3, .4, 0, 2], [-9, 1.4, .45, 0, 2], [-7.5, 1.8, .55, 0, 2.2], [-4, 2.15, .7, 0, 2.3], [0, 2.15, .76, 0, 2.3],
      [3, 1.85, .8, .05, 2.1], [5, 1.05, .76, .25, 1.75], [6.5, .85, .56, .2, 1.65], [8.2, .45, .3, .1, 1.6], [9.3, 0, 0, .04, 1.6]] },
    wing: { pts: [[2.0, 1.2], [6.78, -3.1], [6.78, -4.3], [2.0, -6.4]], y: .1, th: .36, dih: -3.25 },
    stab: { pts: [[1.9, -6.1], [4.4, -8.1], [4.4, -8.9], [1.9, -9.45]], y: .05, th: .18, dih: 0 },
    fins: [-1, 1].map(s => ({ x: s * 1.75, y: .7, cant: 28, th: .2, pts: [[0, -4.8], [3.15, -7.3], [3.15, -8.5], [0, -8.0]] })),
    intakes: [-1, 1].map(s => ({ x: s * 1.95, y: -.1, z: 3.7, w: .9, h: 1.1, len: 3.6, kind: 'caret', rake: .7 })),
    nozzles: [-1, 1].map(s => ({ x: s * .78, y: 0, z: -9.62, r: .5, h: .32, len: 1.3, kind: '2d' })),
    gear: [[0, 4.3], [1.62, -1.75]], canopy: { y: .75, z: 5.65, r: .52, h: .62, lf: 1.65, la: 2.2, pf: 1.75, pa: 1.65, tint: 0xb98a3a }, cockpit: { x: 0, y: 1.1, z: 5.7, layout: 'f22', hud: '#62ff9a' },
    livery: { base: '#7f878c', patches: ['#767e84', '#888f94'], text: 'RAPTOR', tag: 'AF 05-4100' },
  },
};

const f35 = {
  id: 'f35', hangar: { L: 430, W: 26, H: 10 }, name: 'F-35A Lightning II', short: 'F-35A', role: 'Stealth multirole fighter', group: 'Fighters',
  spec: { length: 15.7, span: 10.7, height: 4.38, empty: 13290, mtow: 31800, engines: '1 × F135-PW-100', thrust: '191 kN (AB)' },
  mass: { min: 13290, max: 20000, def: 14000, step: 100 }, fuelMax: 8280,
  aero: { S: 42.7, CLapp: 1.2, CDg: .14, mu: .3, stall: 50 },
  engine: { count: 1, dry: 125, ab: 191 },
  approach: { glide: 3, aoa: 12, flare: true, aerobrake: false, xwind: 25 },
  handling: { wob: .3, freq: 1.3 }, gearH: 1.45, gearLimit: 3.3, hook: true,
  model: {
    fus: { st: [[-8.1, .62, .55, 0, 2], [-7.4, .75, .6, 0, 2], [-6, 1.15, .75, 0, 2.1], [-3.5, 1.55, .95, 0, 2.3], [0, 1.6, 1.0, 0, 2.3],
      [2, 1.45, .95, .1, 2.1], [3.8, .95, .85, .25, 1.9], [5.2, .78, .62, .25, 1.8], [6.6, .42, .32, .12, 1.7], [7.6, 0, 0, .04, 1.7]] },
    wing: { pts: [[1.55, .6], [5.35, -1.9], [5.35, -3.2], [1.55, -4.9]], y: .05, th: .42, dih: 0 },
    stab: { pts: [[1.3, -5.2], [3.4, -6.7], [3.4, -7.5], [1.3, -8.0]], y: .05, th: .18, dih: 0 },
    fins: [-1, 1].map(s => ({ x: s * 1.15, y: .75, cant: 25, th: .18, pts: [[0, -3.6], [2.4, -5.6], [2.4, -6.6], [0, -6.4]] })),
    intakes: [-1, 1].map(s => ({ x: s * 1.28, y: -.05, z: 3.5, w: .75, h: .95, len: 3.0, kind: 'caret', rake: .55 })),
    nozzles: [{ x: 0, y: 0, z: -8.1, r: .62, len: 1.25, kind: 'round' }],
    gear: [[0, 3.1], [1.6, -1.55]], canopy: { y: .83, z: 4.35, r: .51, h: .6, lf: 1.5, la: 1.5, pf: 1.75, pa: 1.6, tint: 0xb98a3a }, cockpit: { x: 0, y: 1.16, z: 4.4, layout: 'f35', hud: '#7dffb0' },
    livery: { base: '#6f777c', patches: ['#666e73', '#788085'], text: 'LIGHTNING', tag: 'AF 12-5050' },
  },
};

// ---------------------------------------------------------------- original fleet
const stations = (prof, sy) => prof.map(([r, z]) => [z, r, r * sy, 0, 2]);

const falcon = {
  id: 'falcon', hangar: { L: 350, W: 27, H: 10 }, name: 'FALCON F-1', short: 'F-1', role: 'Concept strike jet', group: 'Concepts',
  spec: { length: 14.2, span: 11.2, height: 4.3, empty: 8000, mtow: 21000, engines: '2 × TF-12 (podded)', thrust: '2 × 60 kN' },
  mass: { min: 8000, max: 18000, def: 12000, step: 100 }, fuelMax: 3000,
  aero: { S: 38, CLapp: 1.32, CDg: .14, mu: .3, stall: 22 },
  engine: { count: 2, dry: 60, ab: 0 },
  approach: { glide: 3, aoa: 8, flare: true, aerobrake: false, xwind: 28 },
  handling: { wob: .6, freq: .9 }, gearH: 1.5, gearLimit: 3.3, hook: false,
  model: {
    fus: { st: stations([[0, -7], [.3, -7], [.55, -6], [.8, -4.5], [1.05, -2], [1.1, 0], [1.05, 2.5], [.85, 4.5], [.5, 6], [.2, 6.8], [0, 7.2]], .9) },
    wing: { pts: [[.5, 1.5], [5.6, -2.2], [5.6, -4], [.5, -2.2]], y: -.1, th: .22, dih: 0 },
    stab: { pts: [[.5, -5.6], [2.8, -7], [2.8, -7.7], [.4, -7.1]], y: .3, th: .12, dih: 0 },
    fins: [{ x: 0, y: .5, cant: 0, th: .14, pts: [[0, -3.5], [2.3, -6.3], [2.3, -7.0], [0, -7.0]] }],
    engines: [{ x: 1.5, y: -.15, z: -4.3, r: .5, len: 4.6 }],
    gear: [[0, 3.5], [1.8, -1]], canopy: { y: .7, z: 3.85, r: .49, h: .6, lf: 1.5, la: 1.8, pf: 1.75, pa: 1.7 }, cockpit: { x: 0, y: 1.04, z: 3.9, layout: 'falcon', hud: '#5dff8f' },
    livery: { base: '#8e979c', patches: ['#7a858b', '#9fa8ad'], text: 'FALCON', tag: 'F-1' },
  },
};

const atlas = {
  id: 'atlas', hangar: { L: 330, W: 56, H: 21 }, name: 'ATLAS C-4', short: 'C-4', role: 'Heavy transport', group: 'Concepts',
  spec: { length: 34.5, span: 38.0, height: 14.6, empty: 34000, mtow: 79000, engines: '4 × TP-400 turboprop', thrust: '4 × 8 MW' },
  mass: { min: 30000, max: 60000, def: 45000, step: 500 }, fuelMax: 14000,
  aero: { S: 120, CLapp: 1.6, CDg: .1, mu: .3, stall: 16, reverse: 1.6 },
  engine: { count: 4, dry: 70, ab: 0 },
  approach: { glide: 3, aoa: 5, flare: true, aerobrake: false, xwind: 30 },
  handling: { wob: 1.0, freq: .5 }, gearH: 3.6, gearLimit: 3.0, hook: false,
  model: {
    fus: { st: stations([[0, -17], [.8, -17], [1.8, -15], [3, -10], [3.4, -3], [3.4, 8], [2.9, 12.5], [1.8, 15.5], [0, 17.5]], .92) },
    wing: { pts: [[2.5, 4], [19, -.5], [19, -4], [2.5, -6.5]], y: 2.1, th: .7, dih: 0 },
    stab: { pts: [[1, -12], [8, -15.5], [8, -17.5], [1, -16.5]], y: 10.3, th: .3, dih: 0 },
    fins: [{ x: 0, y: 2.2, cant: 0, th: .3, pts: [[0, -9], [8.8, -15], [8.8, -17.5], [0, -17.5]] }],
    engines: [{ x: 7.5, y: .8, z: 0, r: 1.1, len: 4.6 }, { x: 13.5, y: .8, z: 0, r: 1.1, len: 4.6 }],
    gear: [[0, 12], [3.2, -2], [3.2, -6]], sponson: { x: 3.2, y: -2, z: -4, w: 1.5, h: 1.7, len: 10 }, canopy: null, cockpit: { x: .55, y: 1.0, z: 14.7, layout: 'atlas', hud: '#7dffb0' },
    livery: { base: '#7b8466', patches: ['#6a7457', '#8a9271'], text: 'ATLAS', tag: 'C-4' },
  },
};

const wasp = {
  id: 'wasp', hangar: { L: 90, W: 27, H: 9 }, name: 'WASP V-2', short: 'V-2', role: 'Tilt-rotor VTOL', group: 'Concepts',
  spec: { length: 10.1, span: 11.4, height: 3.75, empty: 3500, mtow: 8000, engines: '2 × T-9 turboshaft', thrust: '2 × 1.4 MW' },
  mass: { min: 3500, max: 7500, def: 5200, step: 50 }, fuelMax: 1200,
  aero: { S: 16, CLapp: 4.5, CDg: .1, mu: .3, stall: 18 },
  engine: { count: 2, dry: 30, ab: 0 },
  approach: { glide: 6, aoa: 4, flare: true, aerobrake: false, xwind: 20 },
  handling: { wob: .8, freq: .7 }, gearH: 1.35, gearLimit: 3.5, hook: false,
  vtol: { hoverMax: 6200, vapp: 40 },
  model: {
    fus: { st: stations([[0, -5], [.3, -5], [.7, -3.5], [1, -1], [1, 1.5], [.75, 3.5], [.3, 4.7], [0, 5.1]], 1) },
    wing: { pts: [[.6, 1], [4, .4], [4, -1.4], [.6, -1.8]], y: .1, th: .15, dih: 0 },
    stab: { pts: [[.4, -3.6], [1.8, -4.5], [1.8, -5], [.3, -4.8]], y: .3, th: .1, dih: 0 },
    fins: [{ x: 0, y: .6, cant: 0, th: .1, pts: [[0, -3], [1.8, -4.6], [1.8, -5], [0, -5]] }],
    engines: [{ x: 4, y: .35, z: -.4, r: .5, len: 1.5 }],
    rotors: [{ x: 4, y: 1.3, z: -.4, r: 1.7 }],
    gear: [[0, 2.7], [1.4, -1.35]], canopy: { y: .5, z: 2.75, r: .62, h: .75, lf: 1.45, la: 1.5, pf: 1.85, pa: 1.8 }, cockpit: { x: 0, y: .98, z: 2.8, layout: 'wasp', hud: '#7dffb0' },
    livery: { base: '#a39a82', patches: ['#938a73', '#b2a990'], text: 'WASP', tag: 'V-2' },
  },
};

// ---------------------------------------------------------------- geometry helpers
// Fuselage cross-section at z: { hw, hh, yc, n } (0 outside the body).
export function fusAt(m, z) {
  const st = m.fus.st;
  if (z <= st[0][0] || z >= st[st.length - 1][0]) return { hw: 0, hh: 0, yc: 0, n: 2 };
  for (let i = 1; i < st.length; i++) if (z <= st[i][0]) {
    const a = st[i - 1], b = st[i], u = (z - a[0]) / (b[0] - a[0] || 1), s = u * u * (3 - 2 * u), l = (k, w) => a[k] + (b[k] - a[k]) * w;
    // half-width/height eased so the nose and tail close smoothly
    return { hw: l(1, u), hh: l(2, u), yc: l(3, s), n: l(4, u) };
  }
  return { hw: 0, hh: 0, yc: 0, n: 2 };
}
// Point on the fuselage surface at angle th (0 = top, pi/2 = +x side).
export function fusPoint(f, th) {
  const c = Math.cos(th), s = Math.sin(th), e = 2 / f.n;
  return [f.hw * Math.sign(s) * Math.abs(s) ** e, f.yc + f.hh * Math.sign(c) * Math.abs(c) ** e];
}
// Superellipse "radius ratio" of (x, y) relative to the section (<1 = inside).
export function fusRatio(f, x, y) {
  if (f.hw <= 0 || f.hh <= 0) return 9;
  return (Math.abs(x / f.hw) ** f.n + Math.abs((y - f.yc) / f.hh) ** f.n) ** (1 / f.n);
}
export const finTop = f => f.y + Math.max(...f.pts.map(p => p[0])) * Math.cos(f.cant * Math.PI / 180);

// Canopy section at z: an ellipse of half-width w and height h standing on base height y. null outside it.
export function canopyAt(m, z) {
  const c = m.canopy; if (!c) return null;
  const f = z > c.z, u = Math.abs(z - c.z) / (f ? c.lf : c.la); if (u >= 1) return null;
  const p = f ? c.pf : c.pa, g = (1 - u ** p) ** (1 / p);
  return { w: c.r * g, h: c.h * g, y: c.y };
}
// Upper fuselage surface height at lateral offset x (null beyond the side of the body).
export function fusTop(f, x) { const q = 1 - Math.abs(x / f.hw) ** f.n; return q <= 0 ? null : f.yc + f.hh * q ** (1 / f.n); }
// Canopy sill at z: where the glass meets the fuselage skin, on the +x side. `skirt` = fairing height below the glass.
export function sillAt(m, z) {
  const c = canopyAt(m, z); if (!c) return null;
  const f = fusAt(m, z), top = fusTop(f, c.w);
  if (top !== null && top <= c.y) return { x: c.w, y: c.y, skirt: c.y - top, c };
  let lo = 0, hi = Math.PI / 2;                                // angle from the crown: the glass is above the skin at lo
  const above = a => { const x = c.w * Math.sin(a), t = fusTop(f, x); return t === null || c.y + c.h * Math.cos(a) > t; };
  if (top === null || !above(0)) return top === null ? { x: c.w, y: c.y, skirt: c.y - f.yc, c } : null;
  for (let i = 0; i < 24; i++) { const a = (lo + hi) / 2; if (above(a)) lo = a; else hi = a; }
  return { x: c.w * Math.sin(lo), y: c.y + c.h * Math.cos(lo), skirt: 0, c };
}

function derive(t) {
  const m = t.model, zs = m.fus.st.map(s => s[0]);
  t.z0 = Math.min(...zs); t.z1 = Math.max(...zs); t.length = t.z1 - t.z0;
  const tip = Math.max(...m.wing.pts.map(p => p[0])) + (m.tipRails || 0);
  t.span = 2 * Math.max(tip, ...m.stab.pts.map(p => p[0]), ...(m.rotors || []).map(r => r.x + r.r));
  t.tailH = t.gearH + Math.max(...m.fins.map(finTop));
  t.gearTrack = 2 * Math.max(0, ...m.gear.map(g => g[0]));
  t.vtolCapable = !!t.vtol;
  return t;
}

export const TYPES = [f15, f16, f18, f22, f35, falcon, atlas, wasp].map(derive);
export const AIRCRAFT = Object.fromEntries(TYPES.map(t => [t.id, t]));
export const defaultsFor = t => ({ mass: t.mass.def, fuelPct: 55, dL: 0, dR: 0, dT: 0, dE: 0, gear: 100 });
export { KT };

// Plan-view outline polygons in (side, along) = (x, z), for silhouettes and the plan map.
const PF = new WeakMap();                                   // planform is static per type: compute once
export function planform(t) { let r = PF.get(t); if (!r) PF.set(t, r = planform0(t)); return r; }
function planform0(t) {
  const m = t.model, polys = [], st = m.fus.st, N = 40, L = [], R = [];
  for (let i = 0; i <= N; i++) { const z = t.z0 + (t.z1 - t.z0) * i / N, f = fusAt(m, z); L.push([f.hw, z]); R.push([-f.hw, z]); }
  polys.push([...L, ...R.reverse()]);
  const mirror = (pts, sg) => pts.map(([x, z]) => [sg * x, z]);
  for (const sg of [1, -1]) {
    polys.push(mirror(m.wing.pts, sg), mirror(m.stab.pts, sg));
    if (m.lex) polys.push(mirror(m.lex.pts, sg));
    if (m.tipRails) { const tp = m.wing.pts[1][0], z = m.wing.pts[1][1]; polys.push(mirror([[tp, z + .4], [tp + m.tipRails, z + .4], [tp + m.tipRails, z - 1.6], [tp, z - 1.6]], sg)); }
  }
  for (const fn of m.fins) {
    const a = fn.cant * Math.PI / 180, h = Math.max(...fn.pts.map(p => p[0])), dx = Math.sin(a) * h * Math.sign(fn.x || 1);
    const zf = fn.pts.map(p => p[1]);
    polys.push([[fn.x - .12, Math.max(...zf)], [fn.x + dx + .12, Math.max(...zf) - .3], [fn.x + dx + .12, Math.min(...zf)], [fn.x - .12, Math.min(...zf)]]);
  }
  for (const it of m.intakes || []) polys.push([[it.x - it.w / 2, it.z], [it.x + it.w / 2, it.z], [it.x + it.w / 2, it.z - it.len], [it.x - it.w / 2, it.z - it.len]]);
  for (const e of m.engines || []) for (const sg of e.x ? [1, -1] : [1]) polys.push([[sg * e.x - e.r, e.z + e.len / 2], [sg * e.x + e.r, e.z + e.len / 2], [sg * e.x + e.r, e.z - e.len / 2], [sg * e.x - e.r, e.z - e.len / 2]]);
  const circles = (m.rotors || []).flatMap(r => [[r.x, r.z, r.r], [-r.x, r.z, r.r]]);
  return { polys, circles };
}
