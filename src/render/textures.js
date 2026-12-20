// Procedural canvas textures (no image files needed).
import * as THREE from 'three';

const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const T = c => {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
};
const memo = {};
const once = (k, f) => memo[k] || (memo[k] = f());
// Repeated copies are cached: cloning a texture per rebuild re-uploads it to the GPU every time.
const tileMemo = new Map();
export const tiled = (t, rx, ry) => {
  const k = `${t.uuid}|${rx.toFixed(4)}|${ry.toFixed(4)}`;
  if (!tileMemo.has(k)) { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; tileMemo.set(k, c); }
  return tileMemo.get(k);
};

// Riveted aircraft skin with panel seams; `burnt` adds scorch marks and scratches.
export const panelTex = burnt => once('panel' + burnt, () => {
  const [c, x] = cv(512, 512), r = rng(11);
  x.fillStyle = '#e9eef0'; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(0,0,0,${(r() * .07).toFixed(3)})`; x.fillRect((r() * 8 | 0) * 64, (r() * 8 | 0) * 64, 64 * (1 + (r() * 2 | 0)), 64); }
  x.strokeStyle = 'rgba(0,0,0,.5)'; x.lineWidth = 1.5;
  for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 512); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(512, i * 64); x.stroke(); }
  x.fillStyle = 'rgba(0,0,0,.4)';
  for (let g = 0; g <= 8; g++) for (let y = 4; y < 512; y += 16) { x.fillRect(g * 64 + 4, y, 2, 2); x.fillRect(y, g * 64 + 4, 2, 2); }
  x.lineWidth = 1;
  for (let i = 0; i < 9; i++) { x.strokeRect((r() * 7 | 0) * 64 + 10, (r() * 7 | 0) * 64 + 10, 44, 28); }
  if (burnt) {
    for (let i = 0; i < 16; i++) {
      const px = r() * 512, py = r() * 512, rad = 40 + r() * 110, g = x.createRadialGradient(px, py, 0, px, py, rad);
      g.addColorStop(0, 'rgba(20,12,6,.8)'); g.addColorStop(1, 'rgba(20,12,6,0)'); x.fillStyle = g; x.fillRect(px - rad, py - rad, rad * 2, rad * 2);
    }
    x.strokeStyle = 'rgba(255,255,255,.4)';
    for (let i = 0; i < 40; i++) { const px = r() * 512, py = r() * 512; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - .5) * 90, py + (r() - .5) * 90); x.stroke(); }
  }
  return T(c);
});

// Poured concrete with expansion joints and oil stains.
export const floorTex = () => once('floor', () => {
  const [c, x] = cv(1024, 1024), r = rng(5);
  x.fillStyle = '#2c3538'; x.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 9000; i++) { const v = r() * 60 | 0; x.fillStyle = `rgba(${v + 40},${v + 50},${v + 52},${(r() * .3).toFixed(2)})`; x.fillRect(r() * 1024, r() * 1024, 1 + r() * 3, 1 + r() * 3); }
  for (let i = 0; i < 22; i++) {
    const px = r() * 1024, py = r() * 1024, rad = 20 + r() * 70, g = x.createRadialGradient(px, py, 0, px, py, rad);
    g.addColorStop(0, 'rgba(0,0,0,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - rad, py - rad, rad * 2, rad * 2);
  }
  x.strokeStyle = 'rgba(0,0,0,.65)'; x.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 256, 0); x.lineTo(i * 256, 1024); x.stroke(); x.beginPath(); x.moveTo(0, i * 256); x.lineTo(1024, i * 256); x.stroke(); }
  return T(c);
});

// Corrugated sheet metal: ridges run along u. One tile = 1 m with 4 ridges.
export const corrTex = () => once('corr', () => {
  const [c, x] = cv(128, 128), r = rng(3);
  for (let px = 0; px < 128; px++) { const v = 128 + 70 * Math.sin(px / 128 * Math.PI * 8) | 0; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(px, 0, 1, 128); }
  for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(0,0,0,${(r() * .12).toFixed(2)})`; x.fillRect(r() * 128, r() * 128, 1, 6 + r() * 20); }
  return T(c);
});

export const asphaltTex = () => once('asph', () => {
  const [c, x] = cv(512, 512), r = rng(9);
  x.fillStyle = '#1b2224'; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9000; i++) { const v = 20 + r() * 40 | 0; x.fillStyle = `rgba(${v},${v + 4},${v + 6},.5)`; x.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1 + r() * 2); }
  return T(c);
});

