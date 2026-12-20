import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { TYPES, AIRCRAFT, defaultsFor } from './core/aircraft.js';
import { analyze, KT, RUNWAY } from './core/analyzer.js';
import { predict, sampleAt } from './core/trajectory.js';
import { groundPose } from './core/ground.js';
import { buildModel } from './render/models.js';
import { InteriorPass, CockpitViewport } from './render/view.js';
import { buildBay, buildZones, buildPath, clear } from './render/hangar.js';
import { buildAirfield, buildRunwayZones } from './render/airfield.js';
import { buildLines, buildCloud, buildSlice, collectSkin, paintSkin, drawLegend, clearGroup } from './render/flowviz.js';
import { flowClient } from './render/flowclient.js';
import { CameraRig, MODES, modeLabel } from './render/cameras.js';
import { makeFinish, Puffs } from './render/fx.js';
import { drawHUD } from './render/hud.js';
import { buildControls, buildFleet, renderReport, drawMap, drawProfile, renderChain, renderAero, specLine, slider, paintSlider, fmt } from './ui/ui.js';

const $ = id => document.getElementById(id), D2R = Math.PI / 180, V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const state = { type: 'f16', site: 'hangar', ac: {}, hangar: {}, runway: { L: 2700, W: 45, head: 5, cross: 0, cable: false }, preset: 'NOMINAL' };
let type, A, path, model, bay, bayKey = '', field = null, fieldKey = '', t = 0, prevT = 0, playing = true, speed = 1, flash = -1;
let lab = false, quality = 'HIGH', overlays = true, panels = true, airflow = false;
let pip = innerWidth > 900, lastExternal = 'ORBIT', panelsBefore = null;   // cockpit viewport, view to return to, panels to restore
const FLOW = { V: 250, alpha: 6, beta: 0, RH: 75, Tc: 15, slow: 8, slice: 45 };
const SHOW = { lines: true, skin: true, slice: true, cloud: true };
const site = () => (state.site === 'runway' ? { kind: 'runway', ...state.runway } : { kind: 'hangar', ...state.hangar });

// ---- renderer, scene, environments ----------------------------------------------------------------
const canvas = $('gl'), renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
const envNight = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
const envDay = (() => {                                                    // sky + ground for daylight reflections
  const s = new THREE.Scene(), sky = new Sky(); sky.scale.setScalar(1000); s.add(sky);
  const u = sky.material.uniforms; u.turbidity.value = 6; u.rayleigh.value = 1.4; u.mieCoefficient.value = .004; u.mieDirectionalG.value = .82;
  u.sunPosition.value.setFromSphericalCoords(1, D2R * 56, D2R * 215);
  const gnd = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshBasicMaterial({ color: 0x55623f })); gnd.rotation.x = -Math.PI / 2; gnd.position.y = -5; s.add(gnd);
  return pmrem.fromScene(s, 0, 1, 3000).texture;
})();
const camera = new THREE.PerspectiveCamera(45, 2, 0.3, 30000);
const hemi = new THREE.HemisphereLight(0xa9bfc8, 0x2a241c, 0.6); scene.add(hemi);
const labKey = new THREE.DirectionalLight(0xfff4e8, 2.4); labKey.position.set(-30, 50, 40);
const labRim = new THREE.DirectionalLight(0x9fd8ff, 1.2); labRim.position.set(40, 20, -60);
const labGrid = new THREE.GridHelper(400, 80, 0x1d3a40, 0x0f2125); labGrid.material.transparent = true; labGrid.material.opacity = .6;
const labG = new THREE.Group(); labG.add(labKey, labRim, labGrid); labG.visible = false; scene.add(labG);
const spark = new THREE.PointLight(0xff8a2a, 0, 30, 2); scene.add(spark);
const night = new THREE.Mesh(new THREE.SphereGeometry(2500, 32, 16), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `varying vec3 vP; void main(){ float h = vP.y;
    vec3 c = mix(vec3(.030,.045,.055), vec3(.006,.011,.016), smoothstep(0., .45, h));
    c += vec3(.10,.065,.035) * exp(-abs(h) * 14.) * .5; c = mix(c, vec3(.02,.025,.028), step(h, -.01));
    gl_FragColor = vec4(c, 1.); }`,
}));
scene.add(night);
const bayG = new THREE.Group(), fieldG = new THREE.Group(), zonesG = new THREE.Group(), pathG = new THREE.Group(), acSlot = new THREE.Group();
const flowG = new THREE.Group(), simFlowG = new THREE.Group();
scene.add(bayG, fieldG, zonesG, pathG, acSlot);
const rig = new CameraRig(camera, canvas);
const blobTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(.5, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -10 }));
blob.rotation.order = 'YXZ'; blob.rotation.x = -Math.PI / 2; scene.add(blob);
const smoke = new Puffs(scene, { n: 600, size: 1.6, color: 0xc9cfd2, grow: 3, drag: .97, opacity: .42 });
const sparks = new Puffs(scene, { n: 400, size: .22, color: 0xffa048, additive: true, grow: -.6, drag: .985, gravity: -9.8, opacity: 1 });
const wash = new Puffs(scene, { n: 400, size: 1.2, color: 0x8d8a80, grow: 2.5, drag: .96, opacity: .3 });

