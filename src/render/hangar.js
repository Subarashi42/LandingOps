import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { ghostOf } from './models.js';
import { LAYER } from './cockpit/index.js';
import { groundPose, strutSag } from '../core/ground.js';
import { floorTex, corrTex, asphaltTex, signTex, stainTex, coneAlpha, stripeTex, tiled, dotTex } from './textures.js';

const CY = 0x5ff3ff, OR = 0xff9a3c, WH = 0xe8fdff;
const Z = s => -s;                                  // along-bay distance -> world z
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const yaw = a => new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a, 0));
const glow = (c, k = 2) => new THREE.Color(c).multiplyScalar(k);

export function clear(g) {
  const mats = new Set();
  while (g.children.length) {
    const o = g.children[0]; g.remove(o);
    o.traverse(n => { if (n.geometry) n.geometry.dispose(); if (n.material) [].concat(n.material).forEach(m => mats.add(m)); });
  }
  mats.forEach(m => m.dispose());          // textures are cached and shared, so only the materials go
}

// Collects many small meshes per material and merges them into one draw call each.
class Batch {
  constructor() { this.m = new Map(); }
  add(geo, mat, pos, quat, scale) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(new THREE.Matrix4().compose(pos || V(), quat || new THREE.Quaternion(), scale || V(1, 1, 1)));
    if (!this.m.has(mat)) this.m.set(mat, []);
    this.m.get(mat).push(g);
  }
  build(group, cast = true) {
    for (const [mat, gs] of this.m) {
      const mesh = new THREE.Mesh(mergeGeometries(gs, false), mat);
      mesh.castShadow = cast && !mat.transparent; mesh.receiveShadow = true; group.add(mesh);
    }
  }
}

const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .6, metalness: .2, envMapIntensity: .5, ...o });