export const fanTex = () => once('fan', () => {
  const [c, x] = cv(256, 256);
  x.fillStyle = '#0a0d0e'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 20; i++) {
    const a = i / 20 * Math.PI * 2;
    x.fillStyle = i % 2 ? '#8b979a' : '#5d696c'; x.beginPath(); x.moveTo(128, 128);
    x.arc(128, 128, 124, a, a + .24); x.closePath(); x.fill();
  }
  x.fillStyle = '#c3cdd0'; x.beginPath(); x.arc(128, 128, 22, 0, 7); x.fill();
  return T(c);
});

export const stripeTex = (c1 = '#ff9a3c', c2 = '#161009') => once('stripe' + c1, () => {
  const [c, x] = cv(64, 64);
  x.fillStyle = c2; x.fillRect(0, 0, 64, 64); x.fillStyle = c1;
  for (let i = -64; i < 128; i += 32) { x.beginPath(); x.moveTo(i, 64); x.lineTo(i + 16, 64); x.lineTo(i + 80, 0); x.lineTo(i + 64, 0); x.fill(); }
  return T(c);
});

export const signTex = (title, sub) => once('sign' + title, () => {
  const [c, x] = cv(1024, 256);
  x.fillStyle = '#041a1d'; x.fillRect(0, 0, 1024, 256);
  x.strokeStyle = '#5ff3ff'; x.lineWidth = 6; x.strokeRect(10, 10, 1004, 236);
  x.fillStyle = '#5ff3ff'; x.textAlign = 'center'; x.font = 'bold 130px "IBM Plex Mono", monospace'; x.fillText(title, 512, 150);
  x.font = '36px "IBM Plex Mono", monospace'; x.fillStyle = '#ff9a3c'; x.fillText(sub, 512, 215);
  return T(c);
});

export const stainTex = () => once('stain', () => {
  const [c, x] = cv(128, 128), g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(.6, 'rgba(0,0,0,.2)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128); return T(c);
});

// Alpha gradient for light cones: opaque at the apex (top), clear at the base.
export const coneAlpha = () => once('cone', () => {
  const [c, x] = cv(4, 128), g = x.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, '#fff'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 4, 128);
  const t = new THREE.CanvasTexture(c); return t;
});

// Paint scheme: soft two-tone camouflage, weathering streaks and stencil markings.
// kind 'fuselage': u = around the body (0.25 / 0.75 are the sides), v = along it (top = nose).
export const liveryTex = (lv, kind) => once('lv' + lv.text + kind, () => {
  const [c, x] = cv(1024, 512), r = rng(lv.text.length * 7 + 3);
  x.fillStyle = lv.base; x.fillRect(0, 0, 1024, 512);
  x.filter = 'blur(10px)';
  for (let i = 0; i < 26; i++) { x.fillStyle = lv.patches[i % 2]; x.globalAlpha = .7; x.beginPath(); x.ellipse(r() * 1024, r() * 512, 60 + r() * 140, 20 + r() * 50, r() * 3, 0, 7); x.fill(); }
  x.filter = 'none'; x.globalAlpha = 1;
  for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${(r() * .02).toFixed(3)})`; x.fillRect(r() * 1024, r() * 512, 2 + r() * 3, 10 + r() * 30); }
  if (kind === 'fuselage') {
    for (const [px, d] of [[256, 1], [768, -1]]) {                     // upright and readable from each side
      x.save(); x.transform(0, d, d, 0, px, 330); x.textAlign = 'center';
      x.fillStyle = 'rgba(40,46,50,.55)'; x.font = '600 44px "IBM Plex Mono", monospace'; x.fillText(lv.text, 0, 0);
      x.font = '26px "IBM Plex Mono", monospace'; x.fillText(lv.tag, 0, 32);
      x.strokeStyle = 'rgba(40,46,50,.5)'; x.lineWidth = 4; x.beginPath(); x.arc(0, -180, 20, 0, 7); x.stroke();
      x.fillStyle = 'rgba(40,46,50,.5)'; x.beginPath(); x.arc(0, -180, 6, 0, 7); x.fill();
      x.fillStyle = 'rgba(40,46,50,.35)'; x.font = '12px "IBM Plex Mono", monospace'; x.fillText('NO STEP', 0, 100); x.fillText('RESCUE', 0, 140);
      x.restore();
    }
  } else {
    x.fillStyle = 'rgba(40,46,50,.35)'; x.font = '12px "IBM Plex Mono", monospace';
    for (let i = 0; i < 6; i++) x.fillText('NO STEP', 80 + (i % 3) * 300, 120 + (i / 3 | 0) * 260);
    x.strokeStyle = 'rgba(40,46,50,.25)'; x.lineWidth = 2; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(0, 150 + i * 120); x.lineTo(1024, 150 + i * 120); x.stroke(); }
  }
  return T(c);
});

export const dotTex = () => once('dot', () => {
  const [c, x] = cv(64, 64), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.5, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
});

// Concrete runway slabs (one tile = 15 m x 15 m, 7.5 m slabs) with sealed joints and tyre scuffs.
export const runwayTex = () => once('rwy', () => {
  const [c, x] = cv(512, 512), r = rng(21);
  x.fillStyle = '#9c9e98'; x.fillRect(0, 0, 512, 512);
  for (let s = 0; s < 4; s++) { x.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${(r() * .05).toFixed(3)})`; x.fillRect((s & 1) * 256, (s >> 1) * 256, 256, 256); }
  for (let i = 0; i < 14000; i++) { const v = 120 + r() * 90 | 0; x.fillStyle = `rgba(${v},${v},${v - 4},${(r() * .25).toFixed(2)})`; x.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1 + r() * 2); }
  x.strokeStyle = 'rgba(40,40,38,.2)'; x.lineWidth = 1.5; for (const p of [0, 256, 512]) { x.beginPath(); x.moveTo(p, 0); x.lineTo(p, 512); x.moveTo(0, p); x.lineTo(512, p); x.stroke(); }
  x.strokeStyle = 'rgba(20,20,20,.25)'; x.lineWidth = 1; for (let i = 0; i < 16; i++) { const px = r() * 512, py = r() * 512; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - .5) * 40, py + r() * 70); x.stroke(); }
  return T(c);
});