const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 4 }));
composer.addPass(new RenderPass(scene, camera));
const interior = new InteriorPass(scene, camera); composer.addPass(interior);      // cockpit interior over the world when the camera is inside
const viewport = new CockpitViewport(renderer, scene);                              // the same cockpit, picture-in-picture
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.35, 0.5, 0.9); composer.addPass(bloom);
composer.addPass(new OutputPass());
const finish = makeFinish(); composer.addPass(finish);

const QUAL = {
  LOW: { pr: 1, shadow: false, bloom: false, map: 512, refl: false, finish: false, pip: { samples: 0, every: 2 } },
  MED: { pr: 1.25, shadow: true, bloom: true, map: 1024, refl: false, finish: true, pip: { samples: 4, every: 2 } },
  HIGH: { pr: 2, shadow: true, bloom: true, map: 2048, refl: true, finish: true, pip: { samples: 4, every: 1 } },
};
// Centre the view in the space left free by the panels. The offset eases, so opening a panel never jolts the picture.
const off = { x: 0, y: 0, tx: 0, ty: 0 };
function viewOffset(snap) {
  const W = canvas.clientWidth, H = canvas.clientHeight; off.tx = off.ty = 0;
  if (innerWidth > 900 && !lab && rig.mode === 'COCKPIT') off.ty = (H - $('bottom').getBoundingClientRect().top - $('top').getBoundingClientRect().bottom) / 2 + 24;   // lift the panel clear of the timeline
  else if (innerWidth > 900) {
    const l = panels ? $('left').offsetLeft + $('left').offsetWidth : 0, r = panels ? W - $('right').offsetLeft : 0;
    const tp = $('top').getBoundingClientRect().bottom, bt = lab ? 0 : H - $('hud').getBoundingClientRect().top;
    off.tx = (r - l) / 2; off.ty = (bt - tp) / 2;
  }
  if (snap === true) { off.x = off.tx; off.y = off.ty; applyOffset(); }
}
function applyOffset() { const W = canvas.clientWidth, H = canvas.clientHeight; if (Math.abs(off.x) + Math.abs(off.y) < .05) camera.clearViewOffset(); else camera.setViewOffset(W, H, off.x, off.y, W, H); }
function easeOffset(dt) {
  const dx = off.tx - off.x, dy = off.ty - off.y; if (Math.abs(dx) + Math.abs(dy) < .05) return;
  const k = Math.abs(dx) + Math.abs(dy) < .5 ? 1 : 1 - Math.exp(-dt * 7); off.x += dx * k; off.y += dy * k; applyOffset();
}
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); viewOffset(true); pipRect = null;
}
function applyQuality() {
  const q = QUAL[quality], pr = Math.min(devicePixelRatio, q.pr);
  renderer.setPixelRatio(pr); composer.setPixelRatio(pr); resize();
  const changed = renderer.shadowMap.enabled !== q.shadow;
  renderer.shadowMap.enabled = q.shadow; bloom.enabled = q.bloom; finish.enabled = q.finish;
  configureShadows(); viewport.configure(q.pip);
  if (changed) scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => (m.needsUpdate = true)); });   // only a shadow toggle needs recompiles
}
function configureShadows() {
  const q = QUAL[quality];
  const size = (l, n) => { if (l.shadow.mapSize.x !== n) { l.shadow.mapSize.set(n, n); if (l.shadow.map) { l.shadow.map.dispose(); l.shadow.map = null; } } };
  if (bay) { bay.setReflect(q.refl && !lab && state.site === 'hangar'); bay.spots.forEach((l, i) => { l.castShadow = q.shadow && i < 2; size(l, q.map); }); }
  if (field) { field.sun.castShadow = q.shadow; size(field.sun, q.map * 2); }
}
new ResizeObserver(resize).observe(canvas);

// Lighting presets: night hangar, daylight airfield, dark flow studio.
let envKey = '';
function applyEnvironment() {
  const day = state.site === 'runway' && !lab, key = `${state.site}|${lab}`;
  if (key === envKey) return; envKey = key;
  bayG.visible = !lab && state.site === 'hangar'; fieldG.visible = day; night.visible = !day; labG.visible = lab;
  scene.background = day ? null : new THREE.Color(0x05090b);
  const fn = Math.max(state.hangar.L * 1.6, 260);
  scene.fog = day ? new THREE.FogExp2(0xb4c3cd, .000075) : new THREE.Fog(0x070d10, fn, fn * 4);
  scene.environment = day ? envDay : envNight; scene.environmentIntensity = day ? 1 : .55;
  hemi.color.set(day ? 0xc4d8e8 : 0xa9bfc8); hemi.groundColor.set(day ? 0x4f5236 : 0x2a241c); hemi.intensity = day ? .85 : .6;
  renderer.toneMappingExposure = day ? .58 : 1.12;
  bloom.strength = day ? .12 : .35; bloom.threshold = day ? .97 : .9;
  finish.uniforms.uVig.value = day ? .22 : .34;
  blob.material.opacity = day ? .3 : .75;
  document.body.classList.toggle('site-runway', state.site === 'runway');
  $('siteHangar').classList.toggle('on', state.site === 'hangar'); $('siteRunway').classList.toggle('on', state.site === 'runway');
  $('hRearL').textContent = state.site === 'runway' ? 'Runway left' : 'To rear wall';
  document.querySelectorAll('#povbar button').forEach(b => { b.lastChild.textContent = modeLabel(b.dataset.m, state.site === 'runway'); });
  if (model?.cockpit) model.cockpit.setDay(day);
  applyQuality();
}

