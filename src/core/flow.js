// Aerodynamic flow field around the selected aircraft. NOT CFD: a potential-flow model built from
// the aircraft's own geometry, which is what makes the streamlines follow its shape.
//
//   free stream      V at angle of attack alpha and sideslip beta
//   fuselage         line of sources sized from the real cross-section area (slender-body theory)
//   wing lift        lifting line of horseshoe vortices with elliptic loading; trailing legs follow
//                    the free stream and roll up into wingtip vortices
//   LEX vortices     strake/LEX aircraft (F-16, F/A-18) shed a strong vortex over the wing at high AoA,
//                    which bursts as the aircraft nears its stall AoA
//   separation       past the stall onset the flow over the upper wing slows and turns turbulent,
//                    starting at the trailing edge and moving forward
//   wake             mild turbulence behind trailing edges and the tail
//   no penetration   every step is projected out of the fuselage, wings, LEX, tails, intakes, canopy and
//                    nacelles, and a streamline is never allowed to cross a thin surface
// Thermodynamics then chains fast air -> low pressure -> cold air -> condensation.
// Model frame: +z = nose, +x = port, +y = up. Air moves toward -z.
import { fusAt, fusRatio } from './aircraft.js';
export const GAMMA = 1.4, CP = 1004.5, RGAS = 287.05, P0 = 101.325; // P0 in kPa
const D2R = Math.PI / 180;
const P = c => 0.2969 * Math.sqrt(Math.max(0, c)) - 0.126 * c - 0.3516 * c * c + 0.2843 * c ** 3 - 0.1036 * c ** 4;
export const esat = Tc => 6.1094 * Math.exp(17.625 * Tc / (Tc + 243.04));      // hPa, Magnus formula

export function thermo(speed, env) {
  const Tinf = env.Tc + 273.15, T0 = Tinf + env.V * env.V / (2 * CP);
  const T = Math.max(150, T0 - speed * speed / (2 * CP)), pr = Math.pow(T / Tinf, GAMMA / (GAMMA - 1));
  const e = (env.RH / 100) * esat(env.Tc) * pr, Tc = T - 273.15;
  return { T: Tc, pr, rh: e / esat(Tc), M: speed / Math.sqrt(GAMMA * RGAS * T) };
}

const areaFactor = n => (n <= 2 ? 2 + (Math.PI - 2) * Math.min(1, Math.max(0, n - 1)) : Math.PI + (4 - Math.PI) * (1 - 2 / n));
const noise = (x, y, z, o) => {
  o[0] = Math.sin(1.3 * y + 2.1 * z) + .5 * Math.sin(3.7 * z + 1.1 * x);
  o[1] = Math.sin(1.7 * z + 2.9 * x) + .5 * Math.sin(2.3 * x + 3.1 * y);
  o[2] = Math.sin(2.3 * x + 1.9 * y) + .5 * Math.sin(3.3 * y + 1.7 * z);
  return o;
};

// Planform query for a 4-corner surface [rootLE, tipLE, tipTE, rootTE] at span coordinate a.
function chordAt(pts, a) {
  const tp = (pts[1][0] + pts[2][0]) / 2, rx = pts[0][0];
  if (a < rx - .05 || a > tp) return null;
  const u = Math.max(0, (a - rx) / (tp - rx || 1));
  return { u, le: pts[0][1] + (pts[1][1] - pts[0][1]) * u, te: pts[3][1] + (pts[2][1] - pts[3][1]) * u };
}

