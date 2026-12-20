import * as THREE from 'three';
import { fusAt, fusPoint } from '../core/aircraft.js';
import { rideHeight, gearSpec, wheels, stowedBottom, isBelly } from '../core/ground.js';
import { panelTex, tiled, fanTex, liveryTex } from './textures.js';
import { carve, canopyRegion, canopyParts, paneRegion, windowParts } from './cockpit/shell.js';
import { cockpitFor, LAYER } from './cockpit/index.js';
import { LAYOUTS } from './cockpit/layouts.js';

const ORANGE = 0xff9a3c, D2R = Math.PI / 180;
const P = c => 0.2969 * Math.sqrt(c) - 0.126 * c - 0.3516 * c * c + 0.2843 * c ** 3 - 0.1036 * c ** 4; // NACA-style thickness (peak ~0.1)

// Lofted surface with an airfoil section, taper and dihedral. dmg bends the tip down.
// pts: [rootLE, tipLE, tipTE, rootTE] as [span, z]. Returned in the model frame (span along x).
export function wingGeo(pts, th, sg, dmg = 0, NS = 14, NC = 28, dih = 0) {
  const [rf, tf, tr, rr] = pts, pos = [], uv = [], idx = [], span = Math.abs(tf[0] - rf[0]) || 1, ring = 2 * NC + 1, td = Math.tan(dih * D2R);
  for (let i = 0; i <= NS; i++) {
    const u = i / NS, lx = rf[0] + (tf[0] - rf[0]) * u, lz = rf[1] + (tf[1] - rf[1]) * u;
    const tx = rr[0] + (tr[0] - rr[0]) * u, tz = rr[1] + (tr[1] - rr[1]) * u;
    const taper = 1 - .55 * u, bend = -(dmg / 100) * (dmg > 30 ? .09 : .03) * span * u * u + u * span * .015;
    for (let k = 0; k <= 2 * NC; k++) {
      const up = k <= NC, c = up ? k / NC : (2 * NC - k) / NC, x = lx + (tx - lx) * c;
      pos.push(sg * x, (up ? 1 : -1) * th * .5 * P(c) / .1 * taper + bend + x * td, lz + (tz - lz) * c);
      uv.push(k / (2 * NC), u);
    }
  }
  for (let i = 0; i < NS; i++) for (let k = 0; k < 2 * NC; k++) { const a = i * ring + k, c = a + ring; idx.push(a, c, a + 1, a + 1, c, c + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}

// Fuselage loft from superellipse stations: chined (F-22/F-35), boxy (F-15) or round (transport).
// Rings are denser around the cockpit, where the opening is cut.
function fuselageGeo(m, z0, z1) {
  const NT = 72, pos = [], uv = [], idx = [], zs = [], c = m.canopy;
  for (let i = 0; i <= 110; i++) { const u = i / 110, w = u < .12 ? u * u / .12 * .5 + u * .5 : u; zs.push(z0 + (z1 - z0) * (.5 - .5 * Math.cos(Math.PI * w))); }
  if (c) for (let z = c.z - c.la - .05; z < c.z + c.lf + .05; z += .035) zs.push(z);
  zs.sort((a, b) => a - b); const NZ = zs.length - 1;
  for (let i = 0; i <= NZ; i++) {
    const z = zs[i];
    const f = fusAt(m, Math.min(z1 - 1e-4, Math.max(z0 + 1e-4, z)));
    for (let j = 0; j <= NT; j++) { const [x, y] = fusPoint(f, j / NT * 2 * Math.PI); pos.push(x, y, z); uv.push(j / NT, (z - z0) / (z1 - z0)); }
  }
  for (let i = 0; i < NZ; i++) for (let j = 0; j < NT; j++) { const a = i * (NT + 1) + j, b = a + NT + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }   // outward winding
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}

// Intake duct: open box whose front face is raked (box, chin) or swept in two planes (caret/DSI).
function intakeGeo(it) {
  const g = new THREE.BoxGeometry(it.w, it.h, it.len, 4, 4, 6), p = g.attributes.position, out = Math.sign(it.x) || 0;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), fy = y / it.h + .5, fx = x / it.w + .5, front = (z + it.len / 2) / it.len;
    let rake = 0;
    if (it.kind === 'box') rake = it.rake * (fy - .5);
    else if (it.kind === 'chin') rake = it.rake * (.5 - fy);
    else rake = it.rake * ((fy - .5) * .6 + (out ? (out > 0 ? fx : 1 - fx) - .5 : 0) * .8);
    p.setZ(i, z + rake * front);
  }
  g.computeVertexNormals(); g.translate(it.x, it.y, it.z - it.len / 2); return g;
}