export const grassTex = () => once('grass', () => {
  const [c, x] = cv(256, 256), r = rng(4);
  x.fillStyle = '#7d8f55'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 7000; i++) { const g = 90 + r() * 80 | 0; x.fillStyle = `rgba(${g * .8 | 0},${g},${g * .45 | 0},${(r() * .5).toFixed(2)})`; x.fillRect(r() * 256, r() * 256, 1, 1 + r() * 3); }
  return T(c);
});

export const numberTex = txt => once('num' + txt, () => {
  const [c, x] = cv(512, 512); x.clearRect(0, 0, 512, 512);
  x.fillStyle = '#eef0ec'; x.font = '700 300px "Arial Narrow", "Roboto Condensed", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.save(); x.translate(256, 256); x.scale(.75, 1.45); x.fillText(txt, 0, 0); x.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
});

// ---------------------------------------------------------------------------------------------------
// Airfield materials. Periodic value-noise fBm so every texture tiles seamlessly.
function fbm(size, period, oct, seed) {
  const r = rng(seed), P = period, lat = Array.from({ length: oct }, (_, o) => { const n = P << o; return { n, v: Float32Array.from({ length: n * n }, r) }; });
  const out = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let a = 0, amp = 1, tot = 0;
    for (const { n, v } of lat) {
      const fx = x / size * n, fy = y / size * n, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
      const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty), i = (q, w) => v[((w % n + n) % n) * n + ((q % n + n) % n)];
      a += amp * ((i(x0, y0) * (1 - sx) + i(x0 + 1, y0) * sx) * (1 - sy) + (i(x0, y0 + 1) * (1 - sx) + i(x0 + 1, y0 + 1) * sx) * sy); tot += amp; amp *= .5;
    }
    out[y * size + x] = a / tot;
  }
  return out;
}
const fromField = (size, f) => { const [c, x] = cv(size, size), im = x.createImageData(size, size); for (let i = 0; i < size * size; i++) { const [R, G, B, A = 255] = f(i); im.data.set([R, G, B, A], i * 4); } x.putImageData(im, 0, 0); return [c, x]; };

// low-frequency grey noise: breaks up texture repetition over hundreds of metres
export const macroTex = () => once('macro', () => { const n = fbm(256, 4, 5, 77); const [c] = fromField(256, i => { const v = n[i] * 255 | 0; return [v, v, v]; }); const t = T(c); t.colorSpace = THREE.NoColorSpace; return t; });