export function makeField(type, { V, alphaDeg, betaDeg = 0 }) {
  const m = type.model, al = alphaDeg * D2R, be = betaDeg * D2R, k = type.span / 11.2;
  const ux = Math.sin(be), uy = Math.sin(al) * Math.cos(be), uz = -Math.cos(al) * Math.cos(be);
  const U = [V * ux, V * uy, V * uz], z0 = type.z0, z1 = type.z1;

  // fuselage: line of point sources, strength ~ V * dS/ds
  const NS = 40, src = [];
  const S = z => { const f = fusAt(m, z); return f.hw * f.hh * areaFactor(f.n); };
  for (let i = 0; i < NS; i++) {
    const za = z1 - (z1 - z0) * i / NS, zb = z1 - (z1 - z0) * (i + 1) / NS, zm = (za + zb) / 2, f = fusAt(m, zm), r = Math.max(f.hw, f.hh);
    src.push([f.yc, zm, V * Math.cos(al) * (S(zb) - S(za)) / (4 * Math.PI), (.5 * r + .25) ** 2]);
  }
  for (const e of m.engines || []) for (const sg of e.x ? [1, -1] : [1]) {           // podded nacelles: source/sink pair
    const q = V * Math.PI * e.r * e.r * .6 / (4 * Math.PI);
    src.push([e.y, e.z + e.len / 2, q, (e.r * .6) ** 2, sg * e.x], [e.y, e.z - e.len / 2, -q, (e.r * .6) ** 2, sg * e.x]);
  }

  // wing: lifting line, elliptic loading, stall
  const wp = m.wing.pts, tip = (wp[1][0] + wp[2][0]) / 2, rootX = wp[0][0], yw = m.wing.y, b = 2 * tip, dih = Math.tan((m.wing.dih || 0) * D2R);
  const rootC = wp[0][1] - wp[3][1], tipC = wp[1][1] - wp[2][1], AR = b * b / type.aero.S;
  const as = type.aero.stall, sepOn = as - 8;
  const stall = Math.max(0, Math.min(1, (alphaDeg - sepOn) / 12));                    // 0 attached .. 1 fully separated
  const CLa = 2 * Math.PI * AR / (AR + 2);
  let CL = CLa * (al + .035);
  if (alphaDeg > as) CL = CLa * (as * D2R + .035) * (1 - .45 * Math.min(1, (alphaDeg - as) / 15));
  const G0 = 2 * V * type.aero.S * CL / (Math.PI * b);
  const yAt = x => yw + Math.abs(x) * dih;
  const zq = x => { const c = chordAt(wp, Math.max(rootX, Math.abs(x))) || chordAt(wp, rootX); return c.le + .25 * (c.te - c.le); };
  const rc = .15 * (rootC + tipC) / 2, NV = 20, segs = [], T = 8 * b, ud = [ux, uy, uz];
  const trail = (x, y, z, g) => segs.push([x, y, z, x + ud[0] * T, y + ud[1] * T, z + ud[2] * T, g, rc]);
  const gam = Array.from({ length: NV }, (_, j) => { const xm = -b / 2 + b * (j + .5) / NV; return G0 * Math.sqrt(Math.max(0, 1 - (2 * xm / b) ** 2)); });
  for (let j = 0; j <= NV; j++) {
    const x = -b / 2 + b * j / NV, y = yAt(x), z = zq(x), g = (j > 0 ? gam[j - 1] : 0) - (j < NV ? gam[j] : 0);
    if (j < NV) { const x2 = -b / 2 + b * (j + 1) / NV; segs.push([x, y, z, x2, yAt(x2), zq(x2), gam[j], rc]); }
    trail(x, y, z, g);
  }

  // LEX vortices (strake aircraft): strong at moderate-high AoA, burst near stall
  const lexV = [];
  if (m.lex && alphaDeg > 3) {
    const lp = m.lex.pts, lexLen = lp[0][1] - lp[3][1], burst = Math.max(0, Math.min(1, (alphaDeg - (as - 4)) / 8));
    const Gl = V * lexLen * .35 * Math.sin(al) * (1 - .7 * burst);
    for (const sg of [1, -1]) {
      const ax = sg * lp[0][0], ay = m.lex.y + .05, az = lp[0][1];
      const bx = sg * (rootX + .35 * (tip - rootX)), by = yw + .35 * k + .02 * alphaDeg * k, bz = zq(bx) - .6 * rootC;
      const g = sg * Gl;  // counter-rotating pair, inboard-down
      segs.push([ax, ay, az, bx, by, bz, g, .25 * k]);
      segs.push([bx, by, bz, bx + ud[0] * T, by + ud[1] * T, bz + ud[2] * T, g, .3 * k]);
      lexV.push({ a: [ax, ay, az], b: [bx, by, bz], burst });
    }
  }
  let gk = 1;

  const nz = [0, 0, 0];
  const vel = (x, y, z, o) => {
    let vx = U[0], vy = U[1], vz = U[2];
    for (const s of src) {
      const dx = x - (s[4] || 0), dy = y - s[0], dz = z - s[1], d2 = dx * dx + dy * dy + dz * dz + s[3], f = s[2] / (d2 * Math.sqrt(d2));
      vx += f * dx; vy += f * dy; vz += f * dz;
    }
    for (const s of segs) {
      const r1x = x - s[0], r1y = y - s[1], r1z = z - s[2], r2x = x - s[3], r2y = y - s[4], r2z = z - s[5];
      const r0x = s[3] - s[0], r0y = s[4] - s[1], r0z = s[5] - s[2];
      const cx = r1y * r2z - r1z * r2y, cy = r1z * r2x - r1x * r2z, cz = r1x * r2y - r1y * r2x;
      const l0 = r0x * r0x + r0y * r0y + r0z * r0z, c2 = cx * cx + cy * cy + cz * cz + s[7] * s[7] * l0;
      const n1 = Math.sqrt(r1x * r1x + r1y * r1y + r1z * r1z) + 1e-9, n2 = Math.sqrt(r2x * r2x + r2y * r2y + r2z * r2z) + 1e-9;
      const dot = r0x * (r1x / n1 - r2x / n2) + r0y * (r1y / n1 - r2y / n2) + r0z * (r1z / n1 - r2z / n2);
      const f = gk * s[6] / (4 * Math.PI) * dot / c2;
      vx += f * cx; vy += f * cy; vz += f * cz;
    }
    // separated flow over the upper wing, and wake turbulence behind trailing edges
    const ax = Math.abs(x), ch = chordAt(wp, ax);
    let turb = 0, slow = 0;
    if (ch) {
      const c = (ch.le - z) / (ch.le - ch.te), h = y - yAt(x);
      if (stall > 0 && h > 0 && h < 1.8 * k * (.5 + stall) && c > 1 - stall * 1.05) {
        const w = (1 - h / (1.8 * k * (.5 + stall))) * Math.min(1, (c - (1 - stall * 1.05)) * 4);
        slow = .65 * stall * w; turb = .35 * stall * w;
      }
      if (c > 1 && Math.abs(h) < 1.6 * k) turb = Math.max(turb, (.05 + .3 * stall) * Math.exp(-(ch.te - z) / (6 * k)) * (1 - Math.abs(h) / (1.6 * k)));
    }
    if (z < z0 + 1.5 && z > z0 - 10 * k) {                                               // base/nozzle wake
      const f = fusAt(m, z0 + .01), r = Math.hypot(x / (f.hw + .5), (y - f.yc) / (f.hh + .5));
      if (r < 1.4) turb = Math.max(turb, .08 * (1 - r / 1.4) * Math.exp((z - z0) / (5 * k)));
    }
    if (slow) { vx *= 1 - slow; vy *= 1 - slow; vz *= 1 - slow; }
    if (turb) { noise(x * 1.7 / k, y * 1.7 / k, z * 1.7 / k, nz); vx += turb * V * nz[0]; vy += turb * V * nz[1]; vz += turb * V * nz[2] * .5; }
    let mag = Math.sqrt(vx * vx + vy * vy + vz * vz); const cap = 1.7 * V;
    if (mag > cap) { const s = cap / mag; vx *= s; vy *= s; vz *= s; mag = cap; }
    o[0] = vx; o[1] = vy; o[2] = vz; return mag;
  };

  // ---- no-penetration: project points out of every solid part --------------------------------
  const surfaces = [
    { pts: wp, th: m.wing.th, y0: yw, dih },
    ...(m.lex ? [{ pts: m.lex.pts, th: m.lex.th + .05, y0: m.lex.y, dih: 0 }] : []),
    { pts: m.stab.pts, th: m.stab.th, y0: m.stab.y, dih: Math.tan((m.stab.dih || 0) * D2R) },
  ];
  const fins = m.fins.map(f => {
    const c = f.cant * D2R, sg = f.x < 0 ? -1 : 1, ux = Math.sin(c) * sg, uy = Math.cos(c);
    return { ...f, ux, uy, nx: uy, ny: -ux };
  });
  const pad = .05;
  const slabSide = (s, x, y, z) => {                       // signed distance from surface mid-plane, or null if outside planform
    const ch = chordAt(s.pts, Math.abs(x)); if (!ch || z > ch.le + .02 || z < ch.te - .02) return null;
    const c = (ch.le - z) / (ch.le - ch.te), yt = s.th * .5 * P(c) / .1 * (1 - .55 * ch.u);
    return { dy: y - (s.y0 + Math.abs(x) * s.dih), yt };
  };
  const finSide = (f, x, y, z) => {
    const rx = x - f.x, ry = y - f.y, h = rx * f.ux + ry * f.uy; if (h < -.02) return null;
    const ch = chordAt(f.pts, h); if (!ch || z > ch.le + .02 || z < ch.te - .02) return null;
    const c = (ch.le - z) / (ch.le - ch.te), yt = f.th * .5 * P(c) / .1 * (1 - .4 * ch.u);
    return { h, dn: rx * f.nx + ry * f.ny, yt };
  };
  const solid = (p, prev) => {
    for (let it = 0; it < 3; it++) {
      if (p[2] > z0 && p[2] < z1) {
        const f = fusAt(m, p[2]), d = fusRatio({ ...f, hw: f.hw + pad, hh: f.hh + pad }, p[0], p[1]);
        if (d < 1) {
          if (d < 1e-6) p[1] = f.yc + f.hh + pad; else { p[0] /= d; p[1] = f.yc + (p[1] - f.yc) / d; }
        }
      }
      for (const s of surfaces) {
        const q = slabSide(s, p[0], p[1], p[2]); if (!q) continue;
        const pq = prev ? slabSide(s, prev[0], prev[1], prev[2]) : null;
        const side = pq ? Math.sign(pq.dy) || 1 : Math.sign(q.dy) || 1, lim = q.yt + pad;
        if (Math.abs(q.dy) < lim || Math.sign(q.dy) !== side) p[1] = s.y0 + Math.abs(p[0]) * s.dih + side * lim;
      }
      for (const f of fins) {
        const q = finSide(f, p[0], p[1], p[2]); if (!q) continue;
        const pq = prev ? finSide(f, prev[0], prev[1], prev[2]) : null;
        const side = pq ? Math.sign(pq.dn) || 1 : Math.sign(q.dn) || 1, lim = q.yt + pad;
        if (Math.abs(q.dn) < lim || Math.sign(q.dn) !== side) { const dn = side * lim; p[0] = f.x + q.h * f.ux + dn * f.nx; p[1] = f.y + q.h * f.uy + dn * f.ny; }
      }
      for (const it2 of m.intakes || []) {
        const dx = p[0] - it2.x, dy = p[1] - it2.y, hw = it2.w / 2 + pad, hh = it2.h / 2 + pad;
        if (p[2] < it2.z && p[2] > it2.z - it2.len && Math.abs(dx) < hw && Math.abs(dy) < hh) {
          // leave through the nearest face that points away from the fuselage, never back into it
          const yc = fusAt(m, p[2]).yc, ox = it2.x, oy = it2.y - yc;
          const faces = [[1, 0, hw - dx], [-1, 0, hw + dx], [0, 1, hh - dy], [0, -1, hh + dy]]
            .filter(([fx, fy]) => fx * ox + fy * oy >= -1e-6 || (Math.abs(ox) < .05 && fx !== 0));
          const [fx, fy] = faces.reduce((a, b) => (b[2] < a[2] ? b : a));
          if (fx) p[0] = it2.x + fx * hw; else p[1] = it2.y + fy * hh;
        }
      }
      const c = m.canopy, cl = c ? (p[2] > c.z ? c.lf : c.la) : 1, ex = c ? p[0] / (c.r + pad) : 9, ey = c ? (p[1] - c.y) / (c.h + pad) : 9, ez = c ? (p[2] - c.z) / (cl + pad) : 9, ce = Math.hypot(ex, ey, ez);
      if (c && ce < 1 && ey > -.2) { p[0] /= ce; p[1] = c.y + (p[1] - c.y) / ce; p[2] = c.z + (p[2] - c.z) / ce; }
      for (const e of m.engines || []) for (const sg of e.x === 0 ? [1] : [1, -1]) {
        if (Math.abs(p[2] - e.z) > e.len / 2) continue;
        const dx = p[0] - sg * e.x, dy = p[1] - e.y, d = Math.hypot(dx, dy), R = e.r + pad;
        if (d < R) { if (d < 1e-6) p[1] = e.y + R; else { p[0] = sg * e.x + dx / d * R; p[1] = e.y + dy / d * R; } }
      }
    }
    for (let i = 0; i < 40 && isSolid(p[0], p[1], p[2]); i++) {                           // junctions: step away from the body axis
      const yc = p[2] > z0 && p[2] < z1 ? fusAt(m, p[2]).yc : 0, dx = p[0], dy = p[1] - yc, d = Math.hypot(dx, dy) || 1;
      p[0] += dx / d * .05; p[1] += (dy / d) * .05 + (d < .01 ? .05 : 0);
    }
  };
  const isSolid = (x, y, z) => {
    if (z > z0 && z < z1 && fusRatio(fusAt(m, z), x, y) < 1) return true;
    for (const s of surfaces) { const q = slabSide(s, x, y, z); if (q && Math.abs(q.dy) < q.yt) return true; }
    for (const f of fins) { const q = finSide(f, x, y, z); if (q && Math.abs(q.dn) < q.yt) return true; }
    for (const it2 of m.intakes || []) if (z < it2.z && z > it2.z - it2.len && Math.abs(x - it2.x) < it2.w / 2 && Math.abs(y - it2.y) < it2.h / 2) return true;
    const c = m.canopy; if (c && y - c.y > -.2 * (c.h + pad) && Math.hypot(x / c.r, (y - c.y) / c.h, (z - c.z) / (z > c.z ? c.lf : c.la)) < 1) return true;
    for (const e of m.engines || []) for (const sg of e.x === 0 ? [1] : [1, -1]) if (Math.abs(z - e.z) < e.len / 2 && Math.hypot(x - sg * e.x, y - e.y) < e.r) return true;
    return false;
  };

  // lift must speed air up on top and slow it below (sign check of the vortex model)
  { const o = [0, 0, 0], xq = b * .3, zz = zq(xq); if (vel(xq, yAt(xq) + .8 * k, zz, o) < vel(xq, yAt(xq) - .8 * k, zz, o)) gk = -1; }

  return { type, V, al, be, k, z0, z1, tip, yw, yAt, zq, CL, G0, stall, lexV, ud, vel, solid, isSolid };
}