// ---------------------------------------------------------------------------------
// Static bay: arched steel hangar, floor, props, lights, apron. Depends only on L/W/H.
// ---------------------------------------------------------------------------------
export function buildBay(g, hg) {
  clear(g);
  const W2 = hg.W / 2, L = hg.L, H = hg.H, E = H * .72, N = 28;
  const api = { spots: [], walls: {}, rabbit: null };
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

  const arch = Array.from({ length: N + 1 }, (_, i) => { const th = Math.PI * i / N; return V(W2 * Math.cos(th), E + (H - E) * Math.sin(th), 0); });
  const td = Math.min(1, (H - E) * .5);
  const inner = arch.map(p => { const d = V(p.x, p.y - E, 0).normalize(); return V(p.x - d.x * td, p.y - d.y * td, 0); });
  const archY = x => E + (H - E) * Math.sqrt(Math.max(0, 1 - (x / W2) ** 2));

  // --- steel frame (trusses, columns, purlins) ---
  const steel = std(0x56646a, { metalness: .85, roughness: .45 });
  const B = new Batch(), unitCyl = new THREE.CylinderGeometry(.05, .05, 1, 5), colG = new THREE.BoxGeometry(.5, E, .35);
  const ribs = []; for (let s = 0; s < L; s += 24) ribs.push(s); ribs.push(L);
  const tube = (pts, z, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(p.x, p.y, z))), N * 2, r, 6);
  const strut = (a, b, z) => {
    const A = V(a.x, a.y, z), C = V(b.x, b.y, z), d = C.clone().sub(A), len = d.length();
    B.add(unitCyl, steel, A.clone().add(C).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, len, 1));
  };
  for (const s of ribs) {
    const z = Z(s);
    B.add(tube(arch, z, .16), steel); B.add(tube(inner, z, .1), steel);
    for (let i = 0; i < N; i++) { strut(arch[i], inner[i], z); strut(inner[i], arch[i + 1], z); }
    for (const sg of [-1, 1]) B.add(colG, steel, V(sg * W2, E / 2, z));
  }
  for (let i = 3; i < N; i += 3) B.add(new THREE.BoxGeometry(.12, .12, L), steel, V(arch[i].x, arch[i].y + .05, -L / 2));
  B.build(g, false);

  // --- shell: walls, gable, roof ---
  const corr = corrTex(), shellM = (c, t) => std(c, { map: t, bumpMap: t, bumpScale: 2.5, emissiveMap: t, emissive: 0x2b3235, metalness: .2, roughness: .75, side: THREE.DoubleSide });
  for (const sg of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(L, E), shellM(0xc4ccd0, tiled(corr, L, 1)));
    w.rotation.y = Math.PI / 2; w.position.set(sg * W2, E / 2, Z(L / 2)); w.receiveShadow = true; g.add(w);
    api.walls[sg < 0 ? 'l' : 'r'] = w;
  }
  const gs = new THREE.Shape(); gs.moveTo(-W2, 0); gs.lineTo(W2, 0); arch.forEach(p => gs.lineTo(p.x, p.y)); gs.closePath();
  const back = new THREE.Mesh(new THREE.ShapeGeometry(gs), shellM(0xb5bec2, corr)); back.position.z = Z(L); back.receiveShadow = true; g.add(back); api.walls.back = back;
  {
    const NZ = Math.max(1, Math.round(L / 8)), pos = [], uv = [], idx = [], arc = [0];
    for (let i = 1; i <= N; i++) arc.push(arc[i - 1] + arch[i].distanceTo(arch[i - 1]));
    for (let j = 0; j <= NZ; j++) for (let i = 0; i <= N; i++) { pos.push(arch[i].x, arch[i].y + .2, -L * j / NZ); uv.push(arc[i], L * j / NZ); }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); rg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    rg.setIndex(idx); rg.computeVertexNormals();
    const roof = new THREE.Mesh(rg, shellM(0x9aa4a8, corr)); g.add(roof); api.walls.roof = roof;
  }
  // rear door + sign
  const door = new THREE.Mesh(new THREE.PlaneGeometry(hg.W * .6, E * .7), std(0x3d474b, { map: tiled(corr, 24, 1), metalness: .4, roughness: .6 }));
  door.position.set(0, E * .35, Z(L) + .06); g.add(door);
  const sw = hg.W * .4, sign = new THREE.Mesh(new THREE.PlaneGeometry(sw, sw / 4), new THREE.MeshBasicMaterial({ map: signTex('BAY 07', 'LANDING OPS // CLEAR TO LAND'), toneMapped: false }));
  sign.position.set(0, E * .7 + sw / 8 + .4, Z(L) + .08); g.add(sign);

  // --- floor, markings, stains ---
  const ft = floorTex();
  const refl = new Reflector(new THREE.PlaneGeometry(hg.W, L), { textureWidth: 1024, textureHeight: 1024, color: 0x6f7c82, clipBias: .003 });
  refl.rotation.x = -Math.PI / 2; refl.position.set(0, 0, Z(L / 2)); g.add(refl);
  const floorMat = new THREE.MeshPhysicalMaterial({ map: tiled(ft, hg.W / 8, L / 8), bumpMap: tiled(ft, hg.W / 8, L / 8), bumpScale: 1, transparent: true, opacity: .84,
    roughness: .55, clearcoat: .5, clearcoatRoughness: .35, envMapIntensity: .8 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(hg.W, L), floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, .006, Z(L / 2)); floor.receiveShadow = true; g.add(floor);
  api.refl = refl;
  api.setReflect = on => { refl.visible = on; floorMat.transparent = on; floorMat.opacity = on ? .84 : 1; floorMat.needsUpdate = true; };
  const M = new Batch(), yel = std(0xd9b300, { roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 }), wht = std(0xe8eef0, { roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 });
  const drain = std(0x0a0e10, { roughness: .8, polygonOffset: true, polygonOffsetFactor: -2 });
  for (const sg of [-1, 1]) {
    M.add(new THREE.BoxGeometry(.18, .012, L), yel, V(sg * (W2 - 1.2), .02, Z(L / 2)));
    M.add(new THREE.BoxGeometry(.4, .012, L), drain, V(sg * (W2 - .5), .02, Z(L / 2)));
  }
  for (let s = 4; s < L; s += 12) M.add(new THREE.BoxGeometry(.2, .012, 5.5), wht, V(0, .02, Z(s + 2.75)));
  M.build(g, false);
  const stain = new THREE.MeshBasicMaterial({ map: stainTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }), SB = new Batch();
  for (let i = 0; i < Math.min(30, L / 12); i++) {
    const sz = 1.5 + rnd() * 3; SB.add(new THREE.PlaneGeometry(sz, sz), stain, V((rnd() - .5) * (hg.W - 4), .03, Z(rnd() * L)), new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, rnd() * 6)));
  }
  SB.build(g, false);

  // --- props ---
  const mCrate = std(0x35545a, { metalness: .5, roughness: .5 }), mStrap = std(0x1b2528), mBarA = std(0xb9722a, { metalness: .6, roughness: .45 }), mBarB = std(0x2e5f8a, { metalness: .6, roughness: .45 });
  const mGpu = std(0xd9a400), mCart = std(0xa23b2a), mCone = std(0xff7a1a), mWood = std(0x7a6240, { roughness: .9 }), mTire = std(0x101416, { roughness: .95 }), mExt = std(0xb01e1e);
  const crate = new RoundedBoxGeometry(1.6, 1.2, 1.6, 2, .06), strap = new THREE.BoxGeometry(.12, 1.24, 1.64), barrel = new THREE.CylinderGeometry(.32, .32, .95, 16),
    ring = new THREE.TorusGeometry(.325, .02, 6, 20), cone = new THREE.ConeGeometry(.17, .5, 14), wheel = new THREE.CylinderGeometry(.12, .12, .08, 10),
    gpu = new RoundedBoxGeometry(2.2, 1.1, 1.2, 2, .08), cart = new RoundedBoxGeometry(1.2, .8, .6, 2, .04), plank = new THREE.BoxGeometry(1.2, .06, .14), ext = new THREE.CylinderGeometry(.1, .1, .55, 12);
  const qX = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)), qZ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2));
  const P = new Batch();
  for (let s = 30; s < L - 30; s += 36) {
    const lx = -(W2 - 2.2), rx = W2 - 2.0, z = Z(s);
    P.add(crate, mCrate, V(lx, .6, z)); P.add(strap, mStrap, V(lx - .4, .6, z)); P.add(strap, mStrap, V(lx + .4, .6, z));
    P.add(crate, mCrate, V(lx, 1.55, z), yaw(rnd() * .5 - .25), V(.75, .75, .75));
    for (let i = 0; i < 3; i++) {
      const bx = lx + 1.6 + i * .72, bz = z + .9, mm = i % 2 ? mBarB : mBarA;
      P.add(barrel, mm, V(bx, .475, bz)); P.add(ring, mStrap, V(bx, .22, bz), qX); P.add(ring, mStrap, V(bx, .72, bz), qX);
    }
    P.add(gpu, mGpu, V(rx, .72, z + 10)); for (const [dx, dz] of [[-.8, -.45], [.8, -.45], [-.8, .45], [.8, .45]]) P.add(wheel, mTire, V(rx + dx, .12, z + 10 + dz), qZ);
    P.add(cart, mCart, V(rx, .52, z - 6)); for (const [dx, dz] of [[-.5, -.22], [.5, -.22], [-.5, .22], [.5, .22]]) P.add(wheel, mTire, V(rx + dx, .1, z - 6 + dz), qZ, V(.8, .8, .8));
    for (let i = 0; i < 3; i++) P.add(plank, mWood, V(rx - .2, .03, z - 20 + (i - 1) * .4), yaw(Math.PI / 2), V(1, 1, 1.1));
    P.add(crate, mCrate, V(rx - .2, .86, z - 20), yaw(.2), V(.7, .7, .7));
    P.add(ext, mExt, V(W2 - .15, 1.3, z + 5));
    for (const sg of [-1, 1]) P.add(cone, mCone, V(sg * (W2 - 4.4), .25, z + 3));
  }
  P.build(g);

  // --- lighting: fixtures, spots with beam cones, wall strips ---
  const lamp = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xdff6ff, emissiveIntensity: 3 });
  const strip = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xfff1dc, emissiveIntensity: 2.2 });
  const LB = new Batch(), hous = new THREE.BoxGeometry(3.2, .18, .5), pan = new THREE.BoxGeometry(3, .04, .4), sgeo = new THREE.BoxGeometry(.04, .32, .9), sbox = new THREE.BoxGeometry(.22, .45, 1.05);
  for (let s = 12; s < L; s += 24) for (const x of [-W2 / 2.2, W2 / 2.2]) { const y = archY(x) - .7; LB.add(hous, steel, V(x, y, Z(s))); LB.add(pan, lamp, V(x, y - .12, Z(s))); }
  for (let s = 12; s < L; s += 24) for (const sg of [-1, 1]) { LB.add(sbox, steel, V(sg * (W2 - .13), 5.2, Z(s))); LB.add(sgeo, strip, V(sg * (W2 - .25), 5.2, Z(s))); }   // wall packs between columns
  LB.build(g, false);
  const step = Math.max(48, L / 5), spots = [];
  for (let s = step / 2; s < L; s += step) for (const x of [-W2 / 2.2, W2 / 2.2]) spots.push([x, s]);
  const keyEvery = Math.max(1, Math.ceil(spots.length / 3));
  const coneMat = new THREE.MeshBasicMaterial({ color: 0xcdeeff, alphaMap: coneAlpha(), transparent: true, opacity: .018, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false });
  spots.forEach(([x, s], i) => {
    const y = archY(x) - .8, sl = new THREE.SpotLight(0xfff0dc, 5 * y * y, 0, .85, .95, 2);
    sl.position.set(x, y, Z(s)); sl.target.position.set(x, 0, Z(s)); sl.userData.key = i % keyEvery === 0;
    sl.shadow.bias = -.0004; sl.shadow.camera.near = 1; sl.shadow.camera.far = H * 2 + 10; g.add(sl, sl.target); api.spots.push(sl);
    const c = new THREE.Mesh(new THREE.ConeGeometry(y * Math.tan(.85) * .9, y, 28, 1, true), coneMat); c.position.set(x, y / 2, Z(s)); g.add(c);
  });

  // --- entrance portal + door track ---
  const hz = stripeTex();
  for (const sg of [-1, 1]) { const t = tiled(hz, 1, E / 2); const c = new THREE.Mesh(new THREE.BoxGeometry(1.2, E, 1.2), std(0xffffff, { map: t, roughness: .6 })); c.position.set(sg * (W2 + .6), E / 2, .6); c.castShadow = true; g.add(c); }
  const track = new THREE.Mesh(new THREE.BoxGeometry(hg.W + 4, .04, .3), std(0x1a2124, { metalness: .8 })); track.position.set(0, .02, .2); g.add(track);

  // --- apron, approach strip, taxi line, lights ---
  const asp = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), std(0x1b2224, { map: tiled(asphaltTex(), 240, 240), roughness: .95, metalness: 0 }));
  asp.rotation.x = -Math.PI / 2; asp.position.y = -.04; asp.receiveShadow = true; g.add(asp);
  const AP = 420, ap = new THREE.Mesh(new THREE.PlaneGeometry(hg.W + 36, AP), std(0x4a5456, { map: tiled(ft, (hg.W + 36) / 10, AP / 10), roughness: .85, metalness: 0 }));
  ap.rotation.x = -Math.PI / 2; ap.position.set(0, -.02, AP / 2); ap.receiveShadow = true; g.add(ap);
  const AB = new Batch();
  for (let z = 8; z < AP; z += 10) AB.add(new THREE.BoxGeometry(.3, .01, 4), yel, V(0, 0, z));
  for (const sg of [-1, 1]) AB.add(new THREE.BoxGeometry(.3, .01, AP), wht, V(sg * (W2 + 14), 0, AP / 2));
  AB.build(g, false);
  const nR = 28, rab = new THREE.InstancedMesh(new THREE.SphereGeometry(.28, 8, 6), new THREE.MeshBasicMaterial({ toneMapped: false }), nR), dm = new THREE.Object3D(), col = new THREE.Color();
  for (let i = 0; i < nR; i++) { dm.position.set(0, .3, 12 + i * 12); dm.updateMatrix(); rab.setMatrixAt(i, dm.matrix); rab.setColorAt(i, col.setRGB(.15, .5, .6)); }
  g.add(rab);
  const nE = Math.floor(AP / 16), edge = new THREE.InstancedMesh(new THREE.SphereGeometry(.2, 8, 6), new THREE.MeshBasicMaterial({ color: glow(0x6fa8ff, 2), toneMapped: false }), nE * 2);
  for (let i = 0; i < nE; i++) for (const sg of [-1, 1]) { dm.position.set(sg * (W2 + 14), .2, 6 + i * 16); dm.updateMatrix(); edge.setMatrixAt(i * 2 + (sg > 0), dm.matrix); }
  g.add(edge);

  const nD = 500, dp = new Float32Array(nD * 3), dv = new Float32Array(nD * 3);
  for (let i = 0; i < nD; i++) { dp[i * 3] = (rnd() - .5) * hg.W; dp[i * 3 + 1] = rnd() * H; dp[i * 3 + 2] = -rnd() * L; dv[i * 3] = (rnd() - .5) * .15; dv[i * 3 + 1] = (rnd() - .5) * .08; dv[i * 3 + 2] = (rnd() - .5) * .15; }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: .1, map: dotTex(), transparent: true, opacity: .28, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xbfd0d6 }));
  dust.frustumCulled = false; g.add(dust);
  let lastMs = 0;
  const stepDust = ms => {
    const dt = Math.min(.05, (ms - (lastMs || ms)) / 1000); lastMs = ms;
    for (let i = 0; i < nD; i++) {
      dp[i * 3] += dv[i * 3] * dt; dp[i * 3 + 1] += dv[i * 3 + 1] * dt; dp[i * 3 + 2] += dv[i * 3 + 2] * dt;
      if (Math.abs(dp[i * 3]) > W2) dv[i * 3] *= -1; if (dp[i * 3 + 1] < 0 || dp[i * 3 + 1] > H) dv[i * 3 + 1] *= -1; if (dp[i * 3 + 2] > 0 || dp[i * 3 + 2] < -L) dv[i * 3 + 2] *= -1;
    }
    dg.attributes.position.needsUpdate = true;
  };
  api.tick = ms => {
    stepDust(ms);
    const p = (nR - 1) - (Math.floor(ms / 80) % nR);
    for (let i = 0; i < nR; i++) rab.setColorAt(i, i === p || i === p - 1 ? col.setRGB(6, 6, 6) : col.setRGB(.15, .5, .6));
    rab.instanceColor.needsUpdate = true;
  };
  api.update = c => {   // cut-away: hide whichever shell panel sits between the camera and the bay
    const w = api.walls, out = Math.abs(c.x) > W2 * .98;
    w.l.visible = !(c.x < -W2 * .98); w.r.visible = !(c.x > W2 * .98);
    w.back.visible = !(c.z < Z(L) - .5); w.roof.visible = !(c.y > H || out);
  };
  return api;
}

