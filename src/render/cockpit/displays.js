// Live cockpit instruments. Every screen and dial is drawn from the running simulation onto one shared
// canvas atlas (one texture upload per refresh, ~12 Hz). x = 2D context already translated to the page
// origin and clipped; w, h = page size in pixels; s = state from instrumentState() in main.js.
import * as THREE from 'three';
import { planform } from '../../core/aircraft.js';
import { pack, canvas } from './kit.js';

const D2R = Math.PI / 180, G = '#39f07a', C = '#4fe3f2', W = '#eef4f2', Y = '#ffd23c', M = '#ff62dc', R = '#ff4a3c', DIM = '#5d7a70';
const font = (x, px, bold = 600) => { x.font = `${bold} ${Math.max(5, px).toFixed(1)}px "IBM Plex Mono", ui-monospace, Menlo, monospace`; };
const txt = (x, t, px, py, size, col = G, al = 'center') => { font(x, size); x.fillStyle = col; x.textAlign = al; x.textBaseline = 'middle'; x.fillText(t, px, py); };
const line = (x, pts, col, lw = 1.5) => { x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); };
const bg = (x, w, h, c = '#020504') => { x.fillStyle = c; x.fillRect(0, 0, w, h); };
const hdg3 = v => String(Math.round(((v % 360) + 360) % 360) % 360).padStart(3, '0');
const frac = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));

function horizon(x, w, h, s, ppd, cx = w / 2, cy = h / 2, sky = '#2f78c4', gnd = '#7b4f2a') {
  x.save(); x.translate(cx, cy); x.rotate(-s.roll * D2R); const y = s.pitch * ppd, B = 2 * (w + h);
  x.fillStyle = sky; x.fillRect(-B, -B, 2 * B, B + y); x.fillStyle = gnd; x.fillRect(-B, y, 2 * B, B); line(x, [[-B, y], [B, y]], '#fff', 1.5);
  for (let p = -30; p <= 30; p += 5) { if (!p) continue; const yy = (s.pitch - p) * ppd, hw = (p % 10 ? .09 : .17) * w; if (Math.abs(yy) > h) continue; line(x, [[-hw, yy], [hw, yy]], '#fff', 1); if (p % 10 === 0) txt(x, Math.abs(p), hw + w * .05, yy, w * .045, '#fff'); }
  x.restore();
}
const wingsBug = (x, cx, cy, r, col = Y) => { line(x, [[cx - r, cy], [cx - r * .35, cy], [cx - r * .35, cy + r * .14]], col, 2.5); line(x, [[cx + r, cy], [cx + r * .35, cy], [cx + r * .35, cy + r * .14]], col, 2.5); x.fillStyle = col; x.fillRect(cx - 2, cy - 2, 4, 4); };
function tape(x, px, py, w, h, v, step, span, left, col = W, fmt = n => n) {
  x.save(); x.beginPath(); x.rect(px, py, w, h); x.clip(); x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(px, py, w, h);
  const k = h / span, c0 = py + h / 2; for (let n = Math.floor((v - span / 2) / step) * step; n <= v + span / 2; n += step) { const y = c0 - (n - v) * k, e = left ? px + w : px; line(x, [[e, y], [e + (left ? -1 : 1) * w * .18, y]], col, 1); if (n >= 0 || !left) txt(x, fmt(n), left ? px + w * .74 : px + w * .26, y, w * .25, col, left ? 'right' : 'left'); }
  x.restore(); const bh = w * .42; x.fillStyle = '#000'; x.strokeStyle = col; x.lineWidth = 1.2; x.fillRect(px, c0 - bh / 2, w, bh); x.strokeRect(px, c0 - bh / 2, w, bh); txt(x, fmt(Math.round(v)), px + w / 2, c0, w * .34, col);
}
function silhouette(x, type, cx, cy, size, s) {                          // the aircraft's own planform, coloured by damage
  const { polys } = planform(type), k = size / Math.max(type.length, type.span), mid = (type.z0 + type.z1) / 2, lv = d => (d > 60 ? R : d > 30 ? Y : d > 5 ? '#b9e35a' : G), wz = type.model.wing.pts, tz = type.model.stab.pts[0][1];
  const reg = [[-9e3, 9e3, -9e3, 9e3, G], [-9e3, -type.model.wing.pts[0][0], tz, wz[0][1], lv(s.dmg.dR)], [type.model.wing.pts[0][0], 9e3, tz, wz[0][1], lv(s.dmg.dL)], [-9e3, 9e3, -9e3, tz, lv(Math.max(s.dmg.dT, s.dmg.dE * .6))]];
  x.save(); x.translate(cx, cy); x.scale(-k, -k); x.translate(0, -mid);
  for (const [a, b, c, d, col] of reg) { x.save(); x.beginPath(); x.rect(a, c, b - a, d - c); x.clip(); x.strokeStyle = col; x.fillStyle = col === G ? 'rgba(57,240,122,.14)' : col + '66'; x.lineWidth = 1.4 / k; for (const q of polys) { x.beginPath(); q.forEach(([u, v], i) => (i ? x.lineTo(u, v) : x.moveTo(u, v))); x.closePath(); x.fill(); x.stroke(); } x.restore(); }
  x.restore();
}
const wheelsBox = (x, px, py, w, s) => { const bad = s.gear < 25, warn = s.gear < 50, col = bad ? R : warn ? Y : G; x.strokeStyle = col; x.lineWidth = 1.5; x.strokeRect(px, py, w, w * .34); txt(x, bad ? 'GEAR UNSAFE' : 'GEAR DOWN', px + w / 2, py + w * .18, w * .125, col); };

