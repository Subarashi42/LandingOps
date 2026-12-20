// DOM side of the app: controls, fleet picker, report panel, plan map, timeline profile, flow readouts.
import { planform } from '../core/aircraft.js';
import { RUNWAY } from '../core/analyzer.js';

const SL = {
  ac: [
    { k: 'mass', l: 'Gross mass (no fuel)', u: 'kg' },
    { k: 'fuelPct', l: 'Fuel load', u: '%' },
    { k: 'dL', l: 'Left wing damage', u: '%', dmg: 1 }, { k: 'dR', l: 'Right wing damage', u: '%', dmg: 1 },
    { k: 'dT', l: 'Tail damage', u: '%', dmg: 1 }, { k: 'dE', l: 'Engine damage', u: '%', dmg: 1 },
    { k: 'gear', l: 'Landing gear condition', u: '%', dmg: -1 },
  ],
  hangar: [
    { k: 'L', l: 'Length', u: 'm', min: 50, max: 600, step: 5 },
    { k: 'W', l: 'Width', u: 'm', min: 15, max: 120, step: 1 },
    { k: 'H', l: 'Height', u: 'm', min: 5, max: 40, step: 1 },
  ],
  runway: [
    { k: 'L', l: 'Runway length', u: 'm', min: 1500, max: 3600, step: 50 },
    { k: 'head', l: 'Headwind (− tailwind)', u: 'kt', min: -10, max: 30, step: 1 },
    { k: 'cross', l: 'Crosswind (+ from left)', u: 'kt', min: -35, max: 35, step: 1 },
  ],
};
export const fmt = n => Number(n).toLocaleString('en-US');
export const slider = (id, label) =>
  `<div class="sl"><div class="sl-h"><label for="${id}">${label}</label><output id="${id}_o" for="${id}"></output></div><input type="range" id="${id}"></div>`;
export const paintSlider = i => i.style.setProperty('--p', ((i.value - i.min) / (i.max - i.min) * 100) + '%');

export function buildControls(els, state, onChange) {
  els.ac.innerHTML = SL.ac.map(d => slider('s_' + d.k, d.l)).join('');
  els.hangar.innerHTML = SL.hangar.map(d => slider('h_' + d.k, d.l)).join('');
  els.runway.innerHTML = SL.runway.map(d => slider('r_' + d.k, d.l)).join('') +
    '<button id="r_cable" class="tog" type="button" aria-pressed="false">Arresting cables (BAK-12)</button>';
  const all = [...SL.ac.map(d => ({ ...d, t: 'ac', id: 's_' + d.k })), ...SL.hangar.map(d => ({ ...d, t: 'hangar', id: 'h_' + d.k })), ...SL.runway.map(d => ({ ...d, t: 'runway', id: 'r_' + d.k }))];
  const show = (d, i) => {
    const o = document.getElementById(i.id + '_o'), v = +i.value, sev = d.dmg > 0 ? v : 100 - v;
    o.textContent = `${v > 0 && (d.k === 'head' || d.k === 'cross') ? '+' : ''}${fmt(v)} ${d.u}`;
    o.dataset.lv = d.dmg ? (sev > 60 ? 'bad' : sev > 30 ? 'warn' : '') : '';
    paintSlider(i);
  };
  let timer = 0;
  for (const d of all) {
    const i = document.getElementById(d.id);
    i.oninput = () => {
      state[d.t][d.k] = +i.value; show(d, i);
      if (d.t !== 'ac') { clearTimeout(timer); timer = setTimeout(onChange, 90); } else onChange();
    };
  }
  const cb = document.getElementById('r_cable');
  cb.onclick = () => { state.runway.cable = !state.runway.cable; cb.classList.toggle('on', state.runway.cable); cb.setAttribute('aria-pressed', state.runway.cable); onChange(); };
  return {
    sync(type) {
      for (const d of all) {
        const i = document.getElementById(d.id), r = d.k === 'mass' ? type.mass : { min: d.min ?? 0, max: d.max ?? 100, step: d.step ?? 1 };
        i.min = r.min; i.max = r.max; i.step = r.step ?? 1; i.value = state[d.t][d.k]; show(d, i);
      }
      cb.classList.toggle('on', !!state.runway.cable); cb.setAttribute('aria-pressed', !!state.runway.cable);
      cb.disabled = !type.hook; cb.title = type.hook ? '' : 'This aircraft has no tailhook';
    },
  };
}