// ---------------------------------------------------------------------------------
// Landing zones for the current analysis (rebuilt on every slider change).
// ---------------------------------------------------------------------------------
export function buildZones(g, hg, A) {
  clear(g);
  const W2 = hg.W / 2, L = hg.L;
  const basic = (c, o, extra = {}) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -6, ...extra });
  const plane = (cx, s, sx, sz, mat, y = .04) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), mat); m.rotation.x = -Math.PI / 2; m.position.set(cx, y, Z(s)); g.add(m); };
  const stripes = stripeTex().clone(); stripes.repeat.set(hg.W / 6, 2); stripes.needsUpdate = true;
  const edge = (pts, c, op, dash) => {
    const geo = new THREE.BufferGeometry().setFromPoints(pts.map(([x, s]) => V(x, .05, Z(s))));
    const m = dash ? new THREE.LineDashedMaterial({ color: c, dashSize: 2, gapSize: 1.5, transparent: true, opacity: op, toneMapped: false })
      : new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: op, toneMapped: false });
    const l = new THREE.Line(geo, m); if (dash) l.computeLineDistances(); g.add(l);
  };
  plane(0, L - 6, hg.W, 12, basic(0xffffff, .38, { map: stripes }));                   // rear buffer
  for (const sg of [-1, 1]) {                                                          // wingtip limits
    plane(sg * (W2 + A.cw) / 2, L / 2, W2 - A.cw, L, basic(OR, .02));
    edge([[sg * A.cw, 0], [sg * A.cw, L]], OR, .55, true);
  }
  if (A.win >= 0 && A.cw > 0) {                                                        // safe touchdown window
    plane(0, (A.tdMin + A.tdMax) / 2, 2 * A.cw, A.win, basic(CY, .025));
    edge([[-A.cw, A.tdMin], [A.cw, A.tdMin], [A.cw, A.tdMax], [-A.cw, A.tdMax], [-A.cw, A.tdMin]], CY, .8);
  }
}

