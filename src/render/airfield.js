// Outdoor military airbase. Runway threshold "27" at s = 0 (world z = 0); the runway runs toward -z and
// aircraft approach from +z. Centreline x = 0; the base sits on the -x side.
//
// Built in two parts:
//   static   terrain (graded base with drainage swales + rolling countryside), surfaces, apron, buildings,
//            vegetation, fencing, lighting masts, navaids, sky, clouds   -> built once
//   runway   pavement, shoulders, markings, lights, taxiway length, far-end cable, localizer
//            -> rebuilt when the runway length changes (fast)
// Layered flat surfaces use polygon offset (not millimetre height gaps), so nothing z-fights at range.
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RUNWAY } from '../core/analyzer.js';
import { AIRCRAFT, defaultsFor } from '../core/aircraft.js';
import { buildModel } from './models.js';
import {
  numberTex, stripeTex, macroTex, grassDetailTex, gravelTex, runwayAsphaltTex, concreteTex, wornTex, tyreTex, aoTex,
  facadeTex, chainLinkTex, cloudTex, signTex2,
} from './textures.js';

const Z = s => -s, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const W = 45, TX = -190, TW = 23, LMAX = 3600, CELL = 70;
export const BASE = { x0: -1050, x1: 420, s0: -980, s1: 4340 };               // fenced, graded area (grid-aligned)
const sm = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const PO = n => ({ polygonOffset: true, polygonOffsetFactor: -n, polygonOffsetUnits: -n * 4 });
const NI = g => (g.index ? g.toNonIndexed() : g);   // mergeGeometries needs a uniform index state

// ---- terrain ----------------------------------------------------------------------------------------
const hash = (i, j) => { const h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h); };
function vnoise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b;
}
const fbm2 = (x, y, o = 4) => { let s = 0, a = .5, t = 0; for (let k = 0; k < o; k++) { s += a * vnoise(x, y); t += a; x *= 2.03; y *= 2.03; a *= .5; } return s / t; };
const outside = (x, s) => Math.hypot(Math.max(BASE.x0 - x, 0, x - BASE.x1), Math.max(BASE.s0 - s, 0, s - BASE.s1));
export function terrainHeight(x, s) {
  const d = outside(x, s); if (d <= 0) return ditch(x);
  const rolling = (fbm2(x / 1300 + 3, s / 1300 + 1, 4) - .42) * 34 * sm(0, 1500, d);
  const hills = sm(3000, 9500, d) * fbm2(x / 3300 + 7, s / 3300 + 2, 4) * 420;
  return rolling + hills + 2 * sm(0, 400, d) * (fbm2(x / 260, s / 260, 2) - .5);
}
// grass drainage swales either side of the runway strip (0.9 m deep, 10 m wide)
const DITCH = [-100, 100];
function ditch(x) { let h = 0; for (const c of DITCH) { const u = Math.abs(x - c) / 5; if (u < 1) h -= .9 * (1 - u * u) ** 1.5; } return h; }

const groundMat = (vertexColors, mown) => {
  const tex = grassDetailTex(), mat = new THREE.MeshStandardMaterial({ map: tex, vertexColors, roughness: .97, metalness: 0 });
  const macro = macroTex();
  mat.onBeforeCompile = sh => {
    sh.uniforms.uMacro = { value: macro }; sh.uniforms.uMown = { value: mown ? 1 : 0 };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; uniform sampler2D uMacro; uniform float uMown;')
      .replace('#include <map_fragment>', `
        vec4 g1 = texture2D(map, vMapUv), g2 = texture2D(map, vMapUv * .231 + vec2(.37, .11));
        float m1 = texture2D(uMacro, vWP.xz / 420.).r, m2 = texture2D(uMacro, vWP.xz / 2600. + .3).r;
        vec4 sampledDiffuseColor = mix(g1, g2, .45 + .3 * (m1 - .5));
        sampledDiffuseColor.rgb *= .78 + .45 * m1 * (.7 + .6 * m2);
        sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, sampledDiffuseColor.rgb * vec3(1.12, 1.04, .82), smoothstep(.55, .8, m2));
        if (uMown > .5) sampledDiffuseColor.rgb *= 1. + .045 * sign(sin(vWP.x * .3927)) * smoothstep(40., 60., abs(vWP.x));
        diffuseColor *= sampledDiffuseColor;`);
  };
  return mat;
};

function buildTerrain(g) {
  // outer countryside: grid aligned to the base rectangle so the seam falls exactly on grid lines
  const N = 330, x0 = BASE.x0 - CELL * 160, s0 = BASE.s0 - CELL * 150, pos = [], col = [], uv = [], idx = [];
  const fields = [[.5, .5, .35], [.56, .54, .37], [.64, .56, .41], [.42, .44, .31], [.68, .6, .46], [.5, .5, .34], [.6, .53, .37]];
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const x = x0 + i * CELL, s = s0 + j * CELL, d = outside(x, s), inside = x > BASE.x0 && x < BASE.x1 && s > BASE.s0 && s < BASE.s1;
    const h = inside ? -3 : terrainHeight(x, s);
    pos.push(x, h, Z(s)); uv.push(x / 9, s / 9);
    const fx = Math.floor((x + 9000) / 430), fz = Math.floor((s + 9000) / 370), fh = hash(fx, fz), c = fields[Math.floor(fh * fields.length)].slice();
    const wood = fbm2(x / 900 + 11, s / 900 + 5, 3) > .6 && d > 500, hill = sm(2500, 7000, d);
    if (wood) { c[0] *= .62; c[1] *= .72; c[2] *= .6; }
    for (let k = 0; k < 3; k++) c[k] = c[k] * (1 - hill * .25) + [.33, .38, .3][k] * hill * .25;
    if (d < 300) for (let k = 0; k < 3; k++) c[k] = c[k] * sm(0, 300, d) + [.5, .5, .37][k] * (1 - sm(0, 300, d));
    col.push(...c);
  }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }   // upward-facing
  const og = new THREE.BufferGeometry(); og.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  og.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); og.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); og.setIndex(idx); og.computeVertexNormals();
  const outer = new THREE.Mesh(og, groundMat(true, false)); outer.receiveShadow = true; g.add(outer);

  // graded base: dense across the swales, mown grass with wear patches
  const xs = []; for (let x = BASE.x0; x <= BASE.x1; x += 20) xs.push(x);
  for (const c of DITCH) for (let k = -7; k <= 7; k++) xs.push(c + k);
  xs.sort((a, b) => a - b); const X = xs.filter((v, i) => i === 0 || v - xs[i - 1] > .2);
  const S = []; for (let s = BASE.s0; s <= BASE.s1; s += 35) S.push(s); if (S[S.length - 1] !== BASE.s1) S.push(BASE.s1);
  const bp = [], bc = [], bu = [], bi = [];
  for (let j = 0; j < S.length; j++) for (let i = 0; i < X.length; i++) {
    const x = X[i], s = S[j], h = ditch(x), wet = sm(-.3, -.8, h), wear = sm(.62, .75, fbm2(x / 140, s / 140, 3));
    bp.push(x, h, Z(s)); bu.push(x / 9, s / 9);
    bc.push(.5 - .1 * wet + .1 * wear, .5 - .03 * wet + .04 * wear, .37 - .06 * wet + .03 * wear);
  }
  for (let j = 0; j < S.length - 1; j++) for (let i = 0; i < X.length - 1; i++) { const a = j * X.length + i, b = a + X.length; bi.push(a, a + 1, b, a + 1, b + 1, b); }
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3));
  bg.setAttribute('color', new THREE.Float32BufferAttribute(bc, 3)); bg.setAttribute('uv', new THREE.Float32BufferAttribute(bu, 2)); bg.setIndex(bi); bg.computeVertexNormals();
  const base = new THREE.Mesh(bg, groundMat(true, true)); base.receiveShadow = true; g.add(base);
}