export const grassDetailTex = () => once('grass2', () => {
  const S = 512, n = fbm(S, 8, 5, 3), n2 = fbm(S, 32, 3, 9), r = rng(5);
  const [c, x] = fromField(S, i => { const a = n[i], b = n2[i]; return [104 + 40 * a + 18 * b | 0, 108 + 34 * a + 14 * b | 0, 72 + 20 * a | 0]; });
  for (let i = 0; i < 16000; i++) { const g = 70 + r() * 70 | 0; x.strokeStyle = `rgba(${g * .86 | 0},${g},${g * .6 | 0},${(.25 + r() * .35).toFixed(2)})`; x.lineWidth = 1;
    const px = r() * S, py = r() * S, a = -Math.PI / 2 + (r() - .5) * .9, l = 3 + r() * 7; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
  for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${r() < .5 ? '160,150,95' : '70,64,40'},${(r() * .25).toFixed(2)})`; x.beginPath(); x.arc(r() * S, r() * S, 1 + r() * 4, 0, 7); x.fill(); }
  return T(c);
});

export const gravelTex = () => once('gravel', () => {
  const S = 512, r = rng(31), n = fbm(S, 8, 4, 12);
  const [c, x] = fromField(S, i => { const v = 120 + 50 * n[i] | 0; return [v, v - 4, v - 10]; });
  for (let i = 0; i < 22000; i++) { const v = 80 + r() * 120 | 0; x.fillStyle = `rgb(${v},${v - 3},${v - 9})`; const s2 = 1 + r() * 3.2; x.beginPath(); x.ellipse(r() * S, r() * S, s2, s2 * (.6 + r() * .4), r() * 3, 0, 7); x.fill(); }
  return T(c);
});

// Runway asphalt: one tile = 15 m x 15 m. Aggregate, paving-lane joints, sealed cracks, patches.
export const runwayAsphaltTex = () => once('asph2', () => {
  const S = 1024, r = rng(19), n = fbm(S, 8, 6, 4), n2 = fbm(S, 64, 2, 8);
  const [c, x] = fromField(S, i => { const v = 66 + 26 * n[i] + 22 * (n2[i] - .5) | 0; return [v, v + 1, v + 1]; });
  for (let i = 0; i < 45000; i++) { const v = 40 + r() * 110 | 0; x.fillStyle = `rgba(${v},${v},${v - 2},${(.3 + r() * .5).toFixed(2)})`; x.fillRect(r() * S, r() * S, 1 + r() * 1.6, 1 + r() * 1.6); }
  x.strokeStyle = 'rgba(20,20,20,.45)'; x.lineWidth = 2; for (const p of [0, 512]) { x.beginPath(); x.moveTo(p, 0); x.lineTo(p, S); x.stroke(); }
  x.strokeStyle = 'rgba(16,16,16,.55)'; x.lineWidth = 2.5;
  for (let k = 0; k < 7; k++) { let px = r() * S, py = r() * S; x.beginPath(); x.moveTo(px, py); for (let j = 0; j < 12; j++) { px += (r() - .5) * 60; py += r() * 40; x.lineTo(px, py); } x.stroke(); }
  for (let k = 0; k < 3; k++) { x.fillStyle = `rgba(30,30,30,${(.18 + r() * .15).toFixed(2)})`; x.fillRect(r() * S * .8, r() * S * .8, 60 + r() * 140, 40 + r() * 120); }
  return T(c);
});

export const concreteTex = () => once('conc3', () => {               // 30 m tile, 4x4 slabs of 7.5 m, each with its own tone
  const S = 1024, r = rng(23), n = fbm(S, 8, 6, 6), n2 = fbm(S, 2, 3, 2), tone = Array.from({ length: 16 }, () => (r() - .5) * 9);
  const [c, x] = fromField(S, i => { const px = i % S, py = i / S | 0, v = 150 + 26 * n[i] + 14 * (n2[i] - .5) + tone[(px >> 8) + (py >> 8) * 4] | 0; return [v, v, v - 4]; });
  for (let i = 0; i < 40000; i++) { const v = 115 + r() * 80 | 0; x.fillStyle = `rgba(${v},${v},${v - 4},${(r() * .3).toFixed(2)})`; x.fillRect(r() * S, r() * S, 1 + r() * 1.5, 1 + r() * 1.5); }
  for (const p of [0, 256, 512, 768]) for (const [w, a] of [[2.2, .32], [5, .06]]) {   // sealed joints with a soft dirt halo
    x.strokeStyle = `rgba(46,45,42,${a})`; x.lineWidth = w; x.beginPath(); x.moveTo(p, 0); x.lineTo(p, S); x.moveTo(0, p); x.lineTo(S, p); x.stroke(); }
  x.strokeStyle = 'rgba(40,40,38,.22)'; x.lineWidth = 1; for (let k = 0; k < 22; k++) { let px = r() * S, py = r() * S; x.beginPath(); x.moveTo(px, py); for (let j = 0; j < 6; j++) { px += (r() - .5) * 40; py += (r() - .5) * 40; x.lineTo(px, py); } x.stroke(); }
  for (let k = 0; k < 16; k++) { const px = r() * S, py = r() * S, rad = 25 + r() * 80, g = x.createRadialGradient(px, py, 0, px, py, rad); g.addColorStop(0, `rgba(${r() < .5 ? '60,55,45' : '35,33,30'},.14)`); g.addColorStop(1, 'rgba(60,55,45,0)'); x.fillStyle = g; x.fillRect(px - rad, py - rad, rad * 2, rad * 2); }
  return T(c);
});

// Worn paint: alpha mask (white = paint) with chipped edges and rubber wear.
export const wornTex = () => once('worn', () => {
  const S = 256, n = fbm(S, 8, 5, 41), n2 = fbm(S, 32, 3, 43);
  const [c] = fromField(S, i => { const v = Math.max(0, Math.min(255, (n[i] * .7 + n2[i] * .5 - .28) * 600)) | 0; return [v, v, v]; });
  const t = T(c); t.colorSpace = THREE.NoColorSpace; return t;
});
// Tyre marks: long dark streaks (alpha), used on decals along the main-gear tracks.
export const tyreTex = () => once('tyre', () => {
  const [c, x] = cv(128, 1024), r = rng(51); x.clearRect(0, 0, 128, 1024);
  for (let k = 0; k < 18; k++) { const px = 8 + r() * 112, w = 2 + r() * 7, y0 = r() * 300, y1 = 500 + r() * 520, g = x.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.15, `rgba(0,0,0,${(.4 + r() * .5).toFixed(2)})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px, y0, w, y1 - y0); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
});
// Soft rectangular contact shadow (ambient occlusion decal around building footprints).
export const aoTex = () => once('ao', () => {
  const S = 128, [c, x] = cv(S, S), im = x.createImageData(S, S);
  for (let y = 0; y < S; y++) for (let q = 0; q < S; q++) { const d = Math.min(q, y, S - 1 - q, S - 1 - y) / (S * .5), a = Math.max(0, Math.min(1, d * 3.2)) ** 1.5; im.data.set([0, 0, 0, a * 200], (y * S + q) * 4); }
  x.putImageData(im, 0, 0); return new THREE.CanvasTexture(c);
});

