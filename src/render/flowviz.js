import * as THREE from 'three';

// CFD-style speed scale (fraction of free-stream speed): slow blue -> free-stream green -> fast red.
export const LO = .5, HI = 1.35;
const STOPS = [[0, [.08, .12, .62]], [.3, [.1, .45, 1]], [.55, [.2, .88, .42]], [.72, [1, .9, .2]], [.87, [1, .5, .1]], [1, [.95, .15, .22]]];
export function cmap(t, out) {
  t = Math.max(0, Math.min(1, t));
  for (let i = 1; i < STOPS.length; i++) if (t <= STOPS[i][0]) {
    const [t0, a] = STOPS[i - 1], [t1, b] = STOPS[i], u = (t - t0) / (t1 - t0);
    out[0] = a[0] + (b[0] - a[0]) * u; out[1] = a[1] + (b[1] - a[1]) * u; out[2] = a[2] + (b[2] - a[2]) * u; return out;
  }
  out[0] = .95; out[1] = .15; out[2] = .22; return out;
}
export const speedT = r => (r - LO) / (HI - LO);
const lin = c => { c[0] = c[0] ** 2.2; c[1] = c[1] ** 2.2; c[2] = c[2] ** 2.2; return c; };   // sRGB palette -> linear for shading

const VS = `attribute vec3 col; attribute float tau; attribute float dev; varying vec3 vC; varying float vT; varying float vD;
void main(){ vC = col; vT = tau; vD = dev; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FS = `uniform float uTime; uniform float uPeriod; uniform float uOpacity; varying vec3 vC; varying float vT; varying float vD;
void main(){
  float ph = fract((vT - uTime) / uPeriod);
  float p = smoothstep(0.0, 0.05, ph) * (1.0 - smoothstep(0.05, 0.26, ph));
  gl_FragColor = vec4(vC * (0.75 + 0.9 * p), (0.05 + 0.62 * vD + 0.45 * p * (0.12 + 0.88 * vD)) * uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function clearGroup(g) {
  while (g.children.length) { const o = g.children[0]; g.remove(o); if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }
}
function softSprite() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.5, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}

// Streamlines from a packed flow-job result. Everything is in the aircraft's model frame.
export function buildLines(group, res, opacity = 1) {
  const { pos, spd, tau, off } = res.lines, n = off.length - 1, col = new Float32Array(spd.length * 3), dev = new Float32Array(spd.length), c3 = [0, 0, 0], idx = [];
  for (let i = 0; i < spd.length; i++) { dev[i] = Math.min(1, Math.abs(spd[i] / res.V - 1) * 6); lin(cmap(speedT(spd[i] / res.V), c3)); col[i * 3] = c3[0]; col[i * 3 + 1] = c3[1]; col[i * 3 + 2] = c3[2]; }
  for (let l = 0; l < n; l++) for (let i = off[l]; i < off[l + 1] - 1; i++) idx.push(i, i + 1);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('col', new THREE.BufferAttribute(col, 3)); geo.setAttribute('tau', new THREE.BufferAttribute(tau, 1)); geo.setAttribute('dev', new THREE.BufferAttribute(dev, 1));
  geo.setIndex(new THREE.BufferAttribute(new Uint32Array(idx), 1));
  const mat = new THREE.ShaderMaterial({ uniforms: { uTime: { value: 0 }, uPeriod: { value: 1.4 * res.k / res.V }, uOpacity: { value: opacity } }, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false });
  const lines = new THREE.LineSegments(geo, mat); lines.frustumCulled = false; lines.renderOrder = 3; group.add(lines);
  return mat;
}

export function buildCloud(group, cloud) {
  const n = cloud.points.length / 4; if (!n) return null;
  const p = new Float32Array(n * 3), c = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { p[i * 3] = cloud.points[i * 4]; p[i * 3 + 1] = cloud.points[i * 4 + 1]; p[i * 3 + 2] = cloud.points[i * 4 + 2]; c.set([.9, .95, 1, cloud.points[i * 4 + 3]], i * 4); }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(p, 3)); pg.setAttribute('color', new THREE.BufferAttribute(c, 4));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ size: cloud.stats.cellSize * 2.6, sizeAttenuation: true, map: softSprite(), transparent: true, depthWrite: false, vertexColors: true, opacity: .55 }));
  pts.frustumCulled = false; pts.renderOrder = 4; group.add(pts); return pts;
}