// ---- scenarios --------------------------------------------------------------------------------------
const COMMON = {
  NOMINAL: () => {},
  'WING HIT': (t, s) => Object.assign(s.ac, { dR: 70, dT: 20, fuelPct: 30 }),
  'GEAR FAIL': (t, s) => { Object.assign(s.ac, { gear: 10, fuelPct: 20 }); s.runway.cable = !!t.hook; },
  'ENGINE OUT': (t, s) => Object.assign(s.ac, { dE: 85, dL: 15 }),
  HEAVY: (t, s) => Object.assign(s.ac, { mass: t.mass.max, fuelPct: 100 }),
};
const PRESETS = {
  hangar: { ...COMMON, 'TIGHT BAY': (t, s) => {
    s.hangar = { L: Math.max(50, Math.round(t.hangar.L * .62 / 5) * 5), W: Math.round(t.hangar.W * .75), H: Math.max(Math.ceil(t.tailH + 2), Math.round(t.hangar.H * .8)) }; s.ac.dR = 25; } },
  runway: { ...COMMON, CROSSWIND: (t, s) => Object.assign(s.runway, { cross: Math.round(t.approach.xwind * .9), head: 8 }),
    'SHORT RUNWAY': (t, s) => Object.assign(s.runway, { L: 1600, head: 0 }), 'TAILWIND': (t, s) => Object.assign(s.runway, { head: -10 }) },
};
const label = k => k.charAt(0) + k.slice(1).toLowerCase();
function renderPresets() {
  $('presets').innerHTML = Object.keys(PRESETS[state.site]).map(k => `<button data-p="${k}">${label(k)}</button>`).join(''); markPreset();
}
function applyPreset(name, keepSite = false) {
  const tp = AIRCRAFT[state.type];
  state.ac = defaultsFor(tp); state.hangar = { ...tp.hangar };
  if (!keepSite) state.runway = { L: 2700, W: 45, head: 5, cross: 0, cable: false };
  if (!tp.hook) state.runway.cable = false;
  state.preset = name; (PRESETS[state.site][name] || COMMON.NOMINAL)(tp, state);
  controls.sync(tp); recompute(); markPreset();
}
const markPreset = () => document.querySelectorAll('#presets button').forEach(b => b.classList.toggle('on', b.dataset.p === state.preset));

// ---- recompute everything that depends on inputs ----------------------------------------------------
let restoreSkin = null, fleetType = '';
function recompute(fromSlider) {
  if (fromSlider) { state.preset = ''; markPreset(); }
  type = AIRCRAFT[state.type];
  const S = site();
  A = analyze(type, state.ac, S);
  path = predict(type, state.ac, S, A);
  restoreSkin = null; flowG.removeFromParent(); simFlowG.removeFromParent(); model?.release(); clear(acSlot);
  model = buildModel(type, state.ac, { lite: renderer.capabilities.maxTextureSize < 4096 }); acSlot.add(model.group); flash = -1;
  model.cockpit.setDay(state.site === 'runway' && !lab); lastDraw = -1e9;
  if (state.site === 'hangar') {
    const key = `${S.L}|${S.W}|${S.H}`;
    if (key !== bayKey) { bay = buildBay(bayG, S); bayKey = key; configureShadows(); }
    buildZones(zonesG, S, A);
    if (scene.fog && scene.fog.isFog) { scene.fog.near = Math.max(S.L * 1.6, 260); scene.fog.far = scene.fog.near * 4; }
  } else {
    if (!field) { field = buildAirfield(fieldG); configureShadows(); }
    const key = `${S.L}`;
    if (key !== fieldKey) { field.setRunway(S); fieldKey = key; }
    field.setWind(S.head, S.cross);
    buildRunwayZones(zonesG, S, A);
  }
  buildPath(pathG, path, A, type, model, state.ac.gear);
  if (rig.mode === 'COCKPIT' || pip) $('pipName').textContent = $('ckName').textContent = type.short;
  model.body.add(flowG, simFlowG);
  renderReport(A, type, path, S);
  $('specs').textContent = specLine(type);
  if (fleetType !== state.type) { fleet.set(state.type); fleetType = state.type; }
  t = prevT = 0; resetFx(); applyLabPose(); applyEnvironment();
  if (lab) scheduleFlow(); else if (airflow) requestSimFlow();
}
const resetFx = () => { smoke.reset(); sparks.reset(); wash.reset(); };

