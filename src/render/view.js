// Cockpit rendering on the app's single WebGLRenderer and scene: no second context, no duplicated models.
//
//  world pass     everything outside, near plane 15 cm (kilometres of runway keep their depth precision)
//  interior pass  depth cleared, only the cockpit layer, near plane 2 cm
//
// Full screen: the world pass is the app's normal RenderPass and InteriorPass follows it in the composer.
// Picture-in-picture: both passes go to a small multisampled target, which is tone-mapped into a scissored
// rectangle of the same canvas. Shadow maps from the main view are reused, not rendered again.
import * as THREE from 'three';
import { Pass } from 'three/examples/jsm/postprocessing/Pass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { LAYER } from './cockpit/index.js';

export const EYE = { fov: 66, down: -10, near: .15 };
const D2R = Math.PI / 180, Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ');

// Pilot's eye: design eye point of the type, resting gaze slightly below the boresight, plus head movement.
export function eyePose(type, group, look, pos, dir, up) {
  const c = type.model.cockpit; group.updateMatrixWorld(true);
  pos.set(-c.x, c.y, -c.z).applyMatrix4(group.matrixWorld);            // model frame -> aircraft group (body is turned 180°)
  Q.copy(group.quaternion).multiply(new THREE.Quaternion().setFromEuler(E.set((EYE.down + look.pitch) * D2R, look.yaw * D2R, 0)));
  dir.set(0, 0, -1).applyQuaternion(Q); up.set(0, 1, 0).applyQuaternion(Q);
}

function drawInterior(renderer, scene, cam, target) {
  const mask = cam.layers.mask, near = cam.near, bg = scene.background, auto = renderer.autoClear, sh = renderer.shadowMap.autoUpdate;
  cam.layers.set(LAYER.COCKPIT); cam.near = .02; cam.updateProjectionMatrix(); scene.background = null; renderer.autoClear = false; renderer.shadowMap.autoUpdate = false;
  renderer.setRenderTarget(target); renderer.clearDepth(); renderer.render(scene, cam);
  cam.layers.mask = mask; cam.near = near; cam.updateProjectionMatrix(); scene.background = bg; renderer.autoClear = auto; renderer.shadowMap.autoUpdate = sh;
}

export class InteriorPass extends Pass {
  constructor(scene, cam) { super(); this.scene = scene; this.cam = cam; this.needsSwap = false; this.enabled = false; }
  render(renderer, write, read) { drawInterior(renderer, this.scene, this.cam, this.renderToScreen ? null : read); }
}

export class CockpitViewport {
  constructor(renderer, scene) {
    this.r = renderer; this.scene = scene; this.cam = new THREE.PerspectiveCamera(EYE.fov + 4, 1.6, EYE.near, 30000); this.cam.layers.set(LAYER.WORLD);
    this.out = new OutputPass(); this.out.renderToScreen = true; this.rt = null; this.samples = 4; this.skip = false; this.n = 0; this.up = new THREE.Vector3(); this.dir = new THREE.Vector3();
  }
  // q: { samples, every } — every = 2 renders the scene on alternate frames (the last image is still shown)
  configure(q) { this.every = q.every; if (this.samples !== q.samples) { this.samples = q.samples; this.dispose(); } }
  dispose() { this.rt?.dispose(); this.rt = null; }
  place(type, group, look) { eyePose(type, group, look, this.cam.position, this.dir, this.up); this.cam.up.copy(this.up); this.cam.lookAt(this.dir.add(this.cam.position)); this.cam.updateMatrixWorld(true); }
  // rect in CSS pixels relative to the canvas (origin top left)
  size(rect) {
    const pr = Math.min(this.r.getPixelRatio(), 2), w = Math.max(2, Math.round(rect.w * pr)), h = Math.max(2, Math.round(rect.h * pr));
    if (!this.rt) this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: this.samples }); else if (this.rt.width !== w || this.rt.height !== h) this.rt.setSize(w, h); else return;
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.n = 0;
  }
  render(rect, H, hooks = {}) {
    const r = this.r; this.size(rect);
    if (this.n++ % this.every === 0) {
      const auto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; hooks.before?.(this.cam, this.rt.height);
      r.setRenderTarget(this.rt); r.clear(); r.render(this.scene, this.cam); drawInterior(r, this.scene, this.cam, this.rt);
      hooks.after?.(); r.shadowMap.autoUpdate = auto;
    }
    const y = H - rect.y - rect.h; r.setRenderTarget(null); r.setViewport(rect.x, y, rect.w, rect.h); r.setScissor(rect.x, y, rect.w, rect.h); r.setScissorTest(true);
    this.out.render(r, null, this.rt); r.setScissorTest(false); r.setViewport(0, 0, r.domElement.clientWidth, H);
  }
}