// Cross-flow slice: speed contour with a polar measurement grid centred on the fuselage axis.
export function buildSlice(group, sl, axisY) {
  const { res, half, cy, z, data } = sl, px = new Uint8Array(res * res * 4), c3 = [0, 0, 0];
  for (let i = 0; i < res * res; i++) {
    if (data[i] < 0) { px.set([20, 24, 26, 235], i * 4); continue; }
    cmap(speedT(data[i]), c3); px.set([c3[0] * 255, c3[1] * 255, c3[2] * 255, 40 + 200 * Math.min(1, Math.abs(data[i] - 1) * 5)], i * 4);
  }
  const tex = new THREE.DataTexture(px, res, res, THREE.RGBAFormat); tex.colorSpace = THREE.SRGBColorSpace; tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
  const mat = new THREE.ShaderMaterial({
    uniforms: { map: { value: tex }, uHalf: { value: half }, ctr: { value: new THREE.Vector2(0, axisY - cy) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D map; uniform float uHalf; uniform vec2 ctr; varying vec2 vUv;
      void main(){ vec4 c = texture2D(map, vUv); vec2 p = (vUv - .5) * 2. * uHalf - ctr; float r = length(p), a = atan(p.y, p.x);
        float gr = abs(fract(r / (uHalf * .08) + .5) - .5) * uHalf * .08, ga = abs(fract(a / .19635 + .5) - .5) * .19635 * r;
        float line = 1. - smoothstep(0., uHalf * .006, min(gr, ga));
        vec3 col = mix(c.rgb, vec3(1., .25, .2), line * .55 * smoothstep(uHalf * .1, uHalf * .2, r));
        float edge = smoothstep(1., .85, length(vUv - .5) * 2.);
        gl_FragColor = vec4(col, max(c.a * .8, line * .35) * edge);
        #include <colorspace_fragment>
      }`,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * half, 2 * half), mat); m.position.set(0, cy, z); m.renderOrder = 2; group.add(m);
  return m;
}

// Collect the airframe skin vertices (positions + normals in the model/body frame) for surface sampling.
export function collectSkin(model) {
  model.body.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(model.body.matrixWorld).invert(), parts = [], pos = [], nrm = [], v = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3();
  for (const mesh of model.skins) {
    const g = mesh.geometry, P = g.attributes.position, N = g.attributes.normal, M = new THREE.Matrix4().multiplyMatrices(inv, mesh.matrixWorld);
    nm.getNormalMatrix(M); parts.push({ mesh, start: pos.length / 3, count: P.count });
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(M); n.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); pos.push(v.x, v.y, v.z); nrm.push(n.x, n.y, n.z); }
  }
  return { parts, pos: new Float32Array(pos), nrm: new Float32Array(nrm) };
}
// Paint the skin with the sampled speeds; returns a restore function.
export function paintSkin(skin, speeds) {
  const c3 = [0, 0, 0], saved = [];
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .1, side: THREE.DoubleSide });
  for (const { mesh, start, count } of skin.parts) {
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { lin(cmap(speedT(speeds[start + i]), c3)); col.set(c3, i * 3); }
    saved.push([mesh, mesh.material, mesh.geometry.getAttribute('color')]);
    mesh.geometry.setAttribute('color', new THREE.BufferAttribute(col, 3)); mesh.material = mat;
  }
  return () => { for (const [mesh, m, c] of saved) { mesh.material = m; if (c) mesh.geometry.setAttribute('color', c); else mesh.geometry.deleteAttribute('color'); } mat.dispose(); };
}

export function drawLegend(cv, V, slow) {
  const dpr = devicePixelRatio || 1, w = cv.clientWidth || 300, h = 50, c3 = [0, 0, 0];
  cv.style.height = h + 'px'; cv.width = w * dpr; cv.height = h * dpr;
  const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
  const bw = w - 24, g = x.createLinearGradient(12, 0, 12 + bw, 0);
  for (let i = 0; i <= 10; i++) { cmap(i / 10, c3); g.addColorStop(i / 10, `rgb(${c3.map(v => v * 255 | 0)})`); }
  x.fillStyle = g; x.beginPath(); x.roundRect(12, 10, bw, 8, 4); x.fill();
  x.fillStyle = '#7f9aa1'; x.font = '500 10px Inter, sans-serif'; x.textAlign = 'left';
  x.fillText(`${(LO * V).toFixed(0)} m/s`, 12, 32); x.textAlign = 'right'; x.fillText(`${(HI * V).toFixed(0)} m/s`, 12 + bw, 32);
  const fx = 12 + bw * (1 - LO) / (HI - LO); x.fillStyle = '#fff'; x.fillRect(fx - .5, 6, 1, 16); x.textAlign = 'center'; x.fillText('free stream', fx, 32);
  x.fillStyle = '#4fe3f2'; x.textAlign = 'left'; x.fillText(`Same scale on lines, skin and slice · time slowed ×${slow}`, 12, 47);
}