// Facades. One tile = 12 m wide x `h` m. kind: office | clad | concrete | door | rollup | roof | shaft
export const facadeTex = kind => once('fac' + kind, () => {
  const S = 512, r = rng(kind.length * 17 + 3), n = fbm(S, 4, 5, kind.length + 60);
  const base = { office: [178, 172, 160], clad: [196, 199, 196], concrete: [168, 164, 154], door: [126, 134, 136], rollup: [190, 192, 188], roof: [150, 154, 154], shaft: [176, 172, 164], has: [150, 147, 138] }[kind];
  const [c, x] = fromField(S, i => { const k = .86 + .2 * n[i]; return base.map(v => Math.min(255, v * k) | 0); });
  if (kind === 'clad' || kind === 'roof' || kind === 'door') {                 // profiled metal sheet
    const step = kind === 'roof' ? 21 : 11; for (let px = 0; px < S; px += step) { x.fillStyle = 'rgba(0,0,0,.16)'; x.fillRect(px, 0, 2, S); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(px + 3, 0, 2, S); }
  }
  if (kind === 'door') { x.strokeStyle = 'rgba(30,35,36,.6)'; x.lineWidth = 4; for (const px of [0, 256]) { x.beginPath(); x.moveTo(px, 0); x.lineTo(px, S); x.stroke(); } for (const py of [128, 256, 384]) { x.fillStyle = 'rgba(0,0,0,.08)'; x.fillRect(0, py, S, 3); } }
  if (kind === 'rollup') for (let py = 0; py < S; py += 12) { x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, py, S, 2); }
  if (kind === 'office' || kind === 'shaft') {                                 // window bands with frames and reflections
    const cols = kind === 'office' ? 6 : 1, rows = kind === 'office' ? 3 : 8;
    for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
      const w = kind === 'office' ? 58 : 60, h = kind === 'office' ? 70 : 34, X = (col + .5) * S / cols - w / 2, Y = (row + .5) * S / rows - h / 2;
      const g = x.createLinearGradient(X, Y, X + w, Y + h); g.addColorStop(0, '#2d3a42'); g.addColorStop(.6, '#53656e'); g.addColorStop(1, '#2a343a');
      x.fillStyle = '#5b5f60'; x.fillRect(X - 3, Y - 3, w + 6, h + 6); x.fillStyle = g; x.fillRect(X, Y, w, h); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(X + w / 2 - 1, Y, 2, h);
      if (r() < .3) { x.fillStyle = 'rgba(230,220,190,.18)'; x.fillRect(X + 4, Y + 4, w - 8, h * .4); }
    }
  }
  if (kind === 'concrete' || kind === 'has') { x.strokeStyle = 'rgba(0,0,0,.12)'; x.lineWidth = 1; for (let py = 0; py < S; py += 64) { x.beginPath(); x.moveTo(0, py); x.lineTo(S, py); x.stroke(); } }
  for (let k = 0; k < 40; k++) { const px = r() * S, w = 2 + r() * 10, l = 30 + r() * 220, g = x.createLinearGradient(0, 0, 0, l); g.addColorStop(0, 'rgba(40,36,30,.22)'); g.addColorStop(1, 'rgba(40,36,30,0)'); x.fillStyle = g; x.fillRect(px, 0, w, l); }
  const g = x.createLinearGradient(0, S * .82, 0, S); g.addColorStop(0, 'rgba(30,28,22,0)'); g.addColorStop(1, 'rgba(30,28,22,.35)'); x.fillStyle = g; x.fillRect(0, S * .82, S, S * .18);   // splash dirt at the base
  return T(c);
});

