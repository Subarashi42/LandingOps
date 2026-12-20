// Cockpit openings in the real airframe: carves the canopy footprint (or flight-deck windows) out of the
// lofted fuselage and builds the glass, sills, fairings and frames that close the hole. Model frame.
import * as THREE from 'three';
import { fusAt, fusRatio, canopyAt, sillAt } from '../../core/aircraft.js';

// Remove from an indexed mesh everything inside any region. A region is a list of functions f(x, y, z);
// inside = all f < 0. Triangles are split along the boundary, so edges are clean whatever the mesh density.
export function carve(geo, regions) {
  const names = Object.keys(geo.attributes), size = names.map(n => geo.attributes[n].itemSize), data = names.map(n => Array.from(geo.attributes[n].array));
  const P = data[names.indexOf('position')], src = geo.index.array, idx = [];
  const lerp = (a, b, u) => { const id = P.length / 3; names.forEach((_, k) => { const s = size[k], d = data[k]; for (let j = 0; j < s; j++) d.push(d[a * s + j] + (d[b * s + j] - d[a * s + j]) * u); }); return id; };
  const split = (poly, f) => {                                          // -> [inside, outside] polygons
    const v = poly.map(i => f(P[i * 3], P[i * 3 + 1], P[i * 3 + 2])), a = [], b = [];
    for (let i = 0; i < poly.length; i++) {
      const j = (i + 1) % poly.length;
      (v[i] < 0 ? a : b).push(poly[i]);
      if (v[i] < 0 !== v[j] < 0) { const m = lerp(poly[i], poly[j], v[i] / (v[i] - v[j])); a.push(m); b.push(m); }
    }
    return [a, b];
  };
  let polys = []; for (let i = 0; i < src.length; i += 3) polys.push([src[i], src[i + 1], src[i + 2]]);
  for (const fs of regions) {
    const keep = [];
    for (const p of polys) {
      if (fs.some(f => p.every(i => f(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]) >= 0))) { keep.push(p); continue; }
      let rest = p;
      for (const f of fs) { const [a, b] = split(rest, f); if (b.length > 2) keep.push(b); rest = a; if (rest.length < 3) break; }
    }
    polys = keep;
  }
  for (const p of polys) for (let i = 1; i < p.length - 1; i++) idx.push(p[0], p[i], p[i + 1]);
  const g = new THREE.BufferGeometry(); names.forEach((n, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(data[k], size[k])));
  g.setIndex(idx); return g;
}

// Bubble canopy footprint as a carving region.
export function canopyRegion(m) {
  const f = (x, y, z) => {
    const c = canopyAt(m, z); if (!c || c.w < 1e-3) return 1;
    if (y < fusAt(m, z).yc) return 1;
    return y > c.y ? Math.hypot(x / c.w, (y - c.y) / c.h) - 1 : Math.abs(x) / c.w - 1;
  };
  return [f];
}