// Predicted path: glowing tube, floor shadow + uncertainty ribbon, drop lines, markers, ghost at stop point.
export function buildPath(g, path, A, type, model, gear) {
  clear(g);
  const S = path.samples, ev = path.events, ride = model.rideH, t0 = S[ev.td].t;
  const pts = S.map(p => V(p.x, groundPose(type, gear, { ...p, sag: strutSag(p.t - t0) }).y, Z(p.s)));   // the line the aircraft's centre really follows
  const tube = (from, to, color, op = .85) => {
    const a = [];
    for (let i = from; i <= to; i += 2) if (!a.length || a[a.length - 1].distanceTo(pts[i]) > .4) a.push(pts[i]);
    if (a.length < 2) return;
    const r = .1 * Math.max(.8, Math.min(2.2, type.span / 11));
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(a), a.length * 3, r, 8), new THREE.MeshBasicMaterial({ color: glow(color, 1.1), transparent: true, opacity: op, depthWrite: false, toneMapped: false }));
    m.userData.approach = from === 0; m.layers.set(LAYER.OUTSIDE); g.add(m);   // the pilot sits on this line: the floor ribbon guides the cockpit view
  };
  tube(0, ev.td, CY, .45); tube(ev.td, ev.stop, ev.impact ? OR : WH, .8);
  const ribbon = (from, to, color, op) => {
    const v = [];
    for (let i = from; i <= to; i++) { const p = S[i]; v.push(p.x - p.spread, .07, Z(p.s), p.x + p.spread, .07, Z(p.s)); }
    const idx = []; for (let i = 0; i < to - from; i++) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); geo.setIndex(idx);
    g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -8 })));
  };
  ribbon(0, ev.td, CY, .03); ribbon(ev.td, ev.stop, ev.impact ? OR : WH, .045);
  const d = []; for (let i = 0; i < ev.td; i += 6) if (S[i].alt > 1) d.push(pts[i].x, pts[i].y, pts[i].z, pts[i].x, .07, pts[i].z);
  if (d.length) { const ln = new THREE.BufferGeometry(); ln.setAttribute('position', new THREE.Float32BufferAttribute(d, 3)); const dl = new THREE.LineSegments(ln, new THREE.LineBasicMaterial({ color: 0x2a8f98 })); dl.layers.set(LAYER.OUTSIDE); dl.userData.approach = true; g.add(dl); }   // hang from the glide path: not drawn from the seat
  const ring = (i, c) => {
    const m = new THREE.Mesh(new THREE.RingGeometry(type.span * .16, type.span * .18, 48), new THREE.MeshBasicMaterial({ color: glow(c, 1.2), side: THREE.DoubleSide, toneMapped: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(S[i].x, .12, Z(S[i].s)); g.add(m);
  };
  ring(ev.td, CY); ring(ev.stop, ev.impact ? OR : WH);
  if (ev.impact) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, 30, 8), new THREE.MeshBasicMaterial({ color: glow(OR, 1.8), transparent: true, opacity: .6, toneMapped: false }));
    b.position.set(S[ev.stop].x, 15, Z(S[ev.stop].s)); g.add(b);
  }
  const gh = ghostOf(model, ev.impact ? OR : CY), e = S[ev.stop];
  gh.position.set(e.x, e.alt + ride, Z(e.s)); gh.rotation.y = -e.heading * Math.PI / 180; gh.userData.ghost = true; g.add(gh);
}