// ---- seeding: streamlines start close to the surfaces they should follow -----------------------
function seeds(f, n, rnd) {
  const m = f.type.model, k = f.k, out = [], up = 1.6 * k;
  const add = (x, y, z, w) => out.push([x, y, z, w]);
  // fuselage: rings across the frontal area just ahead of the nose
  const nose = f.z1, fmax = m.fus.st.reduce((a, s) => (s[1] > a[1] ? s : a)), R = Math.max(fmax[1], fmax[2]), yc = fusAt(m, nose - .3).yc;
  for (let i = 0; i < 12; i++) for (let j = 0; j < 26; j++) {
    const r = R * (.12 + 1.15 * ((i + rnd()) / 12) ** .9), a = (j + rnd() * .5) / 26 * 2 * Math.PI;
    add(r * Math.sin(a) * (fmax[1] / R) * 1.05, yc + r * Math.cos(a) * (fmax[2] / R) * 1.05, nose + up, 1);
  }
  // wing (and LEX): layers just above and below the surface along the span
  const wp = m.wing.pts, tip = (wp[1][0] + wp[2][0]) / 2, lay = [-.5, -.22, -.08, .08, .22, .5, .9];
  for (const sg of [1, -1]) for (let i = 0; i < 24; i++) {
    const a = wp[0][0] + (tip - wp[0][0]) * ((i + .5 + (rnd() - .5) * .6) / 24), c = chordAt(wp, a), y0 = f.yAt(a);
    for (const h of lay) add(sg * a, y0 + h * k, c.le + up * .7, 2);
  }
  if (m.lex) for (const sg of [1, -1]) for (let i = 0; i < 24; i++) {
    const lp = m.lex.pts, z = lp[0][1] - (lp[0][1] - lp[3][1]) * (i + .5) / 24, c = Math.min(1, (lp[0][1] - z) / (lp[0][1] - lp[1][1]));
    const x = lp[0][0] + (lp[1][0] - lp[0][0]) * c + .12; add(sg * x, m.lex.y + .1 + (i % 3) * .15 * k, z + .3, 3);
  }
  // tip vortices: small rings around each wingtip leading edge
  for (const sg of [1, -1]) { const c = chordAt(wp, tip * .98); for (let i = 0; i < 50; i++) { const a = i / 50 * 2 * Math.PI, r = (.12 + .5 * rnd()) * k; add(sg * (tip * .97 + r * Math.cos(a)), f.yAt(tip) + r * Math.sin(a), c.le + up * .5, 4); } }
  // tails: both faces of every fin and the stabilisers
  for (const fn of m.fins) {
    const c = fn.cant * D2R, sx = fn.x < 0 ? -1 : 1, hm = Math.max(...fn.pts.map(p => p[0]));
    for (let i = 0; i < 9; i++) for (const d of [-.45, -.15, .15, .45]) {
      const h = hm * (i + .5) / 9, ch = chordAt(fn.pts, h);
      add(fn.x + h * Math.sin(c) * sx + d * k * Math.cos(c), fn.y + h * Math.cos(c) - d * k * Math.sin(c) * sx, ch.le + up * .5, 5);
    }
  }
  const sp = m.stab.pts, stip = (sp[1][0] + sp[2][0]) / 2;
  for (const sg of [1, -1]) for (let i = 0; i < 10; i++) { const a = sp[0][0] + (stip - sp[0][0]) * (i + .5) / 10, c = chordAt(sp, a); for (const h of [-.3, -.1, .1, .3]) add(sg * a, m.stab.y + h * k, c.le + up * .5, 6); }
  for (const e of m.engines || []) for (const sg of e.x ? [1, -1] : [1]) for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * Math.PI, r = e.r * 1.25; add(sg * e.x + r * Math.cos(a), e.y + r * Math.sin(a), e.z + e.len / 2 + up * .5, 7); }
  // pick exactly n, spread evenly across all groups
  if (out.length >= n) { const step = out.length / n; return Array.from({ length: n }, (_, i) => out[Math.floor(i * step)]); }
  while (out.length < n) { const s = out[Math.floor(rnd() * out.length)]; out.push([s[0] + (rnd() - .5) * .3 * k, s[1] + (rnd() - .5) * .3 * k, s[2], s[3]]); }
  return out;
}