// ---- airflow: flow lab + live airflow around the aircraft in the landing sim ------------------------
const flow = flowClient();
const FL = [
  { k: 'V', l: 'Airspeed', u: 'm/s', min: 40, max: 330, step: 5 }, { k: 'alpha', l: 'Angle of attack', u: '°', min: 0, max: 35, step: 1 },
  { k: 'beta', l: 'Sideslip', u: '°', min: -12, max: 12, step: 1 }, { k: 'RH', l: 'Relative humidity', u: '%', min: 10, max: 100, step: 1 },
  { k: 'Tc', l: 'Air temperature', u: '°C', min: -30, max: 35, step: 1 }, { k: 'slice', l: 'Slice station (nose → wake)', u: '%', min: 0, max: 100, step: 1 },
  { k: 'slow', l: 'Slow motion', u: '×', min: 1, max: 40, step: 1 },
];
$('flowctl').innerHTML = FL.map(d => slider('f_' + d.k, d.l)).join('');
for (const d of FL) {
  const i = $('f_' + d.k), o = $('f_' + d.k + '_o');
  Object.assign(i, { min: d.min, max: d.max, step: d.step, value: FLOW[d.k] });
  const show = () => { o.textContent = `${i.value} ${d.u}`; paintSlider(i); }; show();
  i.oninput = () => {
    FLOW[d.k] = +i.value; show();
    if (d.k === 'slow') drawLegend($('legend'), FLOW.V, FLOW.slow);
    else { if (d.k === 'alpha' || d.k === 'beta') applyLabPose(); scheduleFlow(); }
  };
}
$('labtog').innerHTML = [['lines', 'Streamlines'], ['skin', 'Surface speed'], ['slice', 'Slice plane'], ['cloud', 'Condensation']].map(([k, l]) => `<button data-k="${k}" class="on">${l}</button>`).join('');
$('labtog').onclick = e => { const b = e.target.closest('button'); if (!b) return; SHOW[b.dataset.k] = !SHOW[b.dataset.k]; b.classList.toggle('on', SHOW[b.dataset.k]); scheduleFlow(); };
let flowTimer = 0, labMat = null, simMat = null, flowClock = 0;
const sliceZ = () => type.z1 - (type.length + 8 * type.span / 11.2) * FLOW.slice / 100;
function scheduleFlow() {
  clearTimeout(flowTimer); $('chipLab').textContent = 'Computing flow field…';
  flowTimer = setTimeout(() => {
    if (!lab) return;
    if (restoreSkin) { restoreSkin(); restoreSkin = null; }
    const skin = SHOW.skin ? collectSkin(model) : null;
    flow.request('lab', { type: type.id, V: FLOW.V, alpha: FLOW.alpha, beta: FLOW.beta, n: SHOW.lines ? 1200 : 1, env: SHOW.cloud ? { V: FLOW.V, Tc: FLOW.Tc, RH: FLOW.RH } : null,
      slice: SHOW.slice ? sliceZ() : null, surface: skin ? { pos: skin.pos, nrm: skin.nrm } : null }, r => onLabFlow(r, skin));
  }, 120);
}
function onLabFlow(r, skin) {
  if (!lab || r.type !== type.id) return;
  clearGroup(flowG); labMat = SHOW.lines ? buildLines(flowG, r) : null;
  if (r.cloud && SHOW.cloud) buildCloud(flowG, r.cloud);
  if (r.slice) buildSlice(flowG, r.slice, type.model.fus.st.find(s => s[1] > 0)[3]);
  if (restoreSkin) { restoreSkin(); restoreSkin = null; }
  if (r.surface && skin) restoreSkin = paintSkin(skin, r.surface);
  if (r.cloud) $('chain').innerHTML = renderChain(r.cloud.stats, FLOW.V);
  $('aero').innerHTML = renderAero(r, type, A.mass);
  drawLegend($('legend'), FLOW.V, FLOW.slow);
  $('chipLab').textContent = `${type.name} · ${FLOW.V} m/s · ${FLOW.alpha}° AoA${FLOW.beta ? ` · ${FLOW.beta}° sideslip` : ''} · ${SHOW.lines ? '1,200 streamlines' : 'streamlines off'}${flow.threaded ? '' : ' · main thread'}`;
}
function requestSimFlow() {
  clearGroup(simFlowG); simMat = null;
  if (!airflow || lab) return;
  const V = A.vapp * KT, alpha = A.mode === 'VERTICAL' ? 2 : type.approach.aoa;
  flow.request('sim', { type: type.id, V, alpha, beta: 0, n: 520 }, r => {
    if (!airflow || lab || r.type !== type.id) return; clearGroup(simFlowG); simMat = buildLines(simFlowG, r, 1.6);
  });
}
function applyLabPose() {
  if (!model) return;
  model.gearG.visible = !lab;
  if (lab) { model.group.position.set(0, 0, 0); model.group.rotation.set(FLOW.alpha * D2R, FLOW.beta * D2R, 0); }
  labGrid.position.y = -type.tailH * 1.4; syncPip();
}
function setLab(on) {
  if (on && rig.mode === 'COCKPIT') setMode(lastExternal);
  lab = on; document.body.classList.toggle('lab', on);
  zonesG.visible = pathG.visible = !on && overlays; flowG.visible = on; simFlowG.visible = !on;
  $('modeSim').classList.toggle('on', !on); $('modeLab').classList.toggle('on', on);
  if (!on && restoreSkin) { restoreSkin(); restoreSkin = null; clearGroup(flowG); }
  if (on) { rig.set('LAB'); rig.auto = true; scheduleFlow(); } else { setMode('ORBIT'); requestSimFlow(); }
  blob.visible = !on; applyLabPose(); applyEnvironment(); resetFx(); t = prevT = 0; requestAnimationFrame(viewOffset);
}
$('modeSim').onclick = () => setLab(false); $('modeLab').onclick = () => setLab(true);