const grid = (rows, flip = false) => {                                 // rows of equal length [x, y, z] -> indexed surface
  const n = rows[0].length, pos = [], uv = [], idx = [];
  rows.forEach((r, i) => r.forEach((p, j) => { pos.push(...p); uv.push(j / (n - 1), i / (rows.length - 1)); }));
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j, b = a + n; flip ? idx.push(a, a + 1, b, a + 1, b + 1, b) : idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
export { grid };

const arc = (s, k, inset = 0) => {                                     // point k in [-1, 1] across the glass section
  const a0 = Math.atan2(s.x / s.c.w, (s.y - s.c.y) / s.c.h), a = a0 * k, w = Math.max(.001, s.c.w - inset), h = Math.max(.001, s.c.h - inset);
  return [w * Math.sin(a), s.c.y + h * Math.cos(a)];
};
// Glass, skirt fairing, sill rails and frames of a bubble canopy. bows: [{ dz, w, t }] relative to the eye.
export function canopyParts(m, bows = []) {
  const c = m.canopy, N = 64, S = [];
  for (let i = 0; i <= N; i++) {
    const u = -Math.cos(Math.PI * i / N), z = c.z + (u > 0 ? u * c.lf : u * c.la) * .9985, s = sillAt(m, z); if (s) S.push({ ...s, z });
  }
  const sect = inset => S.map(s => Array.from({ length: 37 }, (_, j) => { const [x, y] = arc(s, j / 18 - 1, inset); return [x, y, s.z]; }));
  const glass = grid(sect(0)), inner = grid(sect(.008));
  const skirt = [1, -1].map(sg => grid(S.map(s => [[sg * (s.x + .002), s.y + .004, s.z], [sg * (s.x + .006), s.y - s.skirt * .5, s.z], [sg * (s.x + .004), s.y - s.skirt - .02, s.z]]), sg > 0));
  const rail = [1, -1].map(sg => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(S.filter((_, i) => i % 2 === 0 || i === S.length - 1).map(s => new THREE.Vector3(sg * s.x, s.y, s.z))), 90, .017, 6));
  const bow = bows.map(b => {                                          // arch of rectangular section hugging the glass
    const zc = m.cockpit.z + b.dz, rows = [];
    for (let j = 0; j <= 40; j++) {
      const q = (dz, ins) => { const s = sillAt(m, zc + dz); if (!s) return null; const [x, y] = arc(s, j / 20 - 1, ins); return [x, y, zc + dz]; }, h = b.w / 2, t = b.t;
      const a = [q(-h, -.004), q(h, -.004), q(h, t), q(-h, t), q(-h, -.004)]; if (a.some(p => !p)) return null; rows.push(a);
    }
    const g = grid(rows, true).toNonIndexed(); g.computeVertexNormals(); return g;
  }).filter(Boolean);
  return { glass, inner, skirt, rail, bow, sills: S };
}

// ---- flight-deck windows (transport): panes are wedges seen from a vertical axis in the cockpit -----------
// windows: { z (axis), panes: [{ a0, a1 (deg from the nose, + = port), y0, y1 }] }
export function paneRegion(w, p) {
  const half = (deg, s) => { const a = deg * Math.PI / 180, nx = Math.cos(a), nz = -Math.sin(a); return (x, y, z) => s * (x * nx + (z - w.z) * nz); };
  return [half(p.a1, 1), half(p.a0, -1), (x, y) => y - p.y1, (x, y) => p.y0 - y, (x, y, z) => { const a = (p.a0 + p.a1) / 2 * Math.PI / 180; return -(x * Math.sin(a) + (z - w.z) * Math.cos(a)); }];
}
export function skinPoint(m, w, deg, y, inset = 0) {                  // where a horizontal ray from the axis meets the skin
  const a = deg * Math.PI / 180; let lo = 0, hi = 6;
  for (let i = 0; i < 36; i++) { const r = (lo + hi) / 2; if (fusRatio(fusAt(m, w.z + r * Math.cos(a)), r * Math.sin(a), y) < 1) lo = r; else hi = r; }
  return [(lo - inset) * Math.sin(a), y, w.z + (lo - inset) * Math.cos(a)];
}
export function windowParts(m, w, depth = .07) {
  const glass = [], frame = [];
  for (const p of w.panes) {
    const at = (u, v, ins) => skinPoint(m, w, p.a0 + (p.a1 - p.a0) * u, p.y0 + (p.y1 - p.y0) * v, ins);
    glass.push(grid(Array.from({ length: 9 }, (_, i) => Array.from({ length: 13 }, (_, j) => at(j / 12, i / 8, .025))), true));
    const loop = []; for (let k = 0; k < 12; k++) loop.push([k / 12, 0]); for (let k = 0; k < 8; k++) loop.push([1, k / 8]); for (let k = 12; k > 0; k--) loop.push([k / 12, 1]); for (let k = 8; k >= 0; k--) loop.push([0, k / 8]);
    const g = grid([-.006, depth].map(ins => loop.map(([u, v]) => at(u, v, ins)))).toNonIndexed(); g.computeVertexNormals(); frame.push(g);
  }
  return { glass, frame };
}