export function traceStreamlines(f, { n = 1200, seed = 3 } = {}) {
  let sd = seed; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const { k, V } = f, ds = .2 * k, maxS = 340, lines = [], v = [0, 0, 0], vm = [0, 0, 0], prev = [0, 0, 0];
  let vmax = 0, vmin = 1e9;
  for (const s0 of seeds(f, n, rnd)) {
    const p = [s0[0], s0[1], s0[2]];
    f.solid(p, null);
    const Pp = new Float32Array(maxS * 3), Sp = new Float32Array(maxS), Tau = new Float32Array(maxS);
    let c = 0, tau = rnd() * .01;
    const put = sp => { Pp[c * 3] = p[0]; Pp[c * 3 + 1] = p[1]; Pp[c * 3 + 2] = p[2]; Sp[c] = sp; Tau[c] = tau; c++; };
    let sp = f.vel(p[0], p[1], p[2], v); put(sp);
    const end = f.z0 - (s0[3] === 3 || s0[3] === 4 ? 12 : 4) * k;          // tip/LEX vortices trail far behind
    while (c < maxS && p[2] > end && sp > 1e-3) {
      prev[0] = p[0]; prev[1] = p[1]; prev[2] = p[2];
      const mid = [p[0] + v[0] / sp * ds / 2, p[1] + v[1] / sp * ds / 2, p[2] + v[2] / sp * ds / 2];
      f.solid(mid, prev);
      const sm = f.vel(mid[0], mid[1], mid[2], vm);
      p[0] += vm[0] / sm * ds; p[1] += vm[1] / sm * ds; p[2] += vm[2] / sm * ds; f.solid(p, prev);
      tau += ds / Math.max(sm, .05 * V); sp = f.vel(p[0], p[1], p[2], v); put(sp);
      if (sp > vmax) vmax = sp; if (sp < vmin) vmin = sp;
    }
    lines.push({ n: c, p: Pp.subarray(0, c * 3), s: Sp.subarray(0, c), tau: Tau.subarray(0, c), g: s0[3] });
  }
  return { lines, vmax, vmin, V };
}