// ---- UI wiring --------------------------------------------------------------------------------------
let rq = 0; const queueRecompute = () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; recompute(true); }); };
const controls = buildControls({ ac: $('ctlAc'), hangar: $('ctlHg'), runway: $('ctlRw') }, state, queueRecompute);
const fleet = buildFleet($('fleet'), TYPES, id => { if (id !== state.type) { state.type = id; applyPreset('NOMINAL', true); } });
$('presets').onclick = e => { const b = e.target.closest('button'); if (b) applyPreset(b.dataset.p); };
const setSite = k => { if (k === state.site) return; state.site = k; renderPresets(); applyPreset('NOMINAL'); setMode(rig.mode === 'COCKPIT' ? 'COCKPIT' : 'ORBIT'); };
$('siteHangar').onclick = () => setSite('hangar'); $('siteRunway').onclick = () => setSite('runway');
$('povbar').innerHTML = MODES.map((m, i) => `<button data-m="${m}"><kbd>${i + 1}</kbd>${modeLabel(m, false)}</button>`).join('');
function setMode(m) {
  const was = rig.mode, ck = m === 'COCKPIT' && !lab; if (was !== 'COCKPIT' && was !== 'LAB' && MODES.includes(was)) lastExternal = was;
  rig.set(m); document.querySelectorAll('#povbar button').forEach(b => { const on = b.dataset.m === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  document.body.classList.toggle('cockpit', ck);
  if (ck && was !== 'COCKPIT') { panelsBefore = panels; if (panels) setPanels(false); }                        // full screen: clear the side panels ...
  else if (!ck && was === 'COCKPIT' && panelsBefore !== null) { if (panelsBefore && !panels) setPanels(true); panelsBefore = null; }   // ... and bring them back
  applyLabPose(); viewOffset();
}
// ---- cockpit viewport (picture-in-picture) and full-screen cockpit
let pipRect = null, lastDraw = -1e9;
const pipOn = () => pip && !lab && rig.mode !== 'COCKPIT';
function syncPip() { const on = pipOn(); $('pip').hidden = !on; $('pipTog').classList.toggle('on', pip); $('pipTog').setAttribute('aria-pressed', pip); pipRect = null; if (type) $('pipName').textContent = $('ckName').textContent = type.short; }
const setPip = on => { pip = on; if (on && rig.mode === 'COCKPIT') setMode(lastExternal); syncPip(); };
const expandCockpit = () => setMode('COCKPIT'), exitCockpit = () => setMode(lastExternal);
$('pipTog').onclick = () => setPip(rig.mode === 'COCKPIT' ? true : !pip); $('pipClose').onclick = () => setPip(false); $('pipExpand').onclick = expandCockpit;
$('ckExit').onclick = exitCockpit; $('ckCentre').onclick = () => rig.centre();
{ // drag inside the viewport to look around, double-click to open it full screen
  const el = $('pipView'); let d = null;
  el.onpointerdown = e => { d = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId); }; el.onpointerup = el.onpointercancel = () => (d = null);
  el.onpointermove = e => { if (d) { rig.turn(e.clientX - d[0], e.clientY - d[1], .3); d = [e.clientX, e.clientY]; } }; el.ondblclick = expandCockpit;
}
new ResizeObserver(() => (pipRect = null)).observe($('pip')); addEventListener('scroll', () => (pipRect = null), { passive: true });
$('povbar').onclick = e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); };
$('quality').onchange = e => { quality = e.target.value; applyQuality(); };
const setOverlays = on => { overlays = on; $('ovl').classList.toggle('on', on); $('ovl').setAttribute('aria-pressed', on); zonesG.visible = pathG.visible = on && !lab; };
const setPanels = on => { panels = on; $('pnl').classList.toggle('on', on); $('pnl').setAttribute('aria-pressed', on); document.body.classList.toggle('nopanels', !on); viewOffset(); };
const setAirflow = on => { airflow = on; $('flw').classList.toggle('on', on); $('flw').setAttribute('aria-pressed', on); requestSimFlow(); };
$('ovl').onclick = () => setOverlays(!overlays); $('pnl').onclick = () => setPanels(!panels); $('flw').onclick = () => setAirflow(!airflow);
const setPlaying = on => { playing = on; $('play').setAttribute('aria-label', on ? 'Pause' : 'Play'); $('playIcon').setAttribute('d', on ? 'M4 3h3v10H4zM9 3h3v10H9z' : 'M4 2.5v11L13 8z'); };
$('play').onclick = () => setPlaying(!playing);
$('restart').onclick = () => { t = prevT = 0; resetFx(); };
$('speed').onchange = e => { speed = +e.target.value; };
$('scrub').oninput = e => { t = prevT = (e.target.value / 1000) * path.duration; resetFx(); };
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.code === 'Space' && e.target.tagName === 'BUTTON') return;
  const i = +e.key - 1; if (!lab && i >= 0 && i < MODES.length) setMode(MODES[i]);
  if (e.code === 'Space' && !lab) { e.preventDefault(); setPlaying(!playing); }
  if (e.key === 'o' || e.key === 'O') setOverlays(!overlays);
  if (e.key === 'h' || e.key === 'H') setPanels(!panels);
  if ((e.key === 'a' || e.key === 'A') && !lab) setAirflow(!airflow);
  if ((e.key === 'c' || e.key === 'C') && !lab) setPip(rig.mode === 'COCKPIT' ? true : !pip);
  if ((e.key === 'f' || e.key === 'F') && !lab) rig.mode === 'COCKPIT' ? exitCockpit() : expandCockpit();
  if (e.key === 'Escape' && rig.mode === 'COCKPIT') exitCockpit();
});