export const PAGES = {
  pfd(x, w, h, s) {                                                      // glass primary flight display
    horizon(x, w, h, s, h / 46); const tw = w * .2;
    tape(x, w * .02, h * .14, tw, h * .66, s.ias, 10, 70, true); tape(x, w * .98 - tw, h * .14, tw, h * .66, s.alt, 100, 700, false);
    wingsBug(x, w / 2, h / 2, w * .2); x.beginPath(); x.strokeStyle = G; x.lineWidth = 2; const fy = h / 2 + s.aoa * h / 46, fx = w / 2 + s.drift * h / 46; x.arc(fx, fy, w * .022, 0, 7); x.moveTo(fx - w * .022, fy); x.lineTo(fx - w * .06, fy); x.moveTo(fx + w * .022, fy); x.lineTo(fx + w * .06, fy); x.stroke();
    x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(0, 0, w, h * .1); txt(x, s.phase === 'APPROACH' ? (s.runway ? 'ILS 27' : 'BAY 07') : s.phase, w * .04, h * .052, h * .055, G, 'left'); txt(x, `α ${s.aoa.toFixed(1)}`, w * .96, h * .052, h * .055, Math.abs(s.aoa - s.aoaRef) < 1.5 ? G : Y, 'right');
    x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(0, h * .88, w, h * .12); txt(x, `HDG ${hdg3(s.hdg)}`, w / 2, h * .94, h * .06, W); txt(x, `${Math.round(s.vs / 10) * 10}`, w * .97, h * .94, h * .052, W, 'right'); txt(x, `GS ${Math.round(s.gs)}`, w * .03, h * .94, h * .052, M, 'left');
  },
  nd(x, w, h, s) {                                                       // moving map: the real landing site, heading up
    bg(x, w, h, '#03100e'); const cx = w / 2, cy = h * .74, rng = s.runway ? Math.max(500, Math.min(4000, Math.abs(s.L * .5 - s.s) * 1.25 + 300)) : Math.max(120, Math.abs(s.s) + s.L * .7), k = h * .66 / rng;
    x.strokeStyle = 'rgba(80,190,170,.35)'; x.lineWidth = 1; for (const f of [.5, 1]) { x.beginPath(); x.arc(cx, cy, h * .66 * f, Math.PI, 2 * Math.PI); x.stroke(); }
    x.save(); x.translate(cx, cy); x.rotate(-(s.trk || 0) * D2R); x.scale(k, k); x.translate(-s.x, s.s);
    x.fillStyle = s.runway ? '#8b9590' : 'rgba(240,169,78,.3)'; const Wd = Math.max(s.W, 5 / k); x.fillRect(-Wd / 2, -s.L, Wd, s.L); x.setLineDash([60, 40]); line(x, [[0, 0], [0, 6000]], M, 2 / k); x.setLineDash([]); line(x, [[0, -s.L], [0, 0]], '#fff', 1 / k);
    if (s.stop) { x.strokeStyle = C; x.lineWidth = 2 / k; x.beginPath(); x.arc(0, -s.stop, 6 / k, 0, 7); x.stroke(); }
    x.restore();
    line(x, [[cx, cy - h * .045], [cx - h * .03, cy + h * .03], [cx, cy + h * .012], [cx + h * .03, cy + h * .03], [cx, cy - h * .045]], W, 2);
    txt(x, hdg3(s.hdg), cx, h * .05, h * .07, W); txt(x, `${(rng / 1852).toFixed(1)} NM`, w * .03, h * .94, h * .05, C, 'left'); txt(x, s.runway ? 'RWY 27' : 'BAY 07', w * .97, h * .94, h * .05, M, 'right');
    txt(x, `WIND ${Math.round(s.head)}/${Math.round(s.cross)}`, w * .03, h * .05, h * .045, G, 'left'); txt(x, `GS ${Math.round(s.gs)}`, w * .97, h * .05, h * .045, G, 'right');
  },
  eng(x, w, h, s) {                                                      // engine page: one column per engine
    bg(x, w, h); txt(x, 'ENGINE', w / 2, h * .06, h * .06, W); const n = s.eng.length, rows = [['RPM %', 'rpm', 110, 103], ['EGT °C', 'egt', 1100, 980], ['FF kg/h', 'ff', 5000, 9e9], ['NOZ %', 'noz', 100, 9e9]];
    rows.forEach(([l, k, mx, red], i) => { const y = h * (.16 + i * .2); txt(x, l, w * .03, y, h * .05, DIM, 'left');
      s.eng.forEach((e, j) => { const bx = w * (.3 + .68 * j / n), bw = w * .68 / n - w * .03, v = e[k], col = v > red || (k === 'rpm' && v < 55) ? R : G; x.fillStyle = '#12261b'; x.fillRect(bx, y + h * .035, bw, h * .055); x.fillStyle = col; x.fillRect(bx, y + h * .035, bw * frac(v, 0, mx), h * .055); txt(x, Math.round(v), bx + bw, y - h * .005, h * .058, col, 'right'); }); });
    txt(x, `FUEL ${Math.round(s.fuel)} kg`, w / 2, h * .95, h * .06, s.fuel < s.fuelMax * .12 ? Y : C);
  },
  fcs(x, w, h, s, t) {                                                   // aircraft status: own planform with damage
    bg(x, w, h); txt(x, 'STATUS', w / 2, h * .06, h * .06, W); silhouette(x, t, w / 2, h * .5, Math.min(w, h) * .74, s); txt(x, `L ${100 - s.dmg.dL}%`, w * .04, h * .2, h * .052, G, 'left'); txt(x, `R ${100 - s.dmg.dR}%`, w * .96, h * .2, h * .052, G, 'right'); wheelsBox(x, w * .29, h * .86, w * .42, s);
  },
  radar(x, w, h, s) {                                                    // air-to-ground ranging to the threshold
    bg(x, w, h, '#010602'); x.strokeStyle = 'rgba(57,240,122,.55)'; x.lineWidth = 1.2; x.strokeRect(w * .08, h * .1, w * .84, h * .8);
    for (let i = 1; i < 4; i++) { line(x, [[w * .08, h * (.1 + .2 * i)], [w * .12, h * (.1 + .2 * i)]], G, 1.2); line(x, [[w * .88, h * (.1 + .2 * i)], [w * .92, h * (.1 + .2 * i)]], G, 1.2); line(x, [[w * (.08 + .21 * i), h * .9], [w * (.08 + .21 * i), h * .87]], G, 1.2); }
    const d = Math.max(0, -s.s) / 1852, y = h * (.9 - .8 * frac(d, 0, 1)), sw = w * (.5 + .4 * Math.sin(s.t * 1.7)); line(x, [[sw, h * .9], [sw, h * .84]], G, 2);
    if (s.s < 0) { x.fillStyle = G; x.fillRect(w / 2 - w * .03 - s.x * .4, y - 3, w * .06, 6); } x.save(); x.translate(w / 2, h / 2); x.rotate(-s.roll * D2R); const hy = s.pitch * h * .012; line(x, [[-w * .25, hy], [-w * .07, hy]], G, 1.5); line(x, [[w * .07, hy], [w * .25, hy]], G, 1.5); x.restore();
    txt(x, `${d.toFixed(1)} NM`, w * .9, h * .05, h * .05, G, 'right'); txt(x, 'LDG', w * .1, h * .05, h * .05, G, 'left'); txt(x, `${Math.round(s.ias)} ${hdg3(s.hdg)} ${Math.round(s.alt)}`, w / 2, h * .95, h * .05, G);
  },
  rwr(x, w, h) { bg(x, w, h, '#010501'); x.strokeStyle = 'rgba(57,240,122,.7)'; x.lineWidth = 1.3; for (const f of [.16, .3, .43]) { x.beginPath(); x.arc(w / 2, h / 2, w * f, 0, 7); x.stroke(); } for (let a = 0; a < 12; a++) { const c = Math.cos(a * D2R * 30), q = Math.sin(a * D2R * 30); line(x, [[w / 2 + c * w * .43, h / 2 + q * w * .43], [w / 2 + c * w * .47, h / 2 + q * w * .47]], G, 1.3); } line(x, [[w * .46, h / 2], [w * .54, h / 2]], G, 1.3); line(x, [[w / 2, h * .46], [w / 2, h * .54]], G, 1.3); },
  ded(x, w, h, s) { bg(x, w, h, '#03110a'); const z = h * .19; txt(x, `${s.runway ? 'ILS 109.3' : 'BAY 07'}  ${s.phase === 'APPROACH' ? 'CMD STRG' : s.phase}`, w * .04, h * .16, z, G, 'left'); txt(x, `HDG ${hdg3(s.hdg)}  GS ${Math.round(s.gs)}`, w * .04, h * .4, z, G, 'left'); txt(x, `AOA ${s.aoa.toFixed(1)}  REF ${s.aoaRef}`, w * .04, h * .64, z, G, 'left'); txt(x, `BINGO ${Math.round(s.fuelMax * .12)}`, w * .04, h * .87, z, G, 'left'); },
  ufc(x, w, h, s) { bg(x, w, h, '#03110c'); txt(x, s.runway ? 'ILS' : 'BAY', w * .06, h * .14, h * .12, C, 'left'); txt(x, '109.30', w * .94, h * .14, h * .12, G, 'right'); const k = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', 'ENT']; k.forEach((c, i) => { const bx = w * (.06 + .3 * (i % 3)), by = h * (.28 + .175 * (i / 3 | 0)); x.strokeStyle = 'rgba(79,227,242,.6)'; x.lineWidth = 1.2; x.strokeRect(bx, by, w * .27, h * .15); txt(x, c, bx + w * .135, by + h * .08, h * .085, W); }); },
  efd(x, w, h, s) { bg(x, w, h); const z = h * .15, n = s.eng.length; [['N2', 'rpm'], ['EGT', 'egt'], ['FF', 'ff'], ['NOZ', 'noz']].forEach(([l, k], i) => { const y = h * (.14 + i * .19); txt(x, l, w / 2, y, z * .8, W); s.eng.forEach((e, j) => txt(x, Math.round(e[k]), n === 1 ? w * .9 : w * (j ? .94 : .06), y, z, k === 'rpm' && e.rpm < 55 ? R : G, n === 1 || j ? 'right' : 'left')); }); txt(x, `FUEL ${Math.round(s.fuel)}`, w / 2, h * .91, z, C); },
  caution(x, w, h, s) { bg(x, w, h, '#0a0b0a'); const a = [['ENGINE', s.dmg.dE > 30], ['HYD', s.dmg.dT > 40], ['FLT CONT', Math.max(s.dmg.dL, s.dmg.dR) > 30], ['GEAR', s.gear < 50], ['FUEL LOW', s.fuel < s.fuelMax * .12], ['HOOK', s.cable], ['ANTI SKID', s.gear < 35], ['NWS', s.phase === 'ROLLOUT' && s.gs < 60]]; a.forEach(([l, on], i) => { const bx = w * (.03 + .49 * (i % 2)), by = h * (.03 + .24 * (i / 2 | 0)); x.fillStyle = on ? '#4a3200' : '#141614'; x.fillRect(bx, by, w * .45, h * .21); txt(x, l, bx + w * .225, by + h * .11, Math.min(h * .12, w * .075), on ? Y : '#33392f'); }); },
  aoaix(x, w, h, s) { bg(x, w, h, '#0b0c0b'); const e = s.aoa - s.aoaRef, on = [e > 1, Math.abs(e) <= 2, e < -1], cx = w / 2, r = w * .28; const v = (cy, d, c) => line(x, [[cx - r, cy - d * r * .6], [cx, cy + d * r * .6], [cx + r, cy - d * r * .6]], c, w * .16); v(h * .2, 1, on[0] ? R : '#2a1513'); x.strokeStyle = on[1] ? G : '#13281b'; x.lineWidth = w * .15; x.beginPath(); x.arc(cx, h / 2, r * .8, 0, 7); x.stroke(); v(h * .8, -1, on[2] ? Y : '#2b2612'); },
  gearlt(x, w, h, s) { bg(x, w, h, '#0b0c0b'); const c = s.gear < 25 ? R : G; for (const [a, b] of [[.5, .27], [.25, .72], [.75, .72]]) { x.fillStyle = c; x.beginPath(); x.arc(w * a, h * b, w * .13, 0, 7); x.fill(); } },
  // F-35 panoramic display: one surface split into portals, each fed by the same pages
  pcd(x, w, h, s, t) { bg(x, w, h); const b = h * .09, sub = (k, px, pw) => { x.save(); x.translate(px, b); x.beginPath(); x.rect(0, 0, pw, h - b); x.clip(); PAGES[k](x, pw, h - b, s, t); x.restore(); line(x, [[px + pw, b], [px + pw, h]], '#24443c', 2); };
    sub('fcs', 0, w * .23); sub('nd', w * .23, w * .31); sub('pfd', w * .54, w * .26); sub('eng', w * .8, w * .2); x.fillStyle = '#06110f'; x.fillRect(0, 0, w, b);
    txt(x, `FUEL ${Math.round(s.fuel)}`, w * .01, b / 2, b * .6, C, 'left'); txt(x, `ENG ${Math.round(s.eng[0].rpm)}%`, w * .17, b / 2, b * .6, G, 'left'); txt(x, s.gear < 25 ? 'GEAR UNSAFE' : 'GEAR DN', w * .31, b / 2, b * .6, s.gear < 25 ? R : G, 'left'); txt(x, s.phase, w * .52, b / 2, b * .6, W); txt(x, `${Math.round(s.ias)} KT  ${Math.round(s.alt)} FT  ${hdg3(s.hdg)}°`, w * .99, b / 2, b * .6, W, 'right'); },
  eicas(x, w, h, s) { bg(x, w, h); const n = s.eng.length; s.eng.forEach((e, j) => { [['rpm', 110, '%', .22], ['egt', 1100, '°C', .52]].forEach(([k, mx, u, fy]) => { const cx = w * (j + .5) / n, r = Math.min(w / n * .4, h * .12), a = -.75 * Math.PI * 1.1 + 1.65 * Math.PI * frac(e[k], 0, mx), col = k === 'rpm' && e.rpm < 55 ? R : G; x.strokeStyle = '#3a4f48'; x.lineWidth = 3; x.beginPath(); x.arc(cx, h * fy, r, Math.PI * .7, Math.PI * 2.3); x.stroke(); x.strokeStyle = col; x.beginPath(); x.arc(cx, h * fy, r, Math.PI * .7, Math.PI * .7 + 1.6 * Math.PI * frac(e[k], 0, mx)); x.stroke(); void a; txt(x, Math.round(e[k]), cx, h * fy, r * .6, col); txt(x, u, cx, h * fy + r * .7, r * .4, DIM); }); txt(x, j + 1, w * (j + .5) / n, h * .06, h * .05, W); }); txt(x, `FUEL ${Math.round(s.fuel)} kg`, w / 2, h * .73, h * .055, C); txt(x, s.phase === 'APPROACH' ? 'FLAPS FULL' : 'REVERSE', w * .04, h * .83, h * .045, G, 'left'); txt(x, s.gear < 25 ? 'GEAR UNSAFE' : 'GEAR DOWN ×3', w * .04, h * .91, h * .045, s.gear < 25 ? R : G, 'left'); },
  rotor(x, w, h, s) { bg(x, w, h); txt(x, 'ROTOR / TORQUE', w / 2, h * .07, h * .06, W); s.eng.forEach((e, j) => { const bx = w * (.2 + .4 * j); for (const [k, dx, mx] of [['rpm', 0, 110], ['noz', w * .13, 100]]) { x.fillStyle = '#12261b'; x.fillRect(bx + dx, h * .16, w * .09, h * .6); const f = frac(e[k], 0, mx); x.fillStyle = e.rpm < 55 ? R : G; x.fillRect(bx + dx, h * (.76 - .6 * f), w * .09, h * .6 * f); } txt(x, j ? 'R' : 'L', bx + w * .11, h * .82, h * .06, W); }); txt(x, `NACELLE ${s.vertical || s.gs < 25 ? 90 : 75}°`, w / 2, h * .92, h * .06, C); },
  cdu(x, w, h, s) { bg(x, w, h, '#02090a'); const z = h * .085; [['PERF LANDING', W], [`VREF  ${Math.round(s.vapp)} KT`, G], [`LDW   ${Math.round(s.mass)} KG`, G], [`WIND  ${Math.round(s.head)}H ${Math.round(Math.abs(s.cross))}X`, G], [`DIST  ${Math.round(s.L)} M`, C], [`STOP  ${Math.round(s.stop)} M`, C]].forEach(([t, c], i) => txt(x, t, w * .05, h * (.1 + i * .16), z, c, 'left')); },
  // round instruments
  adi(x, w, h, s) { x.save(); x.beginPath(); x.arc(w / 2, h / 2, w * .44, 0, 7); x.clip(); horizon(x, w, h, s, h / 70, w / 2, h / 2, '#6f93ad', '#2a2320'); x.restore(); wingsBug(x, w / 2, h / 2, w * .24, '#ffb02e'); line(x, [[w / 2 - s.loc * w * .08, h * .22], [w / 2 - s.loc * w * .08, h * .78]], Y, 1.6); line(x, [[w * .22, h / 2 + s.gsDev * h * .12], [w * .78, h / 2 + s.gsDev * h * .12]], Y, 1.6); },
  hsi(x, w, h, s) { bg(x, w, h, '#060707'); x.save(); x.translate(w / 2, h / 2); x.rotate(-s.hdg * D2R); for (let a = 0; a < 360; a += 10) { x.save(); x.rotate(a * D2R); line(x, [[0, -w * .44], [0, -w * (a % 30 ? .4 : .37)]], W, 1.2); if (a % 30 === 0) { x.translate(0, -w * .31); txt(x, a % 90 ? a / 10 : 'NESW'[a / 90], 0, 0, w * .085, W); } x.restore(); } x.rotate(s.course * D2R); line(x, [[0, -w * .24], [0, -w * .12]], Y, 2.5); line(x, [[0, w * .12], [0, w * .24]], Y, 2.5); line(x, [[-s.loc * w * .07, -w * .1], [-s.loc * w * .07, w * .1]], Y, 2.5); x.restore(); line(x, [[w / 2, h * .4], [w / 2, h * .6]], '#ffb02e', 2); line(x, [[w * .42, h * .48], [w * .58, h * .48]], '#ffb02e', 2); },
};
// Round dial: kind -> [label, state -> value, min, max, major, number format, red line]
const dial = (label, get, min, max, major, fmt = v => v, red = null) => ({ label, get, min, max, major, fmt, red });
const DIALS = {
  asi: dial('KIAS', s => s.ias, 0, 400, 50, v => v / 10), alt: dial('ALT', s => ((s.alt % 1000) + 1000) % 1000, 0, 1000, 100, v => v / 100), vvi: dial('VVI', s => s.vs / 1000, -6, 6, 2, v => Math.abs(v)),
  aoa: dial('AOA', s => s.aoa, 0, 30, 5), g: dial('G', () => 1, -2, 10, 2), clock: dial('', s => (s.t / 5) % 12, 0, 12, 1, v => v || 12),
  hyd: dial('HYD', s => 3 - s.dmg.dT / 50, 0, 4, 1), press: dial('CABIN', () => 1, 0, 5, 1),
  fuel: dial('FUEL', s => s.fuel / 1000, 0, 10, 2), rrpm: dial('NR', s => Math.max(...s.eng.map(e => e.rpm)), 0, 120, 20, v => v, 105),
};
for (const i of [0, 1, 2, 3]) Object.assign(DIALS, { ['rpm' + i]: dial('RPM', s => s.eng[i]?.rpm ?? 0, 0, 110, 20, v => v, 103), ['egt' + i]: dial('FTIT', s => (s.eng[i]?.egt ?? 0) / 100, 0, 12, 2, v => v, 10), ['ff' + i]: dial('FF', s => (s.eng[i]?.ff ?? 0) / 1000, 0, 6, 1), ['noz' + i]: dial('NOZ', s => s.eng[i]?.noz ?? 0, 0, 100, 20), ['oil' + i]: dial('OIL', s => (s.eng[i]?.rpm ?? 0) * .5, 0, 100, 20) });
function drawDial(x, w, h, s, d) {
  const c = w / 2, r = w * .46, A = f => (-225 + 270 * f) * D2R, full = d === DIALS.alt || d === DIALS.clock, a = full ? f => (-90 + 360 * f) * D2R : A;
  x.fillStyle = '#070808'; x.beginPath(); x.arc(c, c, w * .5, 0, 7); x.fill(); const n = Math.round((d.max - d.min) / d.major);
  for (let i = 0; i <= n * 5; i++) { if (full && i === n * 5) break; const q = a(i / (n * 5)), l = i % 5 ? .9 : .8; line(x, [[c + Math.cos(q) * r, c + Math.sin(q) * r], [c + Math.cos(q) * r * l, c + Math.sin(q) * r * l]], W, i % 5 ? .8 : 1.6); if (i % 5 === 0 && !(full && i === n * 5)) txt(x, d.fmt(Math.round((d.min + i / 5 * d.major) * 10) / 10), c + Math.cos(q) * r * .62, c + Math.sin(q) * r * .62, w * .12, W); }
  if (d.red !== null) { x.strokeStyle = R; x.lineWidth = w * .035; x.beginPath(); x.arc(c, c, r * .96, a(frac(d.red, d.min, d.max)), a(1)); x.stroke(); }
  txt(x, d.label, c, c + (full ? w * .18 : w * .27), w * .085, '#b8c2bf'); if (d === DIALS.alt) txt(x, String(Math.max(0, Math.round(s.alt))).padStart(5, '0'), c, c - w * .16, w * .12, W);
  const q = a(frac(d.get(s), d.min, d.max)); line(x, [[c - Math.cos(q) * r * .18, c - Math.sin(q) * r * .18], [c + Math.cos(q) * r * .82, c + Math.sin(q) * r * .82]], '#fff', Math.max(1.6, w * .03)); x.fillStyle = '#23282a'; x.beginPath(); x.arc(c, c, w * .06, 0, 7); x.fill();
}

export class Screens {
  constructor(type, items, size = 1024) {                                // items: [{ kind, w, h }] in metres
    this.type = type; this.size = size; this.cv = canvas(size); this.x = this.cv.getContext('2d'); this.items = items;
    this.at = pack(items, size, 2600).at; this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8; this.tex.generateMipmaps = true; this.last = -1e9;
  }
  draw(s, now, every = 80) {
    if (now - this.last < every) return; this.last = now; const x = this.x;
    for (const it of this.items) {
      const r = this.at.get(it); x.save(); x.beginPath(); x.rect(r.x, r.y, r.w, r.h); x.clip(); x.translate(r.x, r.y);
      if (PAGES[it.kind]) { if (it.round) bg(x, r.w, r.h, '#070808'); PAGES[it.kind](x, r.w, r.h, s, this.type); } else drawDial(x, r.w, r.h, s, DIALS[it.kind]);
      x.restore();
    }
    this.tex.needsUpdate = true;
  }
}
export const hasPage = k => !!(PAGES[k] || DIALS[k]);