// Grid around the aircraft: where RH >= 100% gather soft cloud points + chain statistics.
export function sampleCloud(f, env, { nx = 56, ny = 28, nz = 80, maxPts = 40000, seed = 5 } = {}) {
  let sd = seed; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const { k } = f, xa = f.tip * 0.75, ya = f.yw - 2 * k, yb = f.yw + 4 * k, za = f.z0 - 3 * k, zb = f.z1 + 2 * k;
  const dx = 2 * xa / nx, dy = (yb - ya) / ny, dz = (zb - za) / nz, o = [0, 0, 0];
  const pts = [], st = { vmax: 0, pmin: 1, Tmin: 1e9, rhmax: 0, Mmax: 0, cells: 0, cloud: 0, cellSize: Math.max(dx, dy, dz), dew: 0 };
  for (let a = 0; a < nx; a++) for (let b = 0; b < ny; b++) for (let c = 0; c < nz; c++) {
    const x = -xa + (a + .5) * dx, y = ya + (b + .5) * dy, z = za + (c + .5) * dz;
    if (f.isSolid(x, y, z)) continue;
    const sp = f.vel(x, y, z, o), th = thermo(sp, env); st.cells++;
    if (sp > st.vmax) st.vmax = sp; if (th.pr < st.pmin) st.pmin = th.pr; if (th.T < st.Tmin) st.Tmin = th.T;
    if (th.rh > st.rhmax) st.rhmax = th.rh; if (th.M > st.Mmax) st.Mmax = th.M;
    if (th.rh > 1) {
      st.cloud++; const d = Math.min(1, (th.rh - 1) * 1.2), cnt = Math.ceil(d * 3);
      for (let q = 0; q < cnt; q++) pts.push(x + (rnd() - .5) * dx, y + (rnd() - .5) * dy, z + (rnd() - .5) * dz, d * .9);
    }
  }
  if (pts.length > maxPts * 4) {
    const keep = maxPts * 4 / pts.length, out = [];
    for (let i = 0; i < pts.length; i += 4) if (rnd() < keep) out.push(pts[i], pts[i + 1], pts[i + 2], pts[i + 3]);
    pts.length = 0; for (const v of out) pts.push(v);
  }
  const e = env.RH / 100 * esat(env.Tc), ln = Math.log(e / 6.1094); st.dew = 243.04 * ln / (17.625 - ln);
  return { points: new Float32Array(pts), stats: st };
}