// ---- per-frame ----------------------------------------------------------------------------------------
const tmp = V3(), rnd = (a, b) => a + Math.random() * (b - a);
function mainGear() {
  const out = [];
  for (const [x, z] of type.model.gear) if (x !== 0) for (const sg of [1, -1]) out.push(model.body.localToWorld(V3(sg * x, -model.rideH, z)).setY(.08));   // contact patches
  return out;
}
function effects(p) {
  const tdT = path.samples[path.events.td].t, sc = Math.max(1, type.span / 11);
  if (prevT < tdT && t >= tdT) {
    rig.kick = A.mode === 'VERTICAL' ? .35 : A.belly ? 1.4 : type.approach.flare ? .8 : 1.3;
    if (A.mode !== 'VERTICAL') for (const g of mainGear()) for (let k = 0; k < 26; k++) smoke.emit(g, V3(rnd(-2, 2) * sc, rnd(.3, 1.6), rnd(2, 6)), rnd(1.6, 3.2));
  }
  const ci = path.events.cable; if (ci >= 0 && prevT < path.samples[ci].t && t >= path.samples[ci].t) rig.kick = 1.2;
  if (p.phase === 'IMPACT' && prevT < t && sampleAt(path, prevT).phase !== 'IMPACT') {
    rig.kick = 2; const c = model.group.position; for (let k = 0; k < 120; k++) sparks.emit(c, V3(rnd(-8, 8), rnd(1, 7), rnd(0, 6)), rnd(.4, 1.1));
  }
  if ((p.phase === 'ROLLOUT' || p.phase === 'ARRESTED' || p.phase === 'OVERRUN') && p.v > 3) {
    const g = mainGear();
    if (A.belly) {
      for (let k = 0; k < 6; k++) { const c = g[k % g.length]; sparks.emit(c, V3(rnd(-3, 3), rnd(.5, 3.5), p.v * rnd(.15, .4)), rnd(.25, .7)); }
      if (Math.random() < .5) smoke.emit(g[0], V3(rnd(-1, 1), rnd(.2, .8), rnd(0, 2)), rnd(1.5, 3));
    } else if (t - tdT < 1.4 && Math.random() < .6) for (const c of g) smoke.emit(c, V3(rnd(-.6, .6), rnd(.1, .5), rnd(1, 3)), rnd(1, 2));
  }
  if (type.model.rotors && (p.phase === 'APPROACH' || p.phase === 'DESCENT') && p.alt < 12) {
    const c = model.group.position, n = Math.round((1 - p.alt / 12) * 8);
    for (let k = 0; k < n; k++) { const a = Math.random() * 6.283, r = rnd(1, 4); wash.emit(tmp.set(c.x + Math.cos(a) * r, .2, c.z + Math.sin(a) * r), V3(Math.cos(a) * rnd(5, 10), rnd(.2, 1.2), Math.sin(a) * rnd(5, 10)), rnd(1, 2.2)); }
  }
  spark.position.copy(model.group.position); spark.position.y = .4; spark.intensity = A.belly && /ROLLOUT|ARRESTED|OVERRUN/.test(p.phase) && p.v > 3 ? rnd(30, 90) : 0;
}
const hookDown = () => state.site === 'runway' && !!A.cable;
function place(p, ms) {
  const g = groundPose(type, state.ac.gear, p);                          // wheels on the surface at any attitude
  model.group.position.set(p.x, g.y, -p.s); model.setGear(g.ext, p.phase === 'APPROACH' ? 0 : p.s - A.td); model.setHook(hookDown(), g.y, p.pitch);
  model.group.rotation.set(p.pitch * D2R, -p.heading * D2R, -p.bank * D2R);
  const k = Math.max(0, 1 - p.alt / (type.span * .9));
  blob.visible = k > 0 && !lab; blob.position.set(p.x, .035, -p.s); blob.rotation.y = -p.heading * D2R;
  blob.scale.set(type.span * (.9 + p.alt * .05), type.length * (1 + p.alt * .05), 1); blob.material.opacity = k * (state.site === 'runway' ? .3 : .75);
  const fl = p.phase === 'IMPACT' && Math.floor(ms / 250) % 2 ? 1 : 0;
  if (fl !== flash) { flash = fl; model.mats.forEach(m => m.emissive.setHex(fl ? 0x8a2a00 : m.userData.e)); }
}
function hud(p) {
  $('hPhase').textContent = label(p.phase);
  $('hIas').textContent = fmt(Math.round(p.v / KT));
  $('hAlt').textContent = p.alt.toFixed(1);
  $('hVs').textContent = p.vs.toFixed(1);
  const S = site(), left = S.kind === 'runway' ? S.L - p.s : S.L - p.s - type.length / 2;
  $('hRear').textContent = fmt(Math.round(left));
  $('tcode').textContent = `${Math.min(t, path.duration).toFixed(1)} / ${path.duration.toFixed(1)} s`;
}
// What the instruments read. One state for every cockpit display, dial and HUD.
let roll0 = { pitch: 0, t: 0 };
function instrumentState(p) {
  const S = site(), runway = S.kind === 'runway', gam = Math.atan2(-p.vs, Math.max(1, p.gs)) / D2R, air = p.alt > .3, thr = p.phase === 'APPROACH' ? .78 : p.phase === 'DESCENT' ? .92 : p.phase === 'ROLLOUT' && p.v > 10 && type.aero.reverse ? .85 : .62;
  const n = type.engine.count, eng = Array.from({ length: n }, (_, i) => {
    const out = n === 1 ? state.ac.dE >= 70 : state.ac.dE >= 50 && i === n - 1, hurt = (n === 1 || i === n - 1) ? state.ac.dE / 100 : 0, k = out ? .12 : thr * (1 - .12 * hurt), f = Math.sin(t * 3 + i * 2) * .004;
    return { rpm: 100 * (k + f) * (out ? 1 : 1.06), egt: out ? 190 : 380 + 520 * k + 220 * hurt, ff: out ? 0 : type.engine.dry * 1000 * k * k * .075 * (1 + hurt * .2) / (type.engine.dry > 100 ? 1.7 : 1), noz: out ? 5 : p.phase === 'APPROACH' ? 34 : 78 };
  });
  const aim = A.aimS ?? A.td, dist = aim - p.s, ang = dist > 30 ? Math.atan2(p.alt, dist) / D2R : A.glide;
  return { t, ias: p.v / KT, gs: p.gs / KT, alt: Math.max(0, p.alt * 3.28084), vs: p.vs * 196.85, pitch: p.pitch, roll: p.bank, hdg: (runway ? 270 : 0) - p.heading, trk: -(p.heading - (p.crab || 0)), course: runway ? 270 : 0, aoa: air ? p.pitch + gam : p.pitch,
    aoaRef: type.approach.aoa, drift: -(p.crab || 0), fuel: state.ac.fuelPct / 100 * type.fuelMax, fuelMax: type.fuelMax, mass: A.mass, eng, gear: state.ac.gear, dmg: state.ac, phase: p.phase, s: p.s, x: p.x, L: S.L, W: S.W, runway, stop: A.td + A.rollout,
    head: S.head || 0, cross: S.cross || 0, loc: Math.max(-2.5, Math.min(2.5, p.x / Math.max(6, Math.abs(dist) * .012))), gsDev: air ? Math.max(-2.5, Math.min(2.5, (ang - A.glide) / .35)) : 0, cable: !!A.cable, vapp: A.vapp, vertical: A.mode === 'VERTICAL' };
}
const proj = V3();
function cockpitHUD(p, cv, cam, w, h) {
  const runway = state.site === 'runway', c = type.model.cockpit;
  proj.copy(model.body.localToWorld(V3(c.x, c.y, c.z + 2000))); const behind = cam.worldToLocal(tmp.copy(proj)).z > 0; proj.project(cam);
  const ppd = (h / 2) / Math.tan(cam.fov * D2R / 2) * D2R, gam = Math.atan2(-p.vs, Math.max(1, p.gs)) / D2R;
  let papi = null;
  if (runway && field && p.s < RUNWAY.aim) {
    const pos = model.group.position, d = Math.hypot(pos.x + 30, pos.z + RUNWAY.aim), e = Math.atan2(pos.y - .8, d) / D2R;
    papi = 'PAPI ' + [3.5, 3.17, 2.83, 2.5].map(a => (e > a ? 'W' : 'R')).join('');
  }
  drawHUD(cv, { type, compact: cv !== $('hud2d'), ppd, behind, cx: (proj.x * .5 + .5) * w, cy: (-proj.y * .5 + .5) * h, ias: p.v / KT, alt: p.alt, vs: p.vs, pitch: p.pitch, bank: p.bank,
    heading: (runway ? 270 : 0) - p.heading, aoa: p.alt > .3 ? p.pitch + gam : p.pitch, drift: -(p.crab || 0), glide: A.glide, phase: p.phase, runway, papi, vertical: A.mode === 'VERTICAL' });
}
// Picture-in-picture: the real cockpit and outside world, through the second camera.
function renderPip(p) {
  const H = canvas.clientHeight;
  if (!pipRect) { const a = $('pipView').getBoundingClientRect(), c = canvas.getBoundingClientRect(); pipRect = { x: a.left - c.left, y: a.top - c.top, w: a.width, h: a.height }; }
  if (pipRect.w < 8 || pipRect.y + pipRect.h < 0 || pipRect.y > H) return;
  const puffs = [smoke, sparks, wash], scale = puffs.map(q => q.mat.uniforms.uScale.value), refl = state.site === 'hangar' && bay.refl.visible;
  viewport.place(type, model.group, rig.look);
  viewport.render(pipRect, H, {
    before(cam, h) { const u = h / (2 * Math.tan(cam.fov * D2R / 2)); puffs.forEach(q => (q.mat.uniforms.uScale.value = u)); if (refl) bay.refl.visible = false; if (state.site === 'hangar') bay.update(cam.position); },
    after() { puffs.forEach((q, i) => (q.mat.uniforms.uScale.value = scale[i])); if (refl) bay.refl.visible = true; if (state.site === 'hangar') bay.update(camera.position); },
  });
  cockpitHUD(p, $('pipHud'), viewport.cam, pipRect.w, pipRect.h);
}
let last = performance.now(), lastUI = 0, frames = 0, fpsT = 0;
function frame(ms) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (ms - last) / 1000); last = ms;
  finish.uniforms.uTime.value = (ms % 10000) / 1000;
  const S = site(); let p = null; easeOffset(dt);
  if (lab) {
    model.update(dt, ms / 1000, { thrust: true });
    if (labMat) labMat.uniforms.uTime.value = (ms / 1000) / FLOW.slow;
    rig.update(dt, model.group, { site: S, A, type });
  } else {
    prevT = t;
    if (playing) { t += dt * speed; if (t > path.duration + 1.5) { t = prevT = 0; resetFx(); } }
    p = sampleAt(path, t);
    place(p, ms);
    model.update(dt, ms / 1000, { fast: p.alt > 1 || p.phase === 'DESCENT', thrust: p.phase === 'APPROACH' || p.phase === 'DESCENT' || (p.phase === 'ROLLOUT' && p.v > 10) });
    rig.update(dt, model.group, { site: S, A, type, env: field });
    if (playing) effects(p);
    if (simMat) { flowClock += dt * speed * p.v / Math.max(1, A.vapp * KT) / 4; simMat.uniforms.uTime.value = flowClock; simMat.uniforms.uOpacity.value = Math.min(1, p.v / (A.vapp * KT * .6)) * (p.phase === 'STOPPED' ? 0 : 1); }
    if (state.site === 'hangar') { bay.tick(ms); bay.update(camera.position); if (frames % 12 === 0) pickShadowSpots(); }
    else if (field) { field.tick(ms, model.group.position); field.follow(model.group.position, camera.position); }
    if (rig.mode === 'COCKPIT') cockpitHUD(p, $('hud2d'), camera, canvas.clientWidth, canvas.clientHeight);
    const shown = rig.mode === 'COCKPIT' || pipOn();
    if (shown || lastDraw < 0) { model.cockpit.draw(instrumentState(p), ms, lastDraw < 0 ? 0 : quality === 'LOW' ? 160 : 80); lastDraw = ms; }
    if (shown && dt > 0) { model.cockpit.controls(dt, (p.pitch - roll0.pitch) / Math.max(dt, 1 / 120), p.bank); roll0.pitch = p.pitch; }
    for (const o of pathG.children) {
      if (o.userData.approach) o.visible = rig.mode !== 'CHASE';   // the chase camera sits on the glide path
      else if (o.userData.ghost) {                                   // the stop-point ghost fades out as the aircraft arrives on it
        const k = Math.min(1, Math.max(0, (o.position.distanceTo(model.group.position) - type.length * .3) / type.length));
        o.visible = k > .02; o.traverse(m => { if (m.isMesh) m.material.opacity = .1 * k; });
      }
    }
    if (ms - lastUI > 50) {
      lastUI = ms; hud(p);
      if (panels) drawMap($('map'), S, type, A, path, p);
      drawProfile($('prof'), path, t);
      if (playing) $('scrub').value = 1000 * Math.min(1, t / path.duration);
    }
  }
  const ppu = renderer.domElement.height / (2 * Math.tan(camera.fov * D2R / 2));
  smoke.update(dt, ppu); sparks.update(dt, ppu); wash.update(dt, ppu);
  interior.enabled = rig.inside && !lab; finish.uniforms.uCA.value = interior.enabled ? .0003 : .0012;
  composer.render();
  if (p && pipOn()) renderPip(p);
  frames++; if (ms - fpsT > 1000) { $('fps').textContent = `${frames} fps`; frames = 0; fpsT = ms; }
  if (!$('loading').classList.contains('done')) $('loading').classList.add('done');
}
function pickShadowSpots() {
  if (!bay || !renderer.shadowMap.enabled) return;
  const p = model.group.position, near = [...bay.spots].sort((a, b) => a.position.distanceToSquared(p) - b.position.distanceToSquared(p)).slice(0, 2);
  for (const l of bay.spots) l.castShadow = near.includes(l);
}
scene.traverse(o => { if (o.isLight) o.layers.enableAll(); });
renderPresets(); applyPreset('NOMINAL'); setMode('ORBIT'); requestAnimationFrame(frame);
window.__three = { renderer, scene, camera, rig, viewport };
window.__ops = {
  settle() { const k = rig.kick; if (!lab) place(sampleAt(path, t), performance.now()); for (let i = 0; i < 8; i++) rig.update(1, model.group, { site: site(), A, type, env: field }); rig.kick = k; off.x = off.tx; off.y = off.ty; applyOffset(); },
  setMode, setLab, setPip, get pip() { return pipOn(); }, instruments: () => instrumentState(sampleAt(path, t)), setOverlays, setPanels, setAirflow, setSite, applyPreset, setPlaying, state, FLOW, SHOW, scheduleFlow,
  pick(id) { state.type = id; applyPreset('NOMINAL', true); }, ids: Object.keys(AIRCRAFT), presets: () => Object.keys(PRESETS[state.site]), get model() { return model; }, get lab() { return lab; }, get t() { return t; }, set t(v) { t = prevT = v; }, get path() { return path; }, get A() { return A; },
};
