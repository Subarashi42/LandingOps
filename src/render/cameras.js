import * as THREE from 'three';
import { EYE, eyePose } from './view.js';
import { LAYER } from './cockpit/index.js';

export const MODES = ['ORBIT', 'CHASE', 'COCKPIT', 'TOWER', 'TOP', 'DOOR'];
export const modeLabel = (m, runway) => (m === 'DOOR' ? (runway ? 'Threshold' : 'Door') : m.charAt(0) + m.slice(1).toLowerCase());
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export class CameraRig {
  constructor(cam, el) {
    Object.assign(this, { cam, mode: 'ORBIT', yaw: .9, pitch: .45, zoom: 1, auto: true, kick: 0, pos: V(0, 60, 200), tgt: V(), up: V(0, 1, 0), fov: 45, tr: null, fresh: true, inside: false, look: { yaw: 0, pitch: 0 }, out: V(0, 60, 200) });
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let d = null;
    el.addEventListener('pointerdown', e => { d = [e.clientX, e.clientY]; this.auto = false; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointerup', () => (d = null));
    el.addEventListener('pointermove', e => {
      if (!d) return;
      if (this.mode === 'COCKPIT') { this.turn(e.clientX - d[0], e.clientY - d[1]); d = [e.clientX, e.clientY]; return; }
      this.yaw -= (e.clientX - d[0]) * .008;
      this.pitch = THREE.MathUtils.clamp(this.pitch + (e.clientY - d[1]) * .006, .03, 1.45);
      d = [e.clientX, e.clientY];
    });
    el.addEventListener('wheel', e => { e.preventDefault(); this.zoom = THREE.MathUtils.clamp(this.zoom * (1 + e.deltaY * .001), .25, 4); }, { passive: false });
  }
  // Head movement in the cockpit (pixels dragged), within what a strapped-in pilot can do.
  turn(dx, dy, k = .16) { const l = this.look; l.yaw = THREE.MathUtils.clamp(l.yaw + dx * k, -135, 135); l.pitch = THREE.MathUtils.clamp(l.pitch + dy * k, -55, 70); }
  centre() { this.look.yaw = this.look.pitch = 0; }
  // Changing view glides from the old camera to the new one, measured relative to the moving aircraft.
  set(m) {
    if (m !== this.mode) { this.fresh = true; this.tr = this.calm || !this.ap ? null : { t: 0, pos: this.out.clone().sub(this.ap), tgt: this.outT.clone().sub(this.ap), up: this.cam.up.clone(), fov: this.cam.fov }; this.centre(); }
    this.mode = m; this.zoom = 1;
  }

  // ac: aircraft group (faces -z). ctx: { site, A, type, env }  (env = airfield api for the runway)
  update(dt, ac, { site, A, type, env }) {
    ac.updateMatrixWorld(true);
    const runway = site.kind === 'runway', { L, W } = site, H = site.H || 30, ap = ac.getWorldPosition(V()), len = type.length;
    let p, t, f = 45, k = 1 - Math.exp(-dt * 5), up = V(0, 1, 0);
    switch (this.mode) {
      case 'ORBIT': {
        if (this.auto) this.yaw = .9 + .25 * Math.sin(performance.now() / 6000);
        const cp = Math.cos(this.pitch);
        if (runway) {                                         // orbit follows the aircraft outdoors
          const d = Math.max(30, len * 2.6) * this.zoom; t = ap.clone(); t.y = Math.max(1, t.y);
          p = V(t.x + d * Math.sin(this.yaw) * cp, t.y + d * Math.sin(this.pitch), t.z + d * Math.cos(this.yaw) * cp); k = 1 - Math.exp(-dt * 8);
        } else {
          const out = Math.max(0, ap.z);                       // aircraft still outside the door: widen and lead toward it
          const c = V(0, H * .3 + Math.min(ap.y, 60) * .35 * Math.min(1, out / 40), -L * .44 + out * .7), d = (Math.max(L, W * 1.6) * .72 + 30 + len * .8 + out * 1.0) * this.zoom;
          p = V(c.x + d * Math.sin(this.yaw) * cp, c.y + d * Math.sin(this.pitch), c.z + d * Math.cos(this.yaw) * cp); t = c;
        }
        break;
      }
      case 'LAB': {
        if (this.auto) this.yaw = .85 + .3 * Math.sin(performance.now() / 7000);
        const d = len * 2.4 * this.zoom, cp = Math.cos(this.pitch);
        t = V(0, 1, 0); p = V(d * Math.sin(this.yaw) * cp, 1 + d * Math.sin(this.pitch), d * Math.cos(this.yaw) * cp); break;
      }
      case 'CHASE':
        p = ac.localToWorld(V(0, len * .28 + 1.6, len * 1.15 + 6).multiplyScalar(this.zoom)); t = ac.localToWorld(V(0, 0, -len * 2)); f = 55;
        if (p.y < .8) p.y = .8; break;
      case 'COCKPIT': {
        const dir = V(); p = V(); eyePose(type, ac, this.look, p, dir, up); t = dir.multiplyScalar(40).add(p);
        this.zoom = THREE.MathUtils.clamp(this.zoom, .5, 1.25); f = EYE.fov * this.zoom; k = 1; break;
      }
      case 'TOWER':
        if (runway && env) {                                  // real tower cab, telephoto on the aircraft
          p = env.tower.clone(); t = ap; const dist = p.distanceTo(ap);
          f = THREE.MathUtils.clamp(2 * Math.atan(len * 2.2 / dist) * 180 / Math.PI, 3, 50); k = 1 - Math.exp(-dt * 10);
        } else {                                              // high corner just under the curved roof
          const x = -(W / 2 - 2.5), E = H * .72, ry = E + (H - E) * Math.sqrt(Math.max(0, 1 - (x / (W / 2)) ** 2));
          p = V(x, Math.max(3, ry - 1.4), -(A.td + A.rollout * .4)); t = ap; f = 55;
        }
        break;
      case 'TOP': {
        if (runway) { const d = Math.max(120, len * 9) * this.zoom; p = V(ap.x, ap.y + d, ap.z - .01); t = V(ap.x, 0, ap.z); up = V(-1, 0, 0); f = 40; }
        else {                                                // frame the bay, stretched to include an aircraft still outside
          const z0 = -L * 1.02, z1 = Math.max(L * .02, ap.z + len * .6), span = z1 - z0, zc = (z0 + z1) / 2;
          const asp = this.cam.aspect, d = (span * 1.06) / (2 * Math.tan(THREE.MathUtils.degToRad(22.5)) * asp) * this.zoom;
          p = V(0, Math.max(d, H + 5) + Math.max(0, ap.y) * .7, zc); t = V(0, 0, zc); up = V(-1, 0, 0);
        }
        break;
      }
      case 'FREE': p = this.fp || V(0, 50, 100); t = this.ft || V(); f = this.ff || 45; k = 1; break;   // debug / inspection only
      case 'DOOR':
        if (runway && env) { p = env.threshold.clone(); t = ap; const dist = p.distanceTo(ap); f = THREE.MathUtils.clamp(2 * Math.atan(len * 2 / dist) * 180 / Math.PI, 6, 60); }
        else { p = V(0, Math.max(H * .4, 2), Math.max(10, len)); t = ap; f = 55; }
        break;
    }
    if (this.fresh) { this.pos.copy(p); this.tgt.copy(t); this.fov = f; this.fresh = false; } else { this.pos.lerp(p, k); this.tgt.lerp(t, k); this.fov += (f - this.fov) * k; }
    const pos = this.out.copy(this.pos), tgt = this.tgt.clone(); let fov = this.fov, q = this.tr;
    if (q && pos.distanceTo(q.pos.clone().add(ap)) > 420) q = this.tr = null;       // far apart (tower, threshold): cut instead of racing across the field
    if (q) {
      q.t = Math.min(1, q.t + dt / .85); const e = q.t * q.t * q.t * (q.t * (q.t * 6 - 15) + 10);
      pos.copy(q.pos).add(ap).lerp(this.pos, e); tgt.copy(q.tgt).add(ap).lerp(this.tgt, e); up.lerpVectors(q.up, up, e).normalize(); fov = q.fov + (fov - q.fov) * e; if (q.t >= 1) this.tr = null;
    }
    this.ap = ap; this.outT = tgt; this.cam.up.copy(up); this.cam.position.copy(pos);
    if (this.kick > .002) {
      const a = (this.mode === 'COCKPIT' ? .02 : Math.min(.8, .008 * pos.distanceTo(ap))) * this.kick;
      this.cam.position.add(V((Math.random() - .5) * a, (Math.random() - .5) * a, (Math.random() - .5) * a)); this.kick *= Math.exp(-dt * 5);
    }
    this.cam.lookAt(tgt);
    // inside the glass: hide the pilot figure and draw the interior in its own close-up pass
    this.inside = this.mode === 'COCKPIT' && pos.distanceTo(p) < .3; this.cam.layers.set(LAYER.WORLD); if (!this.inside) this.cam.layers.enable(LAYER.OUTSIDE);
    // near plane scales with viewing distance: keeps depth precision for runway paint at kilometres
    const near = this.mode === 'COCKPIT' ? (this.tr ? .05 : EYE.near) : THREE.MathUtils.clamp(Math.min(pos.distanceTo(tgt), this.tr ? pos.distanceTo(ap) : 1e9) * .015, .1, runway ? 8 : 2);
    if (Math.abs(this.cam.fov - fov) > .01 || Math.abs(this.cam.near - near) > near * .1) { this.cam.fov = fov; this.cam.near = near; this.cam.updateProjectionMatrix(); }
  }
}