// Speed just outside the skin at each vertex (positions/normals in the model frame).
export function sampleSurface(f, pos, nrm) {
  const n = pos.length / 3, out = new Float32Array(n), o = [0, 0, 0], off = .12 * f.k;
  for (let i = 0; i < n; i++) {
    let x = pos[i * 3] + nrm[i * 3] * off, y = pos[i * 3 + 1] + nrm[i * 3 + 1] * off, z = pos[i * 3 + 2] + nrm[i * 3 + 2] * off;
    if (f.isSolid(x, y, z)) { x += nrm[i * 3] * off * 2; y += nrm[i * 3 + 1] * off * 2; z += nrm[i * 3 + 2] * off * 2; }
    out[i] = f.vel(x, y, z, o) / f.V;
  }
  return out;
}

// Cross-flow slice perpendicular to the body at station z: speed/V per cell, -1 inside the aircraft.
export function sampleSlice(f, z, res = 128) {
  const half = .5 * f.type.span, cy = f.yw, data = new Float32Array(res * res), o = [0, 0, 0];
  for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
    const x = -half + 2 * half * (i + .5) / res, y = cy - half + 2 * half * (j + .5) / res;
    data[j * res + i] = f.isSolid(x, y, z) ? -1 : f.vel(x, y, z, o) / f.V;
  }
  return { res, half, cy, z, data };
}