// Plan-form silhouette drawn from the same catalogue data the 3D model uses.
export function drawSilhouette(cv, type, color) {
  const dpr = devicePixelRatio || 1, w = cv.clientWidth || 90, h = cv.clientHeight || 38;
  cv.width = w * dpr; cv.height = h * dpr; const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const { polys, circles } = planform(type), sc = Math.min((w - 6) / type.length, (h - 4) / type.span), cx = w / 2, cy = h / 2, mid = (type.z0 + type.z1) / 2;
  const P = (side, along) => [cx + (along - mid) * sc, cy + side * sc];
  x.fillStyle = color;
  for (const poly of polys) { x.beginPath(); poly.forEach(([s, a], i) => { const [px, py] = P(s, a); i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.closePath(); x.fill(); }
  x.strokeStyle = color; x.globalAlpha = .4; for (const [s, a, r] of circles) { const [px, py] = P(s, a); x.beginPath(); x.arc(px, py, r * sc, 0, 7); x.stroke(); } x.globalAlpha = 1;
}

export function buildFleet(el, types, onPick) {
  const groups = [...new Set(types.map(t => t.group))];
  el.innerHTML = groups.map(gname => `<p class="fleet-h">${gname}</p><div class="fleet">${types.filter(t => t.group === gname).map(t =>
    `<button class="card" data-id="${t.id}" title="${t.name} · ${t.role}"><canvas></canvas><b>${t.short}</b><span>${t.name.replace(t.short, '').trim() || t.role}</span></button>`).join('')}</div>`).join('');
  const cards = [...el.querySelectorAll('.card')], byId = Object.fromEntries(types.map(t => [t.id, t]));
  const draw = () => cards.forEach(c => drawSilhouette(c.querySelector('canvas'), byId[c.dataset.id], c.classList.contains('on') ? '#8ae9f3' : '#8fa6ac'));
  el.onclick = e => { const c = e.target.closest('.card'); if (c) onPick(c.dataset.id); };
  new ResizeObserver(draw).observe(el);
  return { set(id) { cards.forEach(c => c.classList.toggle('on', c.dataset.id === id)); draw(); } };
}

export function specLine(t) {
  const s = t.spec;
  return `${fmt(s.length)} m long · ${fmt(s.span)} m span · ${fmt(s.height)} m tall · ${fmt(s.empty)} kg empty · ${s.engines}, ${s.thrust} · wing ${t.aero.S} m² · ` +
    `${t.approach.aoa}° approach AoA, ${t.approach.glide}° glide${t.approach.flare ? '' : ', no-flare (carrier) technique'}${t.hook ? ' · tailhook' : ''}`;
}

const VSUB = { CLEAR: 'Landing is within limits', MARGINAL: 'Proceed with caution', ABORT: 'Do not attempt this landing' };
const sentence = t => t.charAt(0) + t.slice(1).toLowerCase().replace(/\bbak-12\b/, 'BAK-12').replace(/\btdz\b/, 'TDZ');
const CRIT = /EXCEEDS|STRIKE|LOST|COLLAPSE|NEAR LIMIT|OVERRUN|BARRIER|EXCURSION|HARD LANDING|FLAMEOUT/;
export function renderReport(A, type, path, site) {
  const $ = id => document.getElementById(id), f = (v, d = 0) => fmt(Number(v.toFixed(d))), runway = site.kind === 'runway';
  $('verdict').dataset.v = A.verdict; $('vScore').textContent = A.score.toFixed(0); $('vText').textContent = sentence(A.verdict);
  $('vSub').textContent = `${VSUB[A.verdict]}. ${sentence(A.mode)} landing${A.power !== 'NORMAL' ? ', ' + A.power.toLowerCase() : ''}.`;
  $('ringVal').style.strokeDashoffset = 326.7 * (1 - A.score / 100);
  $('chipVerdict').textContent = A.verdict; $('chipVerdict').dataset.v = A.verdict;
  $('chipMode').textContent = `${A.mode} LANDING`; $('chipType').textContent = `${type.short} · ${runway ? 'Airfield runway' : 'Hangar bay'}`;
  const M = runway ? [
    ['Landing mass', f(A.mass), `kg · T/W ${A.tw.toFixed(2)}`], ['Approach speed', f(A.vapp), `kt · ${type.approach.aoa}° AoA`],
    ['Touchdown', f(A.td), `m · TDZ ${RUNWAY.tdz[0]}–${RUNWAY.tdz[1]} m`], ['Ground roll', f(A.rollout), A.cable ? `m · cable at ${f(A.cable.at)} m` : `m · stops at ${f(A.td + A.rollout)} m`],
    ['Sink rate', f(A.sink, 1), `m/s · gear limit ${f(A.sinkLim, 1)}`], ['Crosswind', f(Math.abs(A.cross)), `kt · crab ${f(Math.abs(A.crab), 1)}° · limit ${type.approach.xwind}`],
  ] : [
    ['Landing mass', f(A.mass), `kg · T/W ${A.tw.toFixed(2)}`], ['Approach speed', f(A.vapp), `kt · ${type.approach.aoa}° AoA`],
    ['Touchdown point', f(A.td), `m · window ${f(A.tdMin)}–${f(Math.max(A.tdMin, A.tdMax))} m`], ['Rollout', f(A.rollout), 'm with bay arrestor'],
    ['Lateral drift', f(A.drift, 1), `m · aim ${f(A.aim, 1)} m off centre`], ['Predicted path', f(path.duration, 1), path.events.impact ? 's · ends in impact' : 's · stops safely'],
  ];
  $('metrics').innerHTML = M.map(([l, v, u]) => `<div class="m"><small>${l}</small><b>${v}</b><i>${u}</i></div>`).join('');
  $('margins').innerHTML = A.margins.map(({ l, v, good, d, u }) => {
    if (!Number.isFinite(v)) return '';
    const s = v < 0 ? 'bad' : v < good * .5 ? 'warn' : '', w = v < 0 ? 100 : Math.max(3, Math.min(100, v / good * 100));
    return `<div class="mg" data-s="${s}"><div class="mg-h"><span>${l}</span><output>${v >= 0 ? '+' : ''}${fmt(Number(v.toFixed(d)))} ${u}</output></div><div class="bar"><i style="width:${w}%"></i></div></div>`;
  }).join('');
  $('hazards').innerHTML = A.hazards.map(h => `<li class="${h.level}${CRIT.test(h.text) ? ' crit' : ''}">${sentence(h.text)}</li>`).join('');
}

const C = { acc: '#4fd8e6', ink: '#e7eff1', dim: '#7d949a', warn: '#f0a94e', bad: '#f06a5d', line: 'rgba(160,205,212,.16)' };
function setup(cv) {
  const dpr = devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h); return [x, w, h];
}

// Top-down plan map. Entrance/threshold on the left. On a runway the width is exaggerated so it stays readable.
export function drawMap(cv, site, type, A, path, p) {
  const runway = site.kind === 'runway', s0 = runway ? -150 : 0, s1 = runway ? site.L + RUNWAY.overrun : site.L;
  const w0 = cv.clientWidth, pad = 1, top = 16, sc = (w0 - 2 * pad) / (s1 - s0), ex = runway ? Math.max(1, 34 / (site.W * sc)) : 1, Wd = site.W * sc * ex;
  const want = Math.round(Math.max(40, Wd) + top + 22) + 'px'; if (cv.style.height !== want) cv.style.height = want;
  const [x] = setup(cv), X = s => pad + (s - s0) * sc, Y = l => top + (l * ex + site.W / 2 * ex) * sc;
  x.fillStyle = runway ? 'rgba(200,205,200,.16)' : 'rgba(255,255,255,.03)'; x.fillRect(X(0), Y(-site.W / 2), site.L * sc, Wd);
  if (runway) {
    x.fillStyle = 'rgba(240,169,78,.1)'; x.fillRect(X(site.L), Y(-site.W / 2), RUNWAY.overrun * sc, Wd);
    x.fillStyle = 'rgba(255,255,255,.55)'; for (let s = 120; s < site.L - 120; s += 60) x.fillRect(X(s), Y(0) - .5, 36 * sc, 1);
    for (const s of [RUNWAY.aim]) for (const sg of [-1, 1]) x.fillRect(X(s), Y(sg * 13) - 1.5, 45 * sc, 3);
    if (site.cable) { x.strokeStyle = C.warn; for (const s of [RUNWAY.cableFromEnd, site.L - RUNWAY.cableFromEnd]) { x.beginPath(); x.moveTo(X(s) + .5, Y(-site.W / 2)); x.lineTo(X(s) + .5, Y(site.W / 2)); x.stroke(); } }
  } else {
    x.fillStyle = 'rgba(240,169,78,.12)';
    x.fillRect(X(0), Y(-site.W / 2), site.L * sc, (site.W / 2 - A.cw) * sc); x.fillRect(X(0), Y(A.cw), site.L * sc, (site.W / 2 - A.cw) * sc);
    x.save(); x.beginPath(); x.rect(X(site.L - 12), Y(-site.W / 2), 12 * sc, Wd); x.clip(); x.strokeStyle = 'rgba(240,169,78,.5)'; x.lineWidth = 1;
    for (let i = -site.W; i < 12 + site.W; i += 2.5) { x.beginPath(); x.moveTo(X(site.L - 12 + i), Y(-site.W / 2)); x.lineTo(X(site.L - 12 + i - site.W), Y(site.W / 2)); x.stroke(); }
    x.restore();
  }
  if (A.win >= 0 && A.cw > 0) { x.fillStyle = 'rgba(79,216,230,.12)'; x.strokeStyle = 'rgba(79,216,230,.55)'; x.setLineDash([3, 3]); x.fillRect(X(A.tdMin), Y(-A.cw), A.win * sc, 2 * A.cw * sc * ex); x.strokeRect(X(A.tdMin) + .5, Y(-A.cw) + .5, A.win * sc - 1, 2 * A.cw * sc * ex - 1); x.setLineDash([]); }
  x.strokeStyle = C.line; x.lineWidth = 1; x.strokeRect(X(0) + .5, Y(-site.W / 2) + .5, site.L * sc - 1, Wd - 1);
  const S = path.samples.filter(q => q.s >= s0);
  if (S.length > 1) {
    x.fillStyle = 'rgba(79,216,230,.1)'; x.beginPath();
    S.forEach((q, i) => (i ? x.lineTo(X(q.s), Y(q.x - q.spread)) : x.moveTo(X(q.s), Y(q.x - q.spread))));
    for (let i = S.length - 1; i >= 0; i--) x.lineTo(X(S[i].s), Y(S[i].x + S[i].spread));
    x.fill();
    x.strokeStyle = path.events.impact ? C.bad : C.ink; x.lineWidth = 1.25; x.beginPath();
    S.forEach((q, i) => (i ? x.lineTo(X(q.s), Y(q.x)) : x.moveTo(X(q.s), Y(q.x)))); x.stroke();
  }
  const A0 = path.samples, mark = (i, c) => { x.strokeStyle = c; x.lineWidth = 1.5; x.beginPath(); x.arc(X(A0[i].s), Y(A0[i].x), 3.5, 0, 7); x.stroke(); };
  mark(path.events.td, C.acc); mark(path.events.stop, path.events.impact ? C.bad : C.ink);
  if (p.s >= s0 - type.length / 2) {
    x.save(); x.translate(X(p.s), Y(p.x)); x.rotate(p.heading * Math.PI / 180); const k = Math.max(sc, 5 / type.length * (runway ? 1.6 : 1)); x.scale(k, k);
    const { polys } = planform(type), mid = (type.z0 + type.z1) / 2; x.fillStyle = C.acc;
    for (const poly of polys) { x.beginPath(); poly.forEach(([s2, a], i) => (i ? x.lineTo(a - mid, s2) : x.moveTo(a - mid, s2))); x.closePath(); x.fill(); }
    x.restore();
  }
  x.font = '500 10px Inter, sans-serif'; x.fillStyle = C.dim;
  x.textAlign = 'left'; x.fillText(runway ? 'Threshold 27' : 'Entrance', X(0), top - 5); x.textAlign = 'right'; x.fillText(runway ? 'Overrun' : 'Rear wall', X(s1), top - 5);
  const bl = runway ? 500 : 50, by = Y(site.W / 2) + 16; x.strokeStyle = C.dim; x.lineWidth = 1; x.beginPath(); x.moveTo(X(s0), by - 4.5); x.lineTo(X(s0 + bl), by - 4.5); x.moveTo(X(s0) + .5, by - 8); x.lineTo(X(s0) + .5, by - 1); x.moveTo(X(s0 + bl) - .5, by - 8); x.lineTo(X(s0 + bl) - .5, by - 1); x.stroke();
  x.textAlign = 'left'; x.fillText(`${bl} m`, X(s0 + bl) + 6, by - 1); x.textAlign = 'right';
  x.fillText(runway ? `${fmt(site.L)} × ${site.W} m · width ×${ex.toFixed(0)}` : `${site.L} × ${site.W} × ${site.H} m`, X(s1), by - 1);
}

// Timeline: altitude (filled) and speed (dashed) over the predicted landing, with touchdown and playhead.
export function drawProfile(cv, path, t) {
  const [x, w, h] = setup(cv), S = path.samples, T = path.duration, pt = 10, pb = 15;
  const amax = Math.max(1, ...S.map(s => s.alt)), vmax = Math.max(1, ...S.map(s => s.v));
  const X = tt => tt / T * w, Ya = a => h - pb - a / amax * (h - pt - pb), Yv = v => h - pb - v / vmax * (h - pt - pb);
  const td = S[path.events.td].t;
  x.fillStyle = 'rgba(255,255,255,.025)'; x.beginPath(); x.roundRect(0, pt - 4, w, h - pt - pb + 4, 6); x.fill();
  const g = x.createLinearGradient(0, pt, 0, h - pb); g.addColorStop(0, 'rgba(79,216,230,.28)'); g.addColorStop(1, 'rgba(79,216,230,0)');
  x.fillStyle = g; x.beginPath(); x.moveTo(0, h - pb); S.forEach(s => x.lineTo(X(s.t), Ya(s.alt))); x.lineTo(w, h - pb); x.fill();
  x.strokeStyle = C.acc; x.lineWidth = 1.25; x.beginPath(); S.forEach((s, i) => (i ? x.lineTo(X(s.t), Ya(s.alt)) : x.moveTo(X(s.t), Ya(s.alt)))); x.stroke();
  x.strokeStyle = 'rgba(231,239,241,.45)'; x.lineWidth = 1; x.setLineDash([3, 3]); x.beginPath(); S.forEach((s, i) => (i ? x.lineTo(X(s.t), Yv(s.v)) : x.moveTo(X(s.t), Yv(s.v)))); x.stroke(); x.setLineDash([]);
  x.strokeStyle = 'rgba(255,255,255,.16)'; x.beginPath(); x.moveTo(X(td) + .5, pt - 4); x.lineTo(X(td) + .5, h - pb); x.stroke();
  if (path.events.cable >= 0) { x.fillStyle = C.warn; x.fillRect(X(S[path.events.cable].t) - 1, pt - 4, 2, h - pt - pb + 4); }
  if (path.events.impact) { const ti = S[path.events.stop].t; x.fillStyle = C.bad; x.fillRect(X(ti) - 1, pt - 4, 2, h - pt - pb + 4); }
  x.font = '500 10px Inter, sans-serif'; x.fillStyle = C.dim; x.textAlign = 'left';
  x.fillText('Approach', 0, h - 2); if (X(td) > 64) x.fillText('Touchdown', Math.min(X(td) + 4, w - 58), h - 2);
  x.textAlign = 'right'; x.fillStyle = 'rgba(231,239,241,.6)'; x.fillText('- - Speed', w - 4, pt + 7); x.fillStyle = C.acc; x.fillText('— Altitude', w - 66, pt + 7);
  const px = Math.round(X(Math.min(t, T))); x.fillStyle = '#fff'; x.fillRect(px - 1, pt - 6, 2, h - pt - pb + 6);
  x.beginPath(); x.arc(px, pt - 6, 3.5, 0, 7); x.fill();
}

export function renderChain(s, V) {
  const pct = (a, b) => `${a >= b ? '+' : ''}${((a / b - 1) * 100).toFixed(0)}%`, cloud = s.cloud > 0;
  const steps = [
    ['Fast air', `${s.vmax.toFixed(0)} m/s`, `Mach ${s.Mmax.toFixed(2)} · ${pct(s.vmax, V)} over free stream`],
    ['Low pressure', `${(s.pmin * 101.325).toFixed(1)} kPa`, `${pct(s.pmin, 1)} vs ambient`],
    ['Cold air', `${s.Tmin.toFixed(1)} °C`, `Free-stream dew point ${s.dew.toFixed(1)} °C`],
    cloud ? ['Cloud forms', `${(s.rhmax * 100).toFixed(0)}% RH`, `${(100 * s.cloud / s.cells).toFixed(1)}% of sampled air condenses`]
      : ['No cloud', `${(s.rhmax * 100).toFixed(0)}% RH`, 'Air never cools below its dew point'],
  ];
  return steps.map(([e, b, sm], i) => `<div class="step${i === 3 && cloud ? ' hot' : ''}"><span class="num">${i + 1}</span><div><em>${e}</em><b>${b}</b><small>${sm}</small></div></div>`).join('');
}

export function renderAero(r, type, mass) {
  const q = .5 * 1.225 * r.V * r.V, lift = r.CL * q * type.aero.S / 1000, wt = mass * 9.81 / 1000;
  const state = r.stall <= 0 ? 'Attached' : r.stall < .5 ? 'Separating at the trailing edge' : 'Stalled: separated over most of the wing';
  const rows = [
    ['Lift coefficient', r.CL.toFixed(2)], ['Lift', `${fmt(Math.round(lift))} kN · ${(lift / wt).toFixed(1)} × weight`],
    ['Wing flow', state], ['Stall AoA', `${type.aero.stall}°`],
    ['Vortices', `Wingtip pair${r.lex ? `, LEX pair${r.lexBurst > .5 ? ' (burst)' : ''}` : ''}`],
  ];
  return rows.map(([a, b]) => `<div class="kv"><span>${a}</span><b>${b}</b></div>`).join('');
}
