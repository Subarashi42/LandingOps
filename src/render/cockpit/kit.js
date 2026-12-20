// Geometry kit for cockpit interiors. Everything is authored in the pilot's frame: origin at the design eye
// point, +x right, +y up, -z forward (metres). Parts are collected per material and merged, so a whole
// cockpit with hundreds of controls is about ten draw calls. Vertex colours carry paint and baked occlusion.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const geoMemo = new Map();
const memo = (k, f) => { if (!geoMemo.has(k)) geoMemo.set(k, f()); return geoMemo.get(k); };
export const box = (w, h, d, r = .004) => memo(`b${w}|${h}|${d}|${r}`, () => (r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d)));
export const cyl = (r0, r1, h, n = 16) => memo(`c${r0}|${r1}|${h}|${n}`, () => new THREE.CylinderGeometry(r0, r1, h, n));
export const ball = (r, n = 14) => memo(`s${r}|${n}`, () => new THREE.SphereGeometry(r, n, Math.round(n * .7)));
export const caps = (r, l, n = 12) => memo(`k${r}|${l}|${n}`, () => new THREE.CapsuleGeometry(r, l, 5, n));
export const ring = (r, t, n = 28) => memo(`t${r}|${t}|${n}`, () => new THREE.TorusGeometry(r, t, 6, n));

const E = new THREE.Euler(), Q = new THREE.Quaternion(), S1 = new THREE.Vector3(1, 1, 1), smooth = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

export class Kit {
  constructor(ao = true) { this.bins = new Map(); this.stack = [new THREE.Matrix4()]; this.ao = ao; }
  get m() { return this.stack[this.stack.length - 1]; }
  // nested frame: run fn with the origin moved to p and rotated by r (Euler XYZ)
  at(p, r, fn) { this.stack.push(new THREE.Matrix4().multiplyMatrices(this.m, new THREE.Matrix4().compose(new THREE.Vector3(...p), Q.setFromEuler(E.set(...(r || [0, 0, 0]))).clone(), S1))); fn(); this.stack.pop(); }
  add(mat, geo, color, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
    const g = geo.clone(); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(this.m, new THREE.Matrix4().compose(new THREE.Vector3(...p), Q.setFromEuler(E.set(...r)).clone(), new THREE.Vector3(...s))));
    const n = g.attributes.position.count, c = new THREE.Color(color), col = new Float32Array(n * 3), y = g.attributes.position;
    for (let i = 0; i < n; i++) { const k = this.ao ? 1 - .62 * smooth(.34, 1.05, -y.getY(i)) : 1; col[i * 3] = c.r * k; col[i * 3 + 1] = c.g * k; col[i * 3 + 2] = c.b * k; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    if (!g.index) g.setIndex([...Array(n).keys()]);
    if (!this.bins.has(mat)) this.bins.set(mat, []); this.bins.get(mat).push(g);
  }
  // bar of circular section between two points
  rod(mat, color, a, b, r, n = 10, r1 = r) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length(), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
    this.add(mat, new THREE.CylinderGeometry(r1, r, L, n), color, A.add(B).multiplyScalar(.5).toArray(), [e.x, e.y, e.z]);
  }
  tube(mat, color, pts, r, n = 24, k = 8) { this.add(mat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), n, r, k), color); }
  build(mats) {
    const out = [];
    for (const [k, list] of this.bins) { const g = mergeGeometries(list, false); const m = new THREE.Mesh(g, mats[k]); m.name = 'ck-' + k; out.push(m); }
    return out;
  }
}

// ---- texture atlases --------------------------------------------------------------------------------------
// Guillotine packer: rects in metres -> pixel rects on a square canvas, at the largest scale that fits.
export function pack(rects, size, maxScale) {
  for (let sc = maxScale; sc > 60; sc *= .96) {
    let free = [[0, 0, size, size]]; const out = new Map(); let ok = true;
    for (const r of [...rects].sort((a, b) => Math.max(b.w, b.h) - Math.max(a.w, a.h))) {
      const w = Math.ceil(r.w * sc) + 4, h = Math.ceil(r.h * sc) + 4, i = free.reduce((b, f, k) => (f[2] >= w && f[3] >= h && (b < 0 || Math.min(f[2] - w, f[3] - h) < Math.min(free[b][2] - w, free[b][3] - h)) ? k : b), -1);
      if (i < 0) { ok = false; break; }
      const [x, y, W, H] = free.splice(i, 1)[0]; out.set(r, { x: x + 2, y: y + 2, w: w - 4, h: h - 4 });
      if (W - w > H - h) free.push([x + w, y, W - w, H], [x, y + h, w, H - h]); else free.push([x + w, y, W - w, h], [x, y + h, W, H - h]);
    }
    if (ok) return { scale: sc, at: out };
  }
  throw new Error('atlas overflow');
}
// Remap a geometry's 0..1 uv into a pixel rect of a size x size canvas.
export function atlasUV(geo, r, size) {
  const g = geo.clone(), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (r.x + uv.getX(i) * r.w) / size, 1 - (r.y + (1 - uv.getY(i)) * r.h) / size); return g;
}
export const canvas = size => { const c = document.createElement('canvas'); c.width = c.height = size; return c; };