export const chainLinkTex = () => once('chain', () => {
  const [c, x] = cv(64, 64); x.clearRect(0, 0, 64, 64); x.strokeStyle = 'rgba(150,155,155,1)'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(0, 32); x.lineTo(32, 0); x.lineTo(64, 32); x.lineTo(32, 64); x.closePath(); x.stroke();
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
});

export const cloudTex = seed => once('cloud' + seed, () => {        // flat-based fair-weather cumulus
  const W = 512, H = 256, [c, x] = cv(W, H), r = rng(seed * 97 + 1); x.clearRect(0, 0, W, H);
  const base = H * .78;
  for (let k = 0; k < 160; k++) {
    const u = .12 + .76 * r(), dome = Math.sin(u * Math.PI) ** .8, px = W * u, rad = 10 + r() * 34 * (.5 + dome);
    const py = base - rad * .6 - r() * dome * H * .42;
    const g = x.createRadialGradient(px - rad * .2, py - rad * .35, rad * .05, px, py, rad), sh = 228 - (py > base - 40 ? 22 : 0) | 0;
    g.addColorStop(0, 'rgba(255,255,255,.34)'); g.addColorStop(.55, `rgba(${sh},${sh + 3},${sh + 8},.22)`); g.addColorStop(1, 'rgba(220,226,234,0)');
    x.fillStyle = g; x.beginPath(); x.arc(px, py, rad, 0, 7); x.fill();
  }
  x.globalCompositeOperation = 'destination-out';                    // shave the underside flat and soft
  const f = x.createLinearGradient(0, base - 14, 0, base + 6); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(1, 'rgba(0,0,0,1)'); x.fillStyle = f; x.fillRect(0, base - 14, W, H);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
});

export const signTex2 = (txt, style) => once('sg' + txt + style, () => {
  const [c, x] = cv(256, 64); const pal = { loc: ['#111', '#f2d31b'], dir: ['#f2d31b', '#111'], hold: ['#c81d1d', '#fff'], white: ['#1d2a33', '#e8ecee'], dist: ['#121212', '#f2f2f2'] }[style];
  x.fillStyle = pal[0]; x.fillRect(0, 0, 256, 64); x.strokeStyle = pal[1]; x.lineWidth = 3; x.strokeRect(5, 5, 246, 54);
  x.fillStyle = pal[1]; x.font = '700 40px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 128, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
});