// opts.parked: static scenery copy with blacked-out glass and no interior.
export function buildModel(type, s, opts = {}) {
  const m = type.model, mats = [], rotors = [], fans = [], strobes = [], glows = [], skins = [];
  const sc = Math.max(1, type.gearH / 1.5), big = type.span > 20;
  const body = new THREE.Group(), gearG = new THREE.Group(), sides = [1, -1], layout = LAYOUTS[m.cockpit.layout];
  const mk = (c, o = {}) => {
    const x = new THREE.MeshPhysicalMaterial({ color: c, roughness: .4, metalness: .55, side: THREE.DoubleSide, envMapIntensity: .7, ...o });
    x.userData.e = x.emissive.getHex(); mats.push(x); return x;
  };
  const skin = (dmg, rx, ry, { kind = 'wing', lt = 1, ...o } = {}) => {
    const bad = dmg > 30, bump = tiled(panelTex(false), rx, ry);
    const map = bad ? tiled(panelTex(true), rx, ry) : lt === 1 ? liveryTex(m.livery, kind) : tiled(liveryTex(m.livery, kind), lt, lt);
    return mk(bad ? 0xc9a27a : 0xffffff, { map, bumpMap: bump, bumpScale: 1.2, metalness: .3, roughness: .5, clearcoat: bad ? 0 : .35, clearcoatRoughness: .35,
      emissive: bad ? 0x2a1200 : 0x000000, ...o });
  };
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = body, isSkin = false) => {
    const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); parent.add(o); if (isSkin) { o.userData.skin = true; skins.push(o); } return o;
  };
  const z0 = type.z0, z1 = type.z1;

  // ---- fuselage: lofted cross-sections, radome, counter-shading, heat-stained tail
  const fg = fuselageGeo(m, z0, z1), pa = fg.attributes.position, nr = fg.attributes.normal, cols = [];
  const fighter = type.group === 'Fighters';
  for (let i = 0; i < pa.count; i++) {
    const t = (pa.getZ(i) - z0) / (z1 - z0), c = new THREE.Color(1, 1, 1);
    if (t > (fighter ? .93 : .9)) c.set(fighter ? 0x8b9297 : 0x4a5256);
    else if (t < .04) c.set(0x5a5550);
    c.multiplyScalar(1.04 - .16 * (nr.getY(i) * .5 + .5)); cols.push(c.r, c.g, c.b);
  }
  fg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  const hole = m.canopy ? [canopyRegion(m)] : layout.windows.panes.map(p => paneRegion(layout.windows, p));
  const fusM = skin(0, 8, Math.max(2, type.length / 3), { vertexColors: true, kind: 'fuselage' }); add(carve(fg, hole), fusM, 0, 0, 0, body, true); fg.dispose();

  // ---- canopy glass, frames and the real cockpit interior behind it
  const cp = m.cockpit, tint = m.canopy?.tint, both = o => { o.layers.enable(LAYER.COCKPIT); return o; };
  const glassM = new THREE.MeshPhysicalMaterial({ color: tint || 0x1c2a2e, metalness: tint ? .75 : .1, roughness: .04, clearcoat: 1, clearcoatRoughness: .03, transparent: true, opacity: opts.parked ? .94 : tint ? .42 : .26, envMapIntensity: 2.2, depthWrite: !!opts.parked });
  if (opts.parked) glassM.color.set(tint ? 0x3a2f14 : 0x0b1418);
  const innerM = new THREE.MeshPhysicalMaterial({ color: tint || 0xdcecf0, roughness: .05, metalness: 0, transparent: true, opacity: tint ? .075 : .045, side: THREE.BackSide, depthWrite: false, envMapIntensity: 1.6 });
  const frameM = mk(tint ? 0x3c4346 : 0x343c40, { metalness: .3, roughness: .55 });
  if (m.canopy) {
    const q = canopyParts(m, layout.bows);
    add(q.glass, glassM).renderOrder = 6; const inn = add(q.inner, innerM); inn.renderOrder = 7; inn.layers.set(LAYER.COCKPIT);
    const fair = mk(m.livery.base, { metalness: .3, roughness: .55 }); q.skirt.forEach(g => both(add(g, fair))); q.rail.forEach(g => both(add(g, frameM))); q.bow.forEach(g => both(add(g, frameM)));
  } else { glassM.side = THREE.DoubleSide; glassM.opacity = opts.parked ? .94 : .3; const q = windowParts(m, layout.windows); q.glass.forEach(g => (add(g, glassM).renderOrder = 6)); q.frame.forEach(g => add(g, frameM)); }
  const ck = opts.parked ? null : cockpitFor(type, opts.lite); if (ck) body.add(ck.group, ck.pilot);

  // ---- wings, LEX, stabilisers, tails, nav lights
  const wt = m.wing.pts, tipX = (wt[1][0] + wt[2][0]) / 2, tipZ = (wt[1][1] + wt[2][1]) / 2, tipY = m.wing.y + tipX * Math.tan((m.wing.dih || 0) * D2R);
  for (const sg of sides) {
    const dmg = sg > 0 ? s.dL : s.dR;
    add(wingGeo(wt, m.wing.th, sg, dmg, 16, 32, m.wing.dih || 0), skin(dmg, 2, 4), 0, m.wing.y, 0, body, true);
    if (m.lex) add(wingGeo(m.lex.pts, m.lex.th, sg, 0, 6, 18), skin(0, 1, 2), 0, m.lex.y, 0, body, true);
    add(wingGeo(m.stab.pts, m.stab.th, sg, s.dT, 10, 20, m.stab.dih || 0), skin(s.dT, 1, 2), 0, m.stab.y, 0, body, true);
    const nav = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: sg > 0 ? 0xff2020 : 0x20ff40, emissiveIntensity: 2.5 });
    add(new THREE.SphereGeometry(.07 * sc, 10, 8), nav, sg * (tipX + (m.tipRails || 0)), tipY + .05, tipZ + .4);
    const st = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xffffff, emissiveIntensity: .3 }); strobes.push(st);
    add(new THREE.SphereGeometry(.06 * sc, 8, 6), st, sg * tipX, tipY + .1, tipZ - .3);
    if (m.tipRails) {                                                   // wingtip launcher with a training round
      const rail = add(new THREE.BoxGeometry(.12, .12, 2.6), mk(0x6d777d), sg * (tipX + .1), tipY, tipZ - .3, body, true);
      const msl = add(new THREE.CylinderGeometry(.065, .065, 2.9, 14), mk(0xe8ecee, { metalness: .2 }), sg * (tipX + .1), tipY - .14, tipZ - .1); msl.rotation.x = Math.PI / 2;
      const nose = add(new THREE.ConeGeometry(.065, .25, 14), mk(0x5b6166), sg * (tipX + .1), tipY - .14, tipZ + 1.42); nose.rotation.x = Math.PI / 2;
      for (const zf of [.9, -1.2]) for (let k = 0; k < 4; k++) { const f = add(new THREE.BoxGeometry(.01, .22, .25), mk(0xe8ecee), sg * (tipX + .1), tipY - .14, tipZ + zf); f.rotation.z = k * Math.PI / 4; }
      void rail;
    }
  }
  for (const fn of m.fins) {
    const g = wingGeo(fn.pts, fn.th, 1, s.dT, 10, 22), sgx = Math.sign(fn.x) || 1;
    g.rotateZ(Math.PI / 2); g.rotateZ(-fn.cant * D2R * sgx); g.translate(fn.x, fn.y, 0);
    add(g, skin(s.dT, 1, 1.5), 0, 0, 0, body, true);
    if (fn.cant < 90) {
      const h = Math.max(...fn.pts.map(p => p[0])), top = fn.pts[2], a = -fn.cant * D2R * sgx;
      const st = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xffffff, emissiveIntensity: .3 }); strobes.push(st);
      add(new THREE.SphereGeometry(.06 * sc, 8, 6), st, fn.x - Math.sin(a) * h, fn.y + Math.cos(a) * h + .05, top[1]);
    }
  }

  // ---- intakes, nozzles, podded engines
  const dE = s.dE > 30, dark = new THREE.MeshStandardMaterial({ color: 0x050607, roughness: .95 });
  for (const it of m.intakes || []) {
    add(intakeGeo(it), skin(0, 1, 1), 0, 0, 0, body, true);
    const mouth = add(new THREE.PlaneGeometry(it.w * .84, it.h * .84), dark, it.x, it.y, it.z - .2); mouth.rotation.y = 0;
  }
  const burnt = mk(dE ? 0x7a4a2a : 0x4c4844, { metalness: .9, roughness: .38, map: tiled(panelTex(true), 2, 1), emissive: dE ? 0x3a1400 : 0 });
  for (const nz of m.nozzles || []) {
    const len = nz.len, gm = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: dE ? 0xff6a00 : 0xff9a55, emissiveIntensity: 1 });
    glows.push({ mat: gm, bad: dE });
    if (nz.kind === '2d') {
      const h = nz.h, w = nz.r;
      add(new THREE.BoxGeometry(2 * w, 2 * h, len, 1, 1, 1), burnt, nz.x, nz.y, nz.z + len / 2, body, true);
      for (const sy of [1, -1]) { const flap = add(new THREE.BoxGeometry(2 * w, .05, .55), burnt, nz.x, nz.y + sy * (h - .05), nz.z - .2); flap.rotation.x = sy * .12; }
      const gl = add(new THREE.PlaneGeometry(2 * w * .85, 2 * h * .7), gm, nz.x, nz.y, nz.z + .25); gl.rotation.y = Math.PI;
    } else {
      const r = nz.r, prof = [[r * .96, len], [r, len * .55], [r * .95, len * .2], [r * .86, 0], [r * .8, .02]].map(([a, b]) => new THREE.Vector2(a, b));
      const lg = new THREE.LatheGeometry(prof, 32), noz = add(lg, burnt, nz.x, nz.y, nz.z, body, true); noz.rotation.x = Math.PI / 2;
      add(new THREE.CircleGeometry(r * .8, 24), dark, nz.x, nz.y, nz.z + len * .7).rotation.y = Math.PI;
      const gl = add(new THREE.CircleGeometry(r * .62, 24), gm, nz.x, nz.y, nz.z + len * .6); gl.rotation.y = Math.PI;
      for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, seam = add(new THREE.BoxGeometry(.015, .03, len * .55), mk(0x2e2b29, { metalness: .9 }), nz.x + Math.cos(a) * r * .9, nz.y + Math.sin(a) * r * .9, nz.z + len * .25); seam.rotation.z = a; }
    }
  }
  for (const e of m.engines || []) for (const sg of e.x === 0 ? [1] : sides) {
    const g = new THREE.Group(); g.position.set(sg * e.x, e.y, e.z); body.add(g);
    const R = e.r, L2 = e.len / 2, em = mk(dE ? 0xffa95a : 0x5a6468, { metalness: .9, roughness: .35, map: dE ? tiled(panelTex(true), 1, 1) : null, emissive: dE ? 0x7a3a00 : 0x000000 });
    const prof = [[R * .8, L2], [R * .96, L2 - .15], [R, L2 - .5], [R, 0], [R * .9, -L2 * .7], [R * .72, -L2]].map(([r, y]) => new THREE.Vector2(r, y));
    const nac = add(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(24), 36), em, 0, 0, 0, g, true); nac.rotation.x = Math.PI / 2;
    add(new THREE.CircleGeometry(R * .78, 32), dark, 0, 0, L2 - .55, g);
    const fan = add(new THREE.CircleGeometry(R * .76, 32), new THREE.MeshStandardMaterial({ map: fanTex(), metalness: .8, roughness: .4 }), 0, 0, L2 - .45, g); fans.push(fan);
    const noz = add(new THREE.CylinderGeometry(R * .62, R * .74, .6, 28, 1, true), mk(0x3a4144, { metalness: .9 }), 0, 0, -L2 - .3, g); noz.rotation.x = Math.PI / 2;
    const gm = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: dE ? 0xff6a00 : 0x5ff3ff, emissiveIntensity: 1 }); glows.push({ mat: gm, bad: dE });
    add(new THREE.CircleGeometry(R * .58, 24), gm, 0, 0, -L2 - .15, g).rotation.y = Math.PI;
    const wb = m.wing.y - m.wing.th / 2;
    if (wb > e.y + R + .15) add(new THREE.BoxGeometry(.35, wb - (e.y + R) + .1, e.len * .55), mk(0xb9c0c2), 0, (wb - e.y) / 2 + R / 2, 0, g);
  }
  for (const r of m.rotors || []) for (const sg of sides) {
    const g = new THREE.Group(); g.position.set(sg * r.x, r.y, r.z);
    add(new THREE.CylinderGeometry(r.r, r.r, .03, 36), new THREE.MeshBasicMaterial({ color: 0x9fdde3, transparent: true, opacity: .1, depthWrite: false }), 0, 0, 0, g);
    for (let k = 0; k < 4; k++) { const b = add(new THREE.BoxGeometry(r.r, .035, .2), mk(0x2a3a3c), Math.cos(k * Math.PI / 2) * r.r / 2, 0, -Math.sin(k * Math.PI / 2) * r.r / 2, g); b.rotation.y = k * Math.PI / 2; }
    add(new THREE.CylinderGeometry(.16, .2, .18, 16), mk(0x8a9598), 0, 0, 0, g);
    add(new THREE.CylinderGeometry(.09, .09, r.y - .3, 10), mk(0x2a3a3c), sg * r.x, (r.y + .3) / 2, r.z);
    body.add(g); rotors.push(g);
  }

  // ---- landing gear: fixed oleo body, sliding piston with torque link and wheel (strut travel set by setGear)
  const h = rideHeight(type, s.gear), bad = s.gear < 50, belly = isBelly(s.gear), gs = gearSpec(type), { r: wr, w: ww, dual } = gs, W = wheels(type), legs = [];
  const gmat = mk(bad ? ORANGE : 0xc4cacc, { metalness: .85, roughness: .3, emissive: bad ? 0x7a3a00 : 0x000000 });
  const tireM = new THREE.MeshStandardMaterial({ color: 0x151a1c, roughness: .95, metalness: 0 }), hubM = mk(0x8a9598, { metalness: .9, roughness: .3 }), chrome = mk(0xe2e8ea, { metalness: .95, roughness: .15 }), doorM = mk(0xb9c0c2);
  const tireGeo = new THREE.LatheGeometry(new THREE.SplineCurve([[.55 * wr, -ww / 2], [.92 * wr, -ww / 2], [wr, -ww * .32], [wr, ww * .32], [.92 * wr, ww / 2], [.55 * wr, ww / 2]].map(p => new THREE.Vector2(...p))).getPoints(16), 40);
  for (const w of W) {
    const { x, z, r } = w, f = fusAt(m, z), top = m.sponson && x ? m.sponson.y : Math.abs(x) > f.hw - .05 ? m.wing.y - .05 : 0, g = new THREE.Group(), leg = new THREE.Group(); g.position.set(x, top, z); gearG.add(g); g.add(leg); legs.push({ leg, wheel: null, r });
    const ax = -(belly ? stowedBottom(type, w) : type.gearH) + r - top, len = -ax;                             // axle height below the strut top, static
    if (!belly) {
      add(new THREE.CylinderGeometry(.085 * sc, .095 * sc, len * .56, 16), gmat, 0, -len * .28, 0, g);
      add(new THREE.CylinderGeometry(.058 * sc, .058 * sc, len * .62 + gs.stroke, 14), chrome, 0, -len * .69 + gs.stroke / 2, 0, leg);
      for (const [yy, par, tl] of [[-len * .5, g, 1], [-len * .86, leg, -1]]) { const link = add(new THREE.BoxGeometry(.05 * sc, .26 * sc, .03 * sc), gmat, 0, yy - tl * .06 * sc, -.12 * sc, par); link.rotation.x = tl * .55; }
      if (x !== 0) { const sg = Math.sign(x), door = add(new THREE.BoxGeometry(.03, len * .6, .8 * sc), doorM, sg * .25 * sc, -len * .3, 0, g); door.rotation.z = sg * .12; const brace = add(new THREE.CylinderGeometry(.03 * sc, .03 * sc, len * .62, 8), gmat, -sg * .14 * sc, -len * .26, .0, g); brace.rotation.z = -sg * .42; }
      else { for (const sg of sides) add(new THREE.BoxGeometry(.02, len * .34, .6 * sc), doorM, sg * .2 * sc, -len * .2, .1, g); const lt = add(new THREE.CylinderGeometry(.05 * sc, .05 * sc, .08, 14), new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xffffff, emissiveIntensity: 3 }), 0, -len * .42, .13 * sc, g); lt.rotation.x = Math.PI / 2; lt.layers.set(LAYER.OUTSIDE); }   // taxi light: seen through the open nose shell from the seat it blooms over the panel
    }
    const a = add(new THREE.CylinderGeometry(.05 * sc, .05 * sc, ww * (dual ? 2.1 : 1.15), 10), gmat, 0, ax, 0, leg); a.rotation.z = Math.PI / 2;
    const wheel = new THREE.Group(); wheel.position.set(0, ax, 0); leg.add(wheel); legs[legs.length - 1].wheel = wheel;
    for (const dx of dual ? [-.65 * ww, .65 * ww] : [0]) {
      const t = add(tireGeo, tireM, dx, 0, 0, wheel); t.rotation.z = Math.PI / 2; t.scale.set(r / wr, 1, r / wr);
      const hub = add(new THREE.CylinderGeometry(.5 * r, .5 * r, ww * 1.02, 22), hubM, dx, 0, 0, wheel); hub.rotation.z = Math.PI / 2;
      for (let k = 0; k < 6; k++) { const q = k * Math.PI / 3, b = add(new THREE.CylinderGeometry(.075 * r, .075 * r, ww * 1.05, 8), tireM, dx, Math.cos(q) * r * .32, Math.sin(q) * r * .32, wheel); b.rotation.z = Math.PI / 2; }
    }
  }
  body.add(gearG);
  if (m.sponson) for (const sg of sides) { const q = m.sponson, g = new THREE.SphereGeometry(1, 28, 20); add(g, mk(m.livery.base, { metalness: .3, roughness: .55 }), sg * (q.x - .25), q.y, q.z).scale.set(q.w / 2 * 1.25, q.h / 2, q.len / 2); }
  // tail hook: stowed along the belly, lowered to the surface only when a cable is rigged
  let hook = null;
  if (type.hook) {
    const zh = z0 + 2.6, f = fusAt(m, zh), hl = type.navyHook ? 2.5 : 2; hook = new THREE.Group(); hook.position.set(0, f.yc - f.hh - .03, zh); hook.userData = { hl };
    const arm = add(new THREE.CylinderGeometry(.045, .055, hl, 10), mk(0x23292c), 0, 0, -hl / 2, hook); arm.rotation.x = Math.PI / 2; add(new THREE.BoxGeometry(.16, .09, .2), mk(0xe8d84a), 0, -.01, -hl, hook); body.add(hook);
  }

  // ---- pitot, antennas, formation strips
  add(new THREE.CylinderGeometry(.012 * sc, .012 * sc, 1.1 * sc, 6), mk(0x9aa6a8), 0, fusAt(m, z1 - .2).yc, z1 + .45 * sc).rotation.x = Math.PI / 2;
  for (const dz of [3, 6]) { const z = cp.z - dz * sc * .75, f = fusAt(m, z); if (f.hh) add(new THREE.BoxGeometry(.025, .2, .3), mk(0x6d767b), 0, f.yc + f.hh + .08, z); }
  const fsm = new THREE.MeshStandardMaterial({ color: 0x223322, emissive: 0x9dffb0, emissiveIntensity: .35 });
  if (fighter) for (const sg of sides) { const f = fusAt(m, cp.z + .9); add(new THREE.BoxGeometry(.01, .06, .55), fsm, sg * (f.hw + .001), f.yc, cp.z + .9); }

  body.rotation.y = Math.PI;                       // model nose +z -> world -z
  const group = new THREE.Group(); group.add(body); group.rotation.order = 'YXZ';
  group.traverse(o => { if (o.isMesh) { o.castShadow = !o.material.transparent; o.receiveShadow = !o.material.transparent; } });

  const update = (dt, t, st = {}) => {
    rotors.forEach(r => (r.rotation.y += dt * (st.fast ? 40 : 12)));
    fans.forEach(f => (f.rotation.z += dt * (s.dE >= 70 ? 0 : st.thrust ? 30 : 8)));
    strobes.forEach(x => (x.emissiveIntensity = t % 1.3 < .1 ? 8 : .3));
    glows.forEach(g => (g.mat.emissiveIntensity = g.bad ? 1.5 + Math.random() * 2.5 : st.thrust ? 2.2 : .9));
  };
  // strut extension per wheel (metres from static, from groundPose) and wheel rotation for distance rolled
  const setGear = (ext, rolled = 0) => legs.forEach((l, i) => { l.leg.position.y = belly ? 0 : -ext[i]; l.wheel.rotation.x = (rolled / l.r) % (2 * Math.PI); });
  const setHook = (down, y, pitch) => {
    if (!hook) return; let a = 0; const { hl } = hook.userData, p = pitch * D2R, q = hook.position;
    if (down) for (let d = 2; d <= 52; d += 1) { const t = d * D2R; if (y + (q.y - Math.sin(t) * hl) * Math.cos(p) + (q.z - Math.cos(t) * hl) * Math.sin(p) < .07) break; a = t; }
    hook.rotation.x = -a;
  };
  // the interior is cached per type: take it out before the airframe is disposed
  const release = () => { if (ck) { ck.group.removeFromParent(); ck.pilot.removeFromParent(); } };
  return { group, body, gearG, cockpit: ck, rideH: h, mats, rotors, skins, update, setGear, setHook, release };
}

// Translucent holographic copy: marks where the aircraft will stop.
export function ghostOf(model, color) {
  const ck = model.cockpit; if (ck) model.release();                     // silhouette only: no interior
  const g = model.group.clone(true); if (ck) model.body.add(ck.group, ck.pilot);
  const wm = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .1, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const drop = [];
  g.traverse(o => { if (o.isMesh) { o.material = wm; o.castShadow = false; } else if (o.isLine || o.isPoints) drop.push(o); });   // never copy streamlines
  drop.forEach(o => o.removeFromParent());
  return g;
}