// ---- helpers ------------------------------------------------------------------------------------------
class Batch {                                   // merge many small meshes per material into one draw call
  constructor() { this.m = new Map(); }
  add(geo, mat, pos, quat, scale) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(new THREE.Matrix4().compose(pos || V(), quat || new THREE.Quaternion(), scale || V(1, 1, 1)));
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!this.m.has(mat)) this.m.set(mat, []); this.m.get(mat).push(g);
  }
  build(group, { cast = true, receive = true } = {}) {
    for (const [mat, gs] of this.m) { const mesh = new THREE.Mesh(mergeGeometries(gs, false), mat); mesh.castShadow = cast; mesh.receiveShadow = receive; group.add(mesh); }
    this.m.clear();
  }
}
const yaw = a => new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a, 0));
const flatQ = (a = 0) => new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, a, 'YXZ'));
// box with UVs in metres (unit = metres per texture tile)
function boxUV(w, h, d, unit = 12) {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / unit, uv.getY(i) * dims[f][1] / unit); }
  return g;
}
function planeUV(w, l, unit) { const g = new THREE.PlaneGeometry(w, l), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / unit, uv.getY(i) * l / unit); return g; }
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .8, metalness: .05, ...o });

export function buildAirfield(g) {
  while (g.children.length) { const o = g.children[0]; g.remove(o); o.traverse(n => { if (n.geometry) n.geometry.dispose(); }); }
  const api = {}, stat = new THREE.Group(), rwyG = new THREE.Group(); g.add(stat, rwyG);
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const put = (o, x, y, s, parent = stat) => { o.position.set(x, y, Z(s)); parent.add(o); return o; };

  // ---- sky, sun, clouds -----------------------------------------------------------------------------
  const sky = new Sky(); sky.scale.setScalar(45000);
  const su = sky.material.uniforms; su.turbidity.value = 5.5; su.rayleigh.value = 1.25; su.mieCoefficient.value = .0035; su.mieDirectionalG.value = .84;
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 34), THREE.MathUtils.degToRad(215));
  su.sunPosition.value.copy(sunDir); g.add(sky); api.sunDir = sunDir;
  const sun = new THREE.DirectionalLight(0xfff0dc, 3.0); sun.castShadow = true; sun.shadow.bias = -.0003; sun.shadow.normalBias = .04;
  g.add(sun, sun.target); api.sun = sun;
  const snap = new THREE.Vector3();
  api.follow = (target, cam) => {                  // shadow box follows what the camera looks at, sized to the view
    const ext = THREE.MathUtils.clamp(cam ? cam.distanceTo(target) * .6 : 60, 45, 650), sc = sun.shadow.camera;
    if (Math.abs(sc.right - ext) > ext * .15) { sc.left = sc.bottom = -ext; sc.right = sc.top = ext; sc.near = 1; sc.far = ext * 6 + 600; sc.updateProjectionMatrix(); }
    const texel = 2 * sc.right / sun.shadow.mapSize.x;
    snap.set(Math.round(target.x / texel) * texel, 0, Math.round(target.z / texel) * texel);
    sun.target.position.copy(snap); sun.position.copy(snap).addScaledVector(sunDir, ext * 3 + 300);
  };
  api.follow(V());
  for (let i = 0; i < 26; i++) {                   // fair-weather cumulus, kilometres away, sharing one base altitude
    const a = rnd() * Math.PI * 2, r = 9000 + rnd() * 11000, w = 1400 + rnd() * 2400;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex(i % 6), fog: false, transparent: true, opacity: .5 + rnd() * .3, depthWrite: false, color: new THREE.Color(1.35, 1.35, 1.38) }));
    sp.scale.set(w, w * .42, 1); sp.position.set(-300 + Math.cos(a) * r, 2300 + w * .14 + rnd() * 250, Z(1500) + Math.sin(a) * r); sp.renderOrder = -1; stat.add(sp);
  }

  // ---- terrain and paved surfaces ---------------------------------------------------------------------
  buildTerrain(stat);
  const macro = macroTex();
  const paveMat = (tex, unit, tint, layer, o = {}) => {
    const m = std(tint, { map: tex, roughness: .9, ...PO(layer), ...o });
    m.onBeforeCompile = sh => {                    // anti-repetition: macro-scale tone variation in world space
      sh.uniforms.uMacro = { value: macro };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vWXZ;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWXZ = (modelMatrix * vec4(transformed, 1.0)).xz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vWXZ; uniform sampler2D uMacro;')
        .replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb *= .86 + .28 * texture2D(uMacro, vWXZ / 300.).r;');
    };
    m.userData.unit = unit; return m;
  };
  const M = {
    asph: paveMat(runwayAsphaltTex(), 15, 0xffffff, 2), shoulder: paveMat(runwayAsphaltTex(), 15, 0xb8b6ae, 1), taxi: paveMat(runwayAsphaltTex(), 15, 0xd6d4cc, 3),
    conc: paveMat(concreteTex(), 30, 0xffffff, 3), apron: paveMat(concreteTex(), 30, 0xe8e6de, 2), road: paveMat(runwayAsphaltTex(), 15, 0xc8c6be, 1),
    gravel: paveMat(gravelTex(), 4, 0xd0ccc0, 1), overrun: paveMat(runwayAsphaltTex(), 15, 0x9e9c94, 1),
    conn: paveMat(runwayAsphaltTex(), 15, 0xd0cec6, 4), lane: paveMat(concreteTex(), 30, 0xdedcd4, 4),
  };
  const surf = (b, mat, w, l, x, s, a = 0) => b.add(planeUV(w, l, mat.userData.unit), mat, V(x, 0, Z(s)), flatQ(a));
  const paint = (c, layer = 6) => new THREE.MeshStandardMaterial({ color: c, roughness: .7, alphaMap: wornTex(), transparent: true, depthWrite: false, ...PO(layer) });
  const WHITE = paint(0xe4e6e0), YEL = paint(0xd6a91e), RED = paint(0xa8302a);
  const mark = (b, mat, w, l, x, s, a = 0) => b.add(planeUV(w, l, 6), mat, V(x, 0, Z(s)), flatQ(a));

  // static paving: apron, forecourts, HAS lanes, connectors, roads, parking
  const P = new Batch(), MK = new Batch();
  const AP = { x0: -621, x1: -255, s0: 260, s1: 900 }, TXE = TX - TW / 2, TXW = TX + TW / 2, RWE = -(W / 2 + 7.5);
  surf(P, M.apron, AP.x1 - AP.x0, AP.s1 - AP.s0, (AP.x0 + AP.x1) / 2, (AP.s0 + AP.s1) / 2);
  for (const s of [380, 780]) surf(P, M.conn, TXE - AP.x1, 30, (AP.x1 + TXE) / 2, s);
  for (const s of [150, 1250]) { surf(P, M.conn, RWE - TXW, TW, (RWE + TXW) / 2, s); surf(P, M.shoulder, RWE - TXW, TW + 12, (RWE + TXW) / 2, s); }
  P.add(planeUV(TW, 200, 15), M.conn, V((RWE + TXW) / 2, 0, Z(760)), flatQ(-.82)); P.add(planeUV(TW + 12, 200, 15), M.shoulder, V((RWE + TXW) / 2, 0, Z(760)), flatQ(-.82));
  const HAS = Array.from({ length: 5 }, (_, i) => 1090 + i * 88);
  for (const s of HAS) surf(P, M.lane, TXE + 340, 24, (TXE - 340) / 2, s);
  // perimeter road, base roads, parking
  const RD = 7, rect = [[BASE.x0 + 25, BASE.s0 + 25], [BASE.x1 - 25, BASE.s0 + 25], [BASE.x1 - 25, BASE.s1 - 25], [BASE.x0 + 25, BASE.s1 - 25]];
  for (let i = 0; i < 4; i++) { const [xa, sa] = rect[i], [xb, sb] = rect[(i + 1) % 4], len = Math.hypot(xb - xa, sb - sa); P.add(planeUV(RD, len, 15), M.road, V((xa + xb) / 2, 0, Z((sa + sb) / 2)), flatQ(Math.atan2(xb - xa, sb - sa))); }
  surf(P, M.road, RD, 1500, -738, 700); surf(P, M.road, 430, RD, -820, 120); surf(P, M.road, 430, RD, -820, 1180); surf(P, M.road, RD, 1100, -1010, 650);
  for (const [x, s, w, l] of [[-860, 300, 80, 60], [-860, 640, 80, 60]]) {
    surf(P, M.road, w, l, x, s); for (let k = 0; k < 14; k++) mark(MK, WHITE, .15, 5, x - w / 2 + 4 + k * 5.4, s - l / 2 + 2.5), mark(MK, WHITE, .15, 5, x - w / 2 + 4 + k * 5.4, s + l / 2 - 2.5);
  }
  for (let i = 0; i < 6; i++) { const s = 330 + i * 100; mark(MK, YEL, .25, 70, -330, s, Math.PI / 2); mark(MK, YEL, .25, 12, -365, s); mark(MK, YEL, 6, .35, -365, s - 6); }
  mark(MK, YEL, .25, AP.s1 - AP.s0, -290, (AP.s0 + AP.s1) / 2);
  for (const s of [150, 1250]) { const hx = -(W / 2 + 60); for (let k = 0; k < 4; k++) mark(MK, YEL, .3, TW - 1, hx - k * .9, s); mark(MK, YEL, .3, RWE - TXW, (RWE + TXW) / 2, s, Math.PI / 2); }
  P.build(stat, { cast: false }); MK.build(stat, { cast: false });
  // culverts where connectors cross the drainage swale: concrete headwalls with pipe mouths
  const CU = new Batch(), cuM = std(0x9a9890, { roughness: .95 }), pipeM = std(0x1c1d1d, { roughness: 1 });
  api.culvert = (s, parent) => { const b = parent ? new Batch() : CU; for (const sg of [-1, 1]) { b.add(boxUV(.5, 1.3, 9, 4), cuM, V(DITCH[0], -.55, Z(s + sg * (TW / 2 + 6.5))), yaw(Math.PI / 2)); b.add(new THREE.CircleGeometry(.55, 12), pipeM, V(DITCH[0], -.45, Z(s + sg * (TW / 2 + 6.75))), yaw(sg > 0 ? 0 : Math.PI)); } if (parent) b.build(parent, { cast: false }); };
  for (const s of [150, 760, 1250]) api.culvert(s); CU.build(stat, { cast: false });
  // gravel transitions along the parallel taxiway and the apron edge
  const GR = new Batch(); surf(GR, M.gravel, 4, AP.s1 - AP.s0, AP.x1 + 2, (AP.s0 + AP.s1) / 2);
  GR.build(stat, { cast: false });

  // ---- shared building materials ------------------------------------------------------------------------
  const F = k => std(0xffffff, { map: facadeTex(k), roughness: k === 'office' ? .55 : .75, metalness: k === 'clad' || k === 'roof' || k === 'door' ? .35 : .02 });
  const B = { office: F('office'), clad: F('clad'), concrete: F('concrete'), door: F('door'), rollup: F('rollup'), roof: F('roof'), shaft: F('shaft'), has: F('has') };
  const steel = std(0x6a7173, { metalness: .6, roughness: .45 }), dark = std(0x2b2f31, { roughness: .7 }), white = std(0xe3e4e0, { roughness: .5 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x1f2c33, roughness: .04, metalness: .25, clearcoat: 1, envMapIntensity: 1.6 });
  const red = std(0x9b2a22, { roughness: .55 }), tankM = std(0xd8d8d2, { roughness: .45, metalness: .3 }), green = std(0x4b5a3c, { roughness: .9 });
  const aoM = new THREE.MeshBasicMaterial({ map: aoTex(), color: 0, transparent: true, opacity: .55, depthWrite: false, ...PO(5) });
  const BB = new Batch(), AO = new Batch();
  const ao = (x, s, w, d, a = 0, k = 1.35) => AO.add(new THREE.PlaneGeometry(w * k + 4, d * k + 4), aoM, V(x, 0, Z(s)), flatQ(a));
  const bx = (w, h, d, mat, x, y, s, a = 0, unit = 12) => BB.add(boxUV(w, h, d, unit), mat, V(x, y + h / 2, Z(s)), yaw(a));
  const cyl = (r, h, mat, x, y, s, seg = 16) => BB.add(new THREE.CylinderGeometry(r, r, h, seg), mat, V(x, y + h / 2, Z(s)));
  // flat-roofed building with parapet, rooftop plant and entrance canopy
  const building = (x, s, w, d, h, a = 0, wall = B.office) => {
    bx(w, h, d, wall, x, -.4, s, a); bx(w + .4, .5, d + .4, B.concrete, x, h - .4, s, a, 6);
    bx(w - .8, .25, d - .8, std(0x5b5e5c, { roughness: .95 }), x, h - .1, s, a, 8);
    for (let k = 0; k < 3; k++) bx(2.4, 1.6, 1.6, steel, x + (k - 1) * w * .25, h, s + d * .15, a, 4);
    ao(x, s, w, d, a);
  };

  // maintenance hangars: profiled cladding, gable roof, six-leaf door with header, office annex, downpipes
  const hangar = (x, s, num) => {
    const d = 70, w = 92, h = 17, ridge = 6;                                // d along x, w along s, door on +x
    bx(d, h, w, B.clad, x, -.3, s, 0, 12);
    const gs = new THREE.Shape(); gs.moveTo(-d / 2, 0); gs.lineTo(0, ridge); gs.lineTo(d / 2, 0); gs.lineTo(-d / 2, 0);
    for (const sg of [-1, 1]) { const gg = new THREE.ShapeGeometry(gs); gg.rotateY(Math.PI / 2 * 0); BB.add(gg, B.clad, V(x, h - .3, Z(s) + sg * w / 2), yaw(sg > 0 ? 0 : Math.PI)); }
    const slope = Math.hypot(d / 2, ridge), ang = Math.atan2(ridge, d / 2);
    for (const sg of [-1, 1]) { const rg = boxUV(slope + 1, .35, w + 1.5, 12); rg.rotateZ(-sg * ang); BB.add(rg, B.roof, V(x + sg * d / 4, h - .3 + ridge / 2, Z(s))); }
    for (let k = 0; k < 6; k++) bx(.5, 1, 4, steel, x, h + ridge - .6, s - w / 2 + 10 + k * 14);         // ridge vents
    for (let k = 0; k < 6; k++) bx(.5, h - 3, w / 6 - .4, B.door, x + d / 2 + .4, -.3, s - w / 2 + (k + .5) * w / 6, 0, 6);
    bx(1.4, 2.2, w + 4, steel, x + d / 2 + .9, h - 2.6, s); bx(.3, .2, w + 6, steel, x + d / 2 + 1.5, -.1, s);
    bx(14, 7, w * .7, B.office, x - d / 2 - 7, -.3, s, 0, 12); bx(14.4, .5, w * .7 + .4, B.concrete, x - d / 2 - 7, 6.5, s, 0, 6);
    for (let k = 0; k <= 8; k++) for (const sg of [-1, 1]) cyl(.12, h, std(0x8c9091, { metalness: .5 }), x - d / 2 + k * d / 8, -.3, s + sg * (w / 2 + .2), 8);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.5), new THREE.MeshStandardMaterial({ map: signTex2(`HANGAR ${num}`, 'white'), roughness: .6 }));
    sign.rotation.y = Math.PI / 2; put(sign, x + d / 2 + 1.7, h + 1.2, s);
    ao(x, s, d + 14, w);
  };
  hangar(-655, 420, 3); hangar(-655, 740, 4);

  // hardened aircraft shelters: arched shell, thick headwall, segmented blast doors, rear exhaust
  {
    const sh = new THREE.Shape(), wH = 24, hH = 9.5; sh.moveTo(-wH / 2 - 1.5, 0);
    for (let i = 0; i <= 28; i++) { const a = Math.PI - i / 28 * Math.PI; sh.lineTo(Math.cos(a) * (wH / 2 + 1.5), Math.sin(a) ** .75 * (hH + 1.2)); }
    sh.lineTo(wH / 2 + 1.5, 0);
    const shell = new THREE.ExtrudeGeometry(sh, { depth: 36, bevelEnabled: false, curveSegments: 6 }); const su2 = shell.attributes.uv; for (let i = 0; i < su2.count; i++) su2.setXY(i, su2.getX(i) / 12, su2.getY(i) / 12);
    for (const s of HAS) {
      const x = -360;
      BB.add(shell, B.has, V(x - 18, 0, Z(s)), yaw(Math.PI / 2));
      bx(2.2, hH + 2.5, wH + 6, B.concrete, x + 18.6, -.3, s, 0, 6);
      for (const sg of [-1, 1]) bx(1.1, hH - .8, wH / 2 - .2, B.door, x + 19.9, -.3, s + sg * (wH / 4), 0, 6);
      bx(4, 3, 6, B.concrete, x - 19, -.3, s, 0, 6);
      ao(x, s, 40, 30);
    }
  }
  // control tower: base building, tapered shaft with stair windows, equipment floor, leaning cab glass with mullions
  const TWX = -470, TWS = 1000, shaftH = 31;
  building(TWX - 18, TWS, 22, 34, 9, 0);
  { const shaft = new THREE.CylinderGeometry(3.4, 4, shaftH, 4, 1); shaft.rotateY(Math.PI / 4); const u = shaft.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 4, u.getY(i) * shaftH / 12);
    BB.add(shaft, B.shaft, V(TWX, shaftH / 2, Z(TWS))); }
  cyl(5.2, 3, B.concrete, TWX, shaftH, TWS, 8); cyl(6.4, .5, B.concrete, TWX, shaftH + 3, TWS, 8);
  { const cab = new THREE.CylinderGeometry(6.4, 5.6, 4.4, 8, 1, true); BB.add(cab, glass, V(TWX, shaftH + 5.7, Z(TWS)), yaw(Math.PI / 8)); }
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; BB.add(new THREE.BoxGeometry(.18, 4.5, .18), dark, V(TWX + Math.cos(a) * 6, shaftH + 5.7, Z(TWS) + Math.sin(a) * 6), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(a) * -.13, 0, Math.cos(a) * .13))); }
  cyl(7, .6, B.concrete, TWX, shaftH + 7.9, TWS, 8);
  for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; BB.add(new THREE.CylinderGeometry(.04, .04, 1.1, 4), steel, V(TWX + Math.cos(a) * 7.1, shaftH + 4.0, Z(TWS) + Math.sin(a) * 7.1)); }
  BB.add(new THREE.TorusGeometry(7.1, .04, 4, 48), steel, V(TWX, shaftH + 4.5, Z(TWS)), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)));
  cyl(.1, 7, steel, TWX + 2, shaftH + 8.5, TWS, 6); cyl(.07, 4, steel, TWX - 2, shaftH + 8.5, TWS + 1, 6);
  api.tower = V(TWX + 5, shaftH + 6, Z(TWS));
  // fire station: apparatus bays with roll-up doors, hose tower, trucks
  building(-305, 120, 24, 46, 8.5, 0, B.concrete);
  for (let k = 0; k < 4; k++) bx(.3, 5.2, 8.5, B.rollup, -292.8, -.3, 120 - 16.5 + k * 11, 0, 6);
  bx(5, 16, 5, B.concrete, -318, -.3, 150, 0, 6);
  for (let k = 0; k < 2; k++) { BB.add(new RoundedBoxGeometry(3, 3.2, 9.5, 2, .2), red, V(-280, 1.95, Z(110 + k * 13))); bx(2.8, .7, 8.8, dark, -280, 0, 110 + k * 13); }
  // squadron, maintenance and admin buildings, warehouses
  const blocks = [[-800, 250, 30, 60, 10], [-800, 420, 24, 46, 7], [-800, 560, 30, 70, 10], [-930, 330, 40, 26, 7], [-930, 520, 40, 26, 7], [-930, 760, 46, 30, 10], [-800, 850, 24, 50, 8]];
  for (const [x, s, w, d, h] of blocks) building(x, s, w, d, h);
  for (const s of [1000, 1130]) { bx(36, 11, 60, B.clad, -620, -.3, s, 0, 12); bx(36.6, .5, 60.6, B.roof, -620, 10.5, s, 0, 12); bx(.3, 5, 8, B.rollup, -601.8, -.3, s - 10, 0, 6); ao(-620, s, 36, 60); }
  // fuel farm: bermed tanks with ladders, pipe rack, pump house
  for (let k = 0; k < 4; k++) { const x = -770 + (k % 2) * 28, s = 1250 + (k >> 1) * 28; cyl(10, 12, tankM, x, 0, s, 32); cyl(10.2, .4, std(0x9b9e9c), x, 12, s, 32); bx(.8, 12, .2, steel, x + 10, 0, s); ao(x, s, 20, 20, 0, 1.2); }
  for (const [w, d, x, s] of [[72, 2, -756, 1219], [72, 2, -756, 1309], [2, 92, -794, 1264], [2, 92, -718, 1264]]) bx(w, 1.6, d, B.concrete, x, -.2, s, 0, 6);
  bx(40, .4, .6, steel, -720, 3, 1200); for (let k = 0; k < 5; k++) bx(.3, 3, .3, steel, -738 + k * 9, 0, 1200);
  building(-700, 1200, 10, 8, 4, 0, B.concrete);
  // water tower and lattice comms mast (scale cues)
  cyl(7, 8, tankM, -905, 32, 1050, 24); BB.add(new THREE.SphereGeometry(7, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2), tankM, V(-905, 40, Z(1050)));
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; BB.add(new THREE.CylinderGeometry(.35, .45, 32, 8), steel, V(-905 + Math.cos(a) * 5, 16, Z(1050) + Math.sin(a) * 5)); }
  const lattice = (x, s, h, base) => {
    for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2, top = V(x + Math.cos(a) * .6, h, Z(s) + Math.sin(a) * .6), bot = V(x + Math.cos(a) * base, 0, Z(s) + Math.sin(a) * base);
      const len = top.distanceTo(bot), m = new THREE.Mesh(); m.position.copy(top).add(bot).multiplyScalar(.5); m.lookAt(top);
      const geo = new THREE.CylinderGeometry(.12, .16, len, 5); geo.rotateX(Math.PI / 2); BB.add(geo, white, m.position, m.quaternion); }
    for (let y = 4; y < h; y += 4) { const r = .6 + (base - .6) * (1 - y / h); BB.add(new THREE.TorusGeometry(r, .05, 3, 3), white, V(x, y, Z(s)), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0))); }
  };
  lattice(-960, 1360, 62, 5); lattice(-560, 1420, 20, 2.4);
  const radarHead = new THREE.Group(); radarHead.position.set(-560, 21, Z(1420)); stat.add(radarHead);
  { const dish = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, .3, 24, 1, true, -.6, 1.2), std(0xe8e8e2, { side: THREE.DoubleSide })); dish.rotation.set(0, 0, Math.PI / 2); dish.position.x = .3; radarHead.add(dish);
    radarHead.add(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(1, 1.4, 1), steel))); }
  api.radar = radarHead;
  // apron floodlight masts and ground equipment
  const lampM = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xfff2d6, emissiveIntensity: .25 });
  for (let k = 0; k < 6; k++) { const s = 300 + k * 120; cyl(.25, 26, steel, -600, 0, s, 8); bx(2.6, .5, 1, dark, -599, 26, s); bx(2.4, .15, .8, lampM, -598.6, 25.8, s); }
  for (let k = 0; k < 5; k++) { const s = 340 + k * 120; BB.add(new RoundedBoxGeometry(2.6, 1.2, 4, 2, .15), std(0x9b9a52, { roughness: .6 }), V(-280, .75, Z(s))); }
  for (let k = 0; k < 2; k++) { const s = 560 + k * 200; bx(2.5, 2.8, 3, std(0xc9c8c0), -470, 0, s); BB.add(new THREE.CylinderGeometry(1.3, 1.3, 7, 16), std(0xd8d8cf, { metalness: .4 }), V(-470, 2.2, Z(s - 5.5)), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0))); }
  // glide-slope antenna and shelter, right side abeam the touchdown zone
  cyl(.3, 15, steel, 125, 0, 310, 8); for (const y of [5, 9, 13]) bx(1.6, .3, .6, white, 125, y, 310); bx(3, 2.6, 2.4, white, 132, 0, 310); ao(132, 310, 3, 2.4);
  // gate and guard house on the outer road
  building(-1075, 650, 6, 5, 3.2, 0, B.office); bx(.25, 1, 14, std(0xd0d0c8), -1052, 0, 650);
  // cars in the lots
  { const body = mergeGeometries([new RoundedBoxGeometry(1.8, .8, 4.4, 2, .25).translate(0, .55, 0), new RoundedBoxGeometry(1.6, .6, 2.4, 2, .25).translate(0, 1.15, -.2)].map(NI));
    const cars = []; for (const [x0, s0] of [[-860, 300], [-860, 640]]) for (let k = 0; k < 14; k++) for (const sg of [-1, 1]) if (rnd() < .7) cars.push([x0 - 36 + k * 5.4, s0 + sg * 27]);
    const im = new THREE.InstancedMesh(body, std(0xffffff, { roughness: .35, metalness: .4 }), cars.length), o = new THREE.Object3D(), c = new THREE.Color();
    const pal = [0x2b2f33, 0x8c9196, 0xe4e4e0, 0x5b1e1e, 0x1f2f4a, 0x6b6e60, 0xb7b9b6];
    cars.forEach(([x, s], i) => { o.position.set(x, 0, Z(s)); o.rotation.y = 0; o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(pal[Math.floor(rnd() * pal.length)])); });
    im.castShadow = true; im.receiveShadow = true; stat.add(im); }
  BB.build(stat); AO.build(stat, { cast: false, receive: false });

  // ---- parked jets on the ramp (merged per material: ~15 draw calls each instead of ~150) -------------
  // flight line facing the taxiway, plus jets pulled out in front of the maintenance hangars
  [['f16', -365, 330], ['f15', -365, 430], ['f16', -365, 530], ['f18', -365, 630], ['f22', -365, 730], ['f15', -365, 830],
   ['f35', -588, 400], ['f18', -588, 760], ['f16', -532, 640]].forEach(([id, x, s]) => {
    const t = AIRCRAFT[id], m = buildModel(t, defaultsFor(t), { parked: true });
    m.group.position.set(x, m.rideH, Z(s)); m.group.rotation.y = -Math.PI / 2; m.group.updateMatrixWorld(true);
    stat.add(mergeModel(m.group));
    AO.add(new THREE.PlaneGeometry(t.length * .9, t.span * .75), aoM, V(x, 0, Z(s)), flatQ(Math.PI / 2));
  });
  AO.build(stat, { cast: false, receive: false });

  // ---- fencing: posts, chain-link with outriggers and barbed wire ---------------------------------------
  {
    const frect = [[BASE.x0 + 8, BASE.s0 + 8], [BASE.x1 - 8, BASE.s0 + 8], [BASE.x1 - 8, BASE.s1 - 8], [BASE.x0 + 8, BASE.s1 - 8]];
    const posts = [], mesh = new Batch(), chain = new THREE.MeshStandardMaterial({ map: chainLinkTex(), alphaTest: .5, side: THREE.DoubleSide, color: 0xb8bdbd, metalness: .6, roughness: .5 });
    const wire = [];
    for (let i = 0; i < 4; i++) {
      const [xa, sa] = frect[i], [xb, sb] = frect[(i + 1) % 4], len = Math.hypot(xb - xa, sb - sa), a = Math.atan2(xb - xa, sb - sa);
      const pg = new THREE.PlaneGeometry(len, 2.4), uv = pg.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * len / .06, uv.getY(k) * 2.4 / .06);
      mesh.add(pg, chain, V((xa + xb) / 2, 1.2, Z((sa + sb) / 2)), yaw(a + Math.PI / 2));
      for (let d = 0; d <= len; d += 3) posts.push([xa + (xb - xa) * d / len, sa + (sb - sa) * d / len]);
      for (const h of [2.6, 2.8, 3.0]) wire.push(V(xa, h, Z(sa)), V(xb, h, Z(sb)));
    }
    mesh.build(stat, { cast: false });
    const pi = new THREE.InstancedMesh(new THREE.CylinderGeometry(.04, .04, 3.1, 5), steel, posts.length), o = new THREE.Object3D();
    posts.forEach(([x, s], i) => { o.position.set(x, 1.55, Z(s)); o.updateMatrix(); pi.setMatrixAt(i, o.matrix); }); stat.add(pi);
    stat.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wire), new THREE.LineBasicMaterial({ color: 0x55595a })));
  }

  // ---- vegetation: hedgerows on field edges, woods, base landscaping, shrubs along the fence -----------
  {
    // broadleaf crown: five welded, jittered lobes with darker, bluer undersides (self-shadowing in the vertex colour)
    const LOBES = [[0, 0, 0, 1, .82], [.58, .32, .12, .72, .66], [-.5, .4, .3, .7, .62], [.1, .7, -.42, .62, .58], [-.2, -.18, -.5, .66, .5]];
    const crown = mergeGeometries(LOBES.map(([ox, oy, oz, r, ry], k) => { const ic = new THREE.IcosahedronGeometry(1, 1); ic.deleteAttribute('normal'); ic.deleteAttribute('uv');
      const ge = mergeVertices(ic), p = ge.attributes.position;
      for (let i = 0; i < p.count; i++) { const j = 1 + .34 * (hash(p.getX(i) * 7 + k, p.getY(i) * 7 + p.getZ(i) * 3) - .5); p.setXYZ(i, p.getX(i) * j, p.getY(i) * j, p.getZ(i) * j); }
      ge.scale(r, ry, r); ge.translate(ox, oy, oz); ge.computeVertexNormals();
      const col = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const v = .55 + .45 * sm(-.6, 1.1, p.getY(i)); col.set([v * .96, v, v * 1.02], i * 3); }
      ge.setAttribute('color', new THREE.BufferAttribute(col, 3)); return ge; }));
    const cone = mergeGeometries([0, 1, 2].map(k => new THREE.ConeGeometry(1 - k * .22, 1.4, 8).translate(0, k * .7, 0).toNonIndexed()));
    const trunk = new THREE.CylinderGeometry(.08, .13, 1, 5);
    const decid = [], conif = [], shrub = [];
    const okHere = (x, s) => outside(x, s) > 30 || (x < -720 && s > 120 && s < 960 && rnd() < .15);
    for (let fx = 0; fx <= 44; fx++) for (let fz = 0; fz <= 48; fz++) {             // hedgerows along field boundaries
      if (hash(fx + 31, fz) < .45) continue;
      const x0 = fx * 430 - 9000, s0 = fz * 370 - 9000;
      for (let d = 0; d < 430; d += 9 + rnd() * 9) { const x = x0 + d, s = s0 + (rnd() - .5) * 5; if (outside(x, s) > 40 && outside(x, s) < 9000) (rnd() < .2 ? conif : decid).push([x, s, .6 + rnd() * .7]); }
    }
    for (let i = 0; i < 9000 && decid.length + conif.length < 9500; i++) {             // woods where the noise says so
      const x = -300 + (rnd() - .5) * 16000, s = 1500 + (rnd() - .5) * 16000, d = outside(x, s);
      if (d < 500 || fbm2(x / 900 + 11, s / 900 + 5, 3) < .6) continue; (rnd() < .45 ? conif : decid).push([x, s, .7 + rnd() * .8]);
    }
    for (let i = 0; i < 160; i++) { const x = -980 + rnd() * 330, s = 60 + rnd() * 920; if (okHere(x, s) && Math.abs(x + 860) > 50) decid.push([x, s, .5 + rnd() * .5]); }
    for (let i = 0; i < 1400; i++) { const side = rnd() * 4 | 0, t = rnd(); const [x, s] = side === 0 ? [BASE.x0 - 6 - rnd() * 8, BASE.s0 + t * (BASE.s1 - BASE.s0)] : side === 1 ? [BASE.x1 + 6 + rnd() * 8, BASE.s0 + t * (BASE.s1 - BASE.s0)] : side === 2 ? [BASE.x0 + t * (BASE.x1 - BASE.x0), BASE.s0 - 6 - rnd() * 8] : [BASE.x0 + t * (BASE.x1 - BASE.x0), BASE.s1 + 6 + rnd() * 8]; shrub.push([x, s, .5 + rnd() * .8]); }
    const inst = (geo, mat, list, f, cast = true) => { const im = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(), c = new THREE.Color();
      list.forEach((t, i) => { f(o, t); o.updateMatrix(); im.setMatrixAt(i, o.matrix); const v = .82 + hash(t[0], t[1]) * .36; im.setColorAt(i, c.setRGB(v, v * (.96 + hash(t[1], t[0]) * .08), v * .92)); });
      im.castShadow = cast; im.receiveShadow = true; stat.add(im); return im; };
    const leaf = std(0x56693a, { roughness: 1, vertexColors: true }), needle = std(0x33472c, { roughness: 1, flatShading: true }), bark = std(0x4a3d2e, { roughness: 1 }), bush = std(0x5c6c40, { roughness: 1, vertexColors: true });
    const H = (x, s) => terrainHeight(x, s);
    inst(crown, leaf, decid, (o, [x, s, k]) => { o.position.set(x, H(x, s) + 5.2 * k * 1.4, Z(s)); o.scale.set(4.2 * k, 4.4 * k, 4.2 * k); o.rotation.set(0, x * .37, 0); });
    inst(cone, needle, conif, (o, [x, s, k]) => { o.position.set(x, H(x, s) + 2.6 * k, Z(s)); o.scale.set(3.1 * k, 6.2 * k, 3.1 * k); o.rotation.set(0, s, 0); });
    inst(trunk, bark, [...decid, ...conif], (o, [x, s, k]) => { o.position.set(x, H(x, s) + 1.6 * k, Z(s)); o.scale.set(k * 1.4, 3.4 * k, k * 1.4); o.rotation.set(0, 0, 0); }, false);
    inst(crown, bush, shrub, (o, [x, s, k]) => { o.position.set(x, H(x, s) + .35 * k, Z(s)); o.scale.set(1.3 * k, .8 * k, 1.2 * k); o.rotation.set(0, x, 0); }, false);
  }

  // ---- countryside: farmsteads, a village, a highway with power lines ------------------------------------
  {
    const FB = new Batch(), barn = std(0x7d3a2c, { roughness: .9 }), roofD = std(0x4f4b47, { roughness: .8 }), houseW = std(0xd9d2c3, { roughness: .9 }), silo = std(0xb9bcbc, { metalness: .4, roughness: .5 });
    const gable = (x, s, w, d, h, wall, roof, a) => {
      const y = terrainHeight(x, s); FB.add(new THREE.BoxGeometry(w, h, d), wall, V(x, y + h / 2 - .3, Z(s)), yaw(a));
      const r = new THREE.CylinderGeometry(w * .62, w * .62, d + .6, 3, 1); r.rotateX(Math.PI / 2); r.rotateZ(Math.PI / 2); r.scale(1, .55, 1);
      FB.add(r, roof, V(x, y + h - .3 + w * .17, Z(s)), yaw(a));
    };
    for (let i = 0; i < 26; i++) {
      const a = rnd() * Math.PI * 2, r = 1700 + rnd() * 5000, x = -300 + Math.cos(a) * r, s = 1700 + Math.sin(a) * r * 1.2;
      if (outside(x, s) < 400 || (Math.abs(x) < 250 && s < 0)) continue;
      const ya = rnd() * Math.PI;
      gable(x, s, 14, 26, 7, barn, roofD, ya); gable(x + Math.cos(ya) * 30, s + 22, 9, 12, 6, houseW, roofD, ya);
      FB.add(new THREE.CylinderGeometry(3, 3, 16, 14), silo, V(x - 18, terrainHeight(x - 18, s) + 8, Z(s - 6)));
    }
    for (let i = 0; i < 46; i++) {                                         // village
      const x = 2700 + (rnd() - .5) * 700, s = 2500 + (rnd() - .5) * 900;
      gable(x, s, 8 + rnd() * 4, 10 + rnd() * 6, 5 + rnd() * 3, rnd() < .5 ? houseW : std(0xc9b59a, { roughness: .9 }), rnd() < .5 ? roofD : std(0x8a3f2d, { roughness: .8 }), (rnd() < .5 ? 0 : Math.PI / 2) + (rnd() - .5) * .2);
    }
    gable(2700, 2500, 10, 28, 9, houseW, roofD, 0); FB.add(new THREE.ConeGeometry(2.6, 14, 4), roofD, V(2700, terrainHeight(2700, 2500) + 16, Z(2512)));
    FB.build(stat);
    // highway following the terrain, parallel to the runway outside the fence, and a feeder road to the gate
    const ribbon = (pts, w, mat) => {
      const p = [], idx = [];
      pts.forEach(([x, s], i) => { const n = pts[Math.min(i + 1, pts.length - 1)], q = pts[Math.max(i - 1, 0)], dx = n[0] - q[0], ds = n[1] - q[1], l = Math.hypot(dx, ds) || 1, nx = ds / l, ns = -dx / l;
        for (const sg of [-1, 1]) { const xx = x + nx * w / 2 * sg, ss = s + ns * w / 2 * sg; p.push(xx, terrainHeight(xx, ss) + .25, Z(ss)); } if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); } });
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setIndex(idx); geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; stat.add(m);
    };
    const hw = []; for (let s = -6000; s <= 9000; s += 40) hw.push([1150 + 260 * Math.sin(s / 1800), s]); ribbon(hw, 12, std(0x55585a, { roughness: .95, side: THREE.DoubleSide, ...PO(1) }));
    const fr = []; for (let x = -1052; x >= -4000; x -= 40) fr.push([x, 650 + 120 * Math.sin((x + 1052) / 700)]); ribbon(fr, 7, std(0x5d6062, { roughness: .95, side: THREE.DoubleSide, ...PO(1) }));
    // transmission line along the highway
    const pyl = [], cables = [];
    for (let s = -5600; s <= 8600; s += 320) { const x = 1150 + 260 * Math.sin(s / 1800) + 45; pyl.push([x, s, terrainHeight(x, s)]); }
    const pg = mergeGeometries([new THREE.CylinderGeometry(.5, 2.6, 30, 4).translate(0, 15, 0), new THREE.BoxGeometry(14, .5, .5).translate(0, 26, 0), new THREE.BoxGeometry(10, .5, .5).translate(0, 20, 0)].map(NI));
    const pm = new THREE.InstancedMesh(pg, white, pyl.length), o = new THREE.Object3D();
    pyl.forEach(([x, s, h], i) => { o.position.set(x, h, Z(s)); o.updateMatrix(); pm.setMatrixAt(i, o.matrix); }); pm.castShadow = true; stat.add(pm);
    for (let i = 0; i < pyl.length - 1; i++) for (const dx of [-6.5, 6.5, -4.5, 4.5]) {
      const [xa, sa, ha] = pyl[i], [xb, sb, hb] = pyl[i + 1], y0 = Math.abs(dx) > 5 ? 26 : 20;
      for (let k = 0; k < 8; k++) { const u0 = k / 8, u1 = (k + 1) / 8, sag = u => -9 * 4 * u * (1 - u);
        cables.push(V(xa + (xb - xa) * u0 + dx, ha + (hb - ha) * u0 + y0 + sag(u0), Z(sa + (sb - sa) * u0)), V(xa + (xb - xa) * u1 + dx, ha + (hb - ha) * u1 + y0 + sag(u1), Z(sa + (sb - sa) * u1))); }
    }
    stat.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(cables), new THREE.LineBasicMaterial({ color: 0x3c4142, transparent: true, opacity: .7 })));
  }

  // ---- static lights and navaids around the threshold ------------------------------------------------------
  const lamp = (c, k = 2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: false });
  const fixtureGeo = mergeGeometries([new THREE.CylinderGeometry(.06, .08, .3, 6).translate(0, .15, 0).toNonIndexed(), new THREE.CylinderGeometry(.11, .11, .06, 8).translate(0, .3, 0).toNonIndexed()]);
  const domeGeo = new THREE.SphereGeometry(.1, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2);
  const placeInst = (geo, mat, list, parent = stat, scale) => { const im = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D();
    list.forEach((p, i) => { o.position.copy(p); if (scale) o.scale.copy(scale(p, i)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); parent.add(im); return im; };
  const fixtures = (list, color, parent, k = 2) => { placeInst(fixtureGeo, dark, list.map(p => V(p.x, 0, p.z)), parent); placeInst(domeGeo, lamp(color, k), list.map(p => V(p.x, .33, p.z)), parent); };
  // ALSF-1 approach lights on frames, 300 m crossbar, sequenced flashers
  const app = [], legs = [];
  for (let d = 30; d <= 900; d += 30) { const y = .6 + d * .0035; for (let k = -2; k <= 2; k++) app.push(V(k * 1.05, y, Z(-d))); legs.push([d, y]); if (d === 300) for (let k = -15; k <= 15; k += 1.5) if (Math.abs(k) > 3) app.push(V(k, y, Z(-d))); }
  placeInst(domeGeo, lamp(0xfff0d4, 2.4), app);
  { const LB = new Batch(); for (const [d, y] of legs) { LB.add(new THREE.BoxGeometry(5, .12, .12), steel, V(0, y - .12, Z(-d))); LB.add(new THREE.CylinderGeometry(.07, .07, y, 5), steel, V(0, y / 2, Z(-d))); if (d === 300) LB.add(new THREE.BoxGeometry(32, .12, .12), steel, V(0, y - .12, Z(-d))); } LB.build(stat, { cast: false }); }
  const nFl = 21, fl = new THREE.InstancedMesh(new THREE.SphereGeometry(.28, 8, 6), new THREE.MeshBasicMaterial({ toneMapped: false }), nFl), col = new THREE.Color(), o3 = new THREE.Object3D();
  for (let i = 0; i < nFl; i++) { o3.position.set(0, 1.9 + (330 + i * 30) * .0035, Z(-(330 + i * 30))); o3.updateMatrix(); fl.setMatrixAt(i, o3.matrix); fl.setColorAt(i, col.setRGB(.2, .2, .2)); }
  stat.add(fl);
  // PAPI: four units left of the runway abeam the aiming point
  const papiM = [];
  for (let i = 0; i < 4; i++) {
    const x = -(W / 2 + 15 + i * 9), unit = new THREE.Group(); unit.position.set(x, 0, Z(RUNWAY.aim)); stat.add(unit);
    const box = new THREE.Mesh(new RoundedBoxGeometry(1.4, .7, 1, 2, .08), std(0x2c3033)); box.position.y = .75; box.castShadow = true; unit.add(box);
    for (const lx of [-.6, .6]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .45, 6), steel); leg.position.set(lx, .22, 0); unit.add(leg); }
    const m = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    for (const lx of [-.32, .32]) { const f = new THREE.Mesh(new THREE.CircleGeometry(.2, 16), m); f.position.set(lx, .78, .51); unit.add(f); }
    papiM.push({ m, x, ang: [3.5, 3.17, 2.83, 2.5][i] });
  }
  // windsock with a lit frame
  const sock = new THREE.Group(); sock.position.set(W / 2 + 60, 0, Z(250)); stat.add(sock);
  sock.add(Object.assign(new THREE.Mesh(new THREE.CylinderGeometry(.08, .12, 6.5, 8), steel), {}).translateY(3.25));
  const sockPivot = new THREE.Group(); sockPivot.position.y = 6.3; sock.add(sockPivot);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.45, .03, 6, 20), steel); ring.rotation.y = Math.PI / 2; sockPivot.add(ring);
  const sockMesh = new THREE.Mesh(new THREE.CylinderGeometry(.45, .18, 3.6, 16, 5, true), std(0xffffff, { map: stripeTex('#e8551c', '#efefea'), side: THREE.DoubleSide }));
  sockMesh.rotation.z = Math.PI / 2; sockMesh.position.x = 1.8; sockPivot.add(sockMesh); api.sock = sockPivot;
  // obstruction lights
  const obst = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff2a1a).multiplyScalar(3), toneMapped: false });
  for (const p of [V(TWX + 2, shaftH + 12.1, Z(TWS)), V(-905, 47.5, Z(1050)), V(-960, 62.4, Z(1360))]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.3, 8, 6), obst); b.position.copy(p); stat.add(b); }

  // ---- runway (rebuilt when the length changes) ---------------------------------------------------------
  api.setRunway = site => {
    while (rwyG.children.length) { const o = rwyG.children[0]; rwyG.remove(o); o.traverse(n => { if (n.geometry) n.geometry.dispose(); }); }
    const L = site.L, R = new Batch(), MKR = new Batch(), put2 = (o, x, y, s) => put(o, x, y, s, rwyG);
    // pavements: asphalt keel, concrete ends, shoulders, blast pads, paved overruns, gravel edge strips
    surf(R, M.asph, W, L - 600, 0, L / 2);
    for (const s0 of [150, L - 150]) surf(R, M.conc, W, 300, 0, s0);
    for (const sg of [-1, 1]) { surf(R, M.shoulder, 7.5, L + 120, sg * (W / 2 + 3.75), L / 2); surf(R, M.gravel, 3, L + 120, sg * (W / 2 + 9), L / 2); }
    for (const [s0, d] of [[-RUNWAY.overrun / 2, 1], [L + RUNWAY.overrun / 2, -1]]) { surf(R, M.overrun, W + 15, RUNWAY.overrun, 0, s0); void d; }
    surf(R, M.taxi, TW, L + 140, TX, L / 2); for (const sg of [-1, 1]) { surf(R, M.shoulder, 7.5, L + 140, TX + sg * (TW / 2 + 3.75), L / 2); surf(R, M.gravel, 4, L + 140, TX + sg * (TW / 2 + 9.5), L / 2); }
    api.culvert(L - 150, rwyG); surf(R, M.conn, RWE - TXW, TW, (RWE + TXW) / 2, L - 150); surf(R, M.shoulder, RWE - TXW, TW + 12, (RWE + TXW) / 2, L - 150);
    R.build(rwyG, { cast: false });
    // markings: worn paint
    const mk2 = (mat, w, l, x, s, a) => mark(MKR, mat, w, l, x, s, a);
    for (const [dir, s0] of [[1, 0], [-1, L]]) {
      const S = d => s0 + dir * d, n = 12, bw = 1.8, gap = (W - 6 - n * bw) / (n - 1);
      for (let i = 0; i < n / 2; i++) for (const sg of [-1, 1]) mk2(WHITE, bw, 45, sg * (3 + bw / 2 + i * (bw + gap * 1.05)), S(6 + 22.5));
      mk2(WHITE, W - 2, 1.2, 0, S(.6));
      for (const [d, bars] of [[150, 3], [457, 2], [610, 2], [762, 1], [914, 1]]) for (const sg of [-1, 1]) for (let b = 0; b < bars; b++) mk2(WHITE, 1.8, 22.5, sg * (5.5 + b * 3.3), S(d + 11.25));
      for (const sg of [-1, 1]) mk2(WHITE, 9, 45, sg * 13, S(RUNWAY.aim + 22.5));
      for (let i = 0; i < 6; i++) for (const sg of [-1, 1]) mk2(YEL, 1.2, 16, sg * (5 + i * 3), s0 - dir * (20 + i * 26 + 8), sg * dir * .78);
      mk2(YEL, .9, RUNWAY.overrun - 20, 0, s0 - dir * (RUNWAY.overrun / 2 + 10));
    }
    for (let s = 120; s < L - 120; s += 60) mk2(WHITE, .9, 36, 0, s + 18);
    for (const sg of [-1, 1]) mk2(WHITE, .9, L, sg * (W / 2 - .9), L / 2);
    mk2(YEL, .3, L + 140, TX, L / 2);
    for (const s of [150, 1250, L - 150]) mk2(YEL, .3, RWE - TXW, (RWE + TXW) / 2, s, Math.PI / 2);
    for (const sg of [-1, 1]) mk2(YEL, .15, L + 140, TX + sg * (TW / 2 - .3), L / 2);
    MKR.build(rwyG, { cast: false });
    for (const [txt, s0, rot] of [['27', 84, 0], ['09', L - 84, Math.PI]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.MeshStandardMaterial({ map: numberTex(txt), alphaMap: wornTex(), transparent: true, depthWrite: false, roughness: .7, ...PO(6) }));
      m.quaternion.copy(flatQ(rot)); put2(m, 0, 0, s0);
    }
    // rubber deposits and tyre marks along the main-gear tracks in both touchdown zones
    const tyreM = new THREE.MeshBasicMaterial({ map: tyreTex(), color: 0x0b0b0b, transparent: true, opacity: .55, depthWrite: false, ...PO(5) });
    const smear = new THREE.MeshBasicMaterial({ map: aoTex(), color: 0x151515, transparent: true, opacity: .35, depthWrite: false, ...PO(4) });
    const TB = new Batch();
    for (const [dir, s0] of [[1, 0], [-1, L]]) {
      for (let i = 0; i < 110; i++) { const d = 180 + Math.abs(rnd() - rnd()) * 900, x = (rnd() < .5 ? -1 : 1) * (1.6 + rnd() * 5.5); TB.add(new THREE.PlaneGeometry(1.5 + rnd(), 35 + rnd() * 60), tyreM, V(x, 0, Z(s0 + dir * d)), flatQ((rnd() - .5) * .02 + (dir < 0 ? Math.PI : 0))); }
      for (let i = 0; i < 10; i++) TB.add(new THREE.PlaneGeometry(16, 90), smear, V((rnd() - .5) * 6, 0, Z(s0 + dir * (260 + i * 60))), flatQ());
    }
    TB.build(rwyG, { cast: false });
    // edge, threshold/end, taxiway lights; REIL strobes; distance-remaining signs
    const edge = []; for (let s = 0; s <= L; s += 60) for (const sg of [-1, 1]) edge.push(V(sg * (W / 2 + 1.2), 0, Z(s)));
    fixtures(edge, 0xfff3dc, rwyG, 1.6);
    const thr = [], end = [];
    for (let x = -W / 2 - 3; x <= W / 2 + 3.01; x += 3) { thr.push(V(x, 0, Z(-1.5))); end.push(V(x, 0, Z(L + 1.5))); }
    fixtures(thr, 0x3dff6a, rwyG, 2.4); fixtures(end, 0xff2a1a, rwyG, 2.4);
    const tl = []; for (let s = -60; s <= L + 60; s += 60) for (const sg of [-1, 1]) tl.push(V(TX + sg * (TW / 2 + 1.2), 0, Z(s)));
    fixtures(tl, 0x3b6bff, rwyG, 2.4);
    api.reil = []; for (const sg of [-1, 1]) { const m = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), b = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, .4), m); put2(b, sg * (W / 2 + 12), .6, -2); api.reil.push(m); }
    const signM = [];
    for (let k = 1; k * 305 < L - 100; k++) {
      const s = L - k * 305, txt = String(k), m = new THREE.MeshStandardMaterial({ map: signTex2(txt, 'dist'), roughness: .6 }), gq = new THREE.Group();
      const panel = new THREE.Mesh(new THREE.BoxGeometry(.25, 1.1, 1.4), dark); panel.position.y = .9; gq.add(panel);
      for (const sg of [-1, 1]) { const face = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1), m); face.position.set(sg * .13, .9, 0); face.rotation.y = sg * Math.PI / 2; gq.add(face); }
      gq.position.set(W / 2 + 15, 0, Z(s)); rwyG.add(gq); signM.push(m);
    }
    // far-end BAK-12, localizer array beyond the overrun, barrier stanchions
    for (const cs0 of [RUNWAY.cableFromEnd, L - RUNWAY.cableFromEnd]) {
      const cab = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, W + 6, 6), std(0x222424, { metalness: .6 })); cab.rotation.z = Math.PI / 2; put2(cab, 0, .08, cs0);
      for (const sg of [-1, 1]) {
        const mb = new THREE.Mesh(new RoundedBoxGeometry(3, 1.6, 2.4, 2, .1), B.concrete); mb.castShadow = true; put2(mb, sg * (W / 2 + 55), .8, cs0);
        const dk = new THREE.Mesh(new THREE.CircleGeometry(1.5, 24), YEL); dk.quaternion.copy(flatQ()); put2(dk, sg * (W / 2 - 4), 0, cs0);
      }
    }
    const LZ = new Batch(); const ls = L + RUNWAY.overrun + 60;
    for (let k = 0; k < 14; k++) { LZ.add(new THREE.BoxGeometry(.12, 2.4, .12), steel, V(-19.5 + k * 3, 1.2, Z(ls))); LZ.add(new THREE.BoxGeometry(1.6, .14, .3), white, V(-19.5 + k * 3, 2.3, Z(ls))); }
    LZ.add(new THREE.BoxGeometry(42, .15, .15), steel, V(0, .4, Z(ls))); LZ.add(boxUV(3.4, 2.6, 2.6, 6), B.concrete, V(0, 1.3, Z(ls + 25)));
    for (const sg of [-1, 1]) LZ.add(new THREE.BoxGeometry(.4, 3.5, .4), std(0xd8b221), V(sg * (W / 2 + 2), 1.75, Z(L + RUNWAY.overrun)));
    LZ.build(rwyG);
    api.signM = signM;
  };

  // ---- per-frame: flashers, REIL, radar sweep, windsock, PAPI, obstruction blink --------------------------
  let wind = { head: 0, cross: 0 };
  api.setWind = (head, cross) => { wind = { head, cross }; };
  api.tick = (ms, ac) => {
    const p = (nFl - 1) - (Math.floor(ms / 60) % (nFl + 8));
    for (let i = 0; i < nFl; i++) fl.setColorAt(i, i === p ? col.setRGB(9, 9, 9) : col.setRGB(.22, .22, .22));
    fl.instanceColor.needsUpdate = true;
    if (api.reil) { const on = ms % 1000 < 60; for (const m of api.reil) m.color.setScalar(on ? 9 : .15); }
    obst.color.setRGB(ms % 1500 < 750 ? 3 : .4, .1, .05);
    api.radar.rotation.y = ms / 1000 * 1.2;
    const spd = Math.hypot(wind.head, wind.cross), dirTo = Math.atan2(wind.cross, -wind.head);
    api.sock.rotation.y = -dirTo + Math.PI / 2 + Math.sin(ms / 300) * .05 * Math.min(1, spd / 5);
    api.sock.rotation.z = -Math.PI / 2 * (1 - Math.min(1, spd / 15)) * .9;
    if (ac) for (const u of papiM) {
      const d = Math.hypot(ac.x - u.x, ac.z - Z(RUNWAY.aim)), e = Math.atan2(ac.y - .8, d) * 180 / Math.PI;
      u.m.color.setRGB(...(e > u.ang ? [3, 3, 2.8] : [4, .15, .1]));
    }
  };
  api.update = () => {};
  api.threshold = V(W / 2 + 28, 2.2, Z(-40));
  api.heightAt = terrainHeight;
  return api;
}

