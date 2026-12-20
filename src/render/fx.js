import * as THREE from 'three';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { dotTex } from './textures.js';

// Display-space finishing: lens vignette, slight chromatic aberration at the edges and fine film grain.
export const makeFinish = () => new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uGrain: { value: .022 }, uVig: { value: .34 }, uCA: { value: .0012 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uGrain, uVig, uCA; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uTime) * 43758.5453); }
    void main(){
      vec2 d = vUv - .5; float r = dot(d, d); vec2 o = d * uCA * (1.0 + r * 4.0);
      vec3 c = vec3(texture2D(tDiffuse, vUv + o).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - o).b);
      c *= 1.0 - uVig * smoothstep(.08, .55, r * 1.6);
      c += (h(vUv * vec2(1920.0, 1080.0)) - .5) * uGrain;
      gl_FragColor = vec4(c, 1.0);
    }`,
});

// Ring-buffer particle system: tyre smoke, belly sparks, rotor-wash dust.
export class Puffs {
  constructor(scene, { n = 300, size = 2, color = 0xdde4e8, additive = false, grow = 2.2, drag = .98, gravity = 0, opacity = .5 }) {
    Object.assign(this, { n, size, grow, drag, gravity, opacity, i: 0 });
    this.pos = new Float32Array(n * 3).fill(-1e4); this.vel = new Float32Array(n * 3); this.age = new Float32Array(n).fill(1e9); this.life = new Float32Array(n).fill(1);
    this.aSize = new Float32Array(n); this.aAlpha = new Float32Array(n);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('aSize', new THREE.BufferAttribute(this.aSize, 1)); g.setAttribute('aAlpha', new THREE.BufferAttribute(this.aAlpha, 1));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: dotTex() }, uColor: { value: new THREE.Color(color) }, uScale: { value: 800 } },
      vertexShader: 'attribute float aSize; attribute float aAlpha; varying float vA; uniform float uScale; void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale / -mv.z; gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform sampler2D map; uniform vec3 uColor; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(uColor, t.a * vA);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false; scene.add(this.points);
  }
  emit(p, v, life) {
    const k = this.i++ % this.n;
    this.pos[k * 3] = p.x; this.pos[k * 3 + 1] = p.y; this.pos[k * 3 + 2] = p.z;
    this.vel[k * 3] = v.x; this.vel[k * 3 + 1] = v.y; this.vel[k * 3 + 2] = v.z; this.age[k] = 0; this.life[k] = life;
  }
  reset() { this.age.fill(1e9); this.aAlpha.fill(0); this.points.geometry.attributes.aAlpha.needsUpdate = true; }
  update(dt, pxPerUnit) {
    this.mat.uniforms.uScale.value = pxPerUnit;
    for (let k = 0; k < this.n; k++) {
      if (this.age[k] > this.life[k]) { this.aAlpha[k] = 0; continue; }
      this.age[k] += dt; const u = Math.min(1, this.age[k] / this.life[k]);
      this.vel[k * 3] *= this.drag; this.vel[k * 3 + 1] = this.vel[k * 3 + 1] * this.drag + this.gravity * dt; this.vel[k * 3 + 2] *= this.drag;
      for (let a = 0; a < 3; a++) this.pos[k * 3 + a] += this.vel[k * 3 + a] * dt;
      if (this.pos[k * 3 + 1] < .05) { this.pos[k * 3 + 1] = .05; this.vel[k * 3 + 1] *= -.3; }
      this.aSize[k] = this.size * (1 + u * this.grow); this.aAlpha[k] = this.opacity * (1 - u) * (1 - u);
    }
    const a = this.points.geometry.attributes; a.position.needsUpdate = a.aSize.needsUpdate = a.aAlpha.needsUpdate = true;
  }
}