// Static, merged copy of an aircraft for parking: one mesh per distinct material look.
function mergeModel(root) {
  const groups = new Map(), inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), out = new THREE.Group();
  root.traverse(o => {
    if (!o.isMesh || !o.visible || !o.parent?.visible) return;
    const m = o.material, keyAttrs = Object.keys(o.geometry.attributes).sort().join(','), key = [m.type, m.map?.uuid, m.color?.getHex(), m.transparent, m.opacity, m.vertexColors, m.emissive?.getHex(), keyAttrs].join('|');
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    if (!groups.has(key)) groups.set(key, { mat: m, list: [] }); groups.get(key).list.push(g);
  });
  for (const { mat, list } of groups.values()) { const geo = mergeGeometries(list, false); if (!geo) continue; const mesh = new THREE.Mesh(geo, mat); mesh.receiveShadow = true; mesh.castShadow = !mat.transparent; out.add(mesh); }
  out.position.copy(root.position); out.quaternion.copy(root.quaternion); out.scale.copy(root.scale);
  return out;
}

// Landing overlays for the runway: touchdown zone, gear corridor, runway edges.
export function buildRunwayZones(g, site, A) {
  while (g.children.length) { const o = g.children[0]; g.remove(o); if (o.geometry) o.geometry.dispose(); }
  const CY = 0x5ff3ff, OR = 0xff9a3c;
  const basic = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, ...PO(8) });
  const plane = (cx, s, sx, sz, mat) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), mat); m.rotation.x = -Math.PI / 2; m.position.set(cx, .05, Z(s)); g.add(m); };
  const line = (pts, c, op, dash) => {
    const geo = new THREE.BufferGeometry().setFromPoints(pts.map(([x, s]) => V(x, .08, Z(s))));
    const m = dash ? new THREE.LineDashedMaterial({ color: c, dashSize: 4, gapSize: 3, transparent: true, opacity: op, toneMapped: false }) : new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: op, toneMapped: false });
    const l = new THREE.Line(geo, m); if (dash) l.computeLineDistances(); g.add(l);
  };
  const [a, b] = [A.tdMin, A.tdMax], cw = Math.max(1, A.cw);
  plane(0, (a + b) / 2, 2 * cw, b - a, basic(CY, .03));
  line([[-cw, a], [cw, a], [cw, b], [-cw, b], [-cw, a]], CY, .8);
  for (const sg of [-1, 1]) line([[sg * (site.W / 2), 0], [sg * (site.W / 2), site.L]], OR, .45, true);
  line([[-site.W / 2, site.L], [site.W / 2, site.L]], OR, .9);
}
