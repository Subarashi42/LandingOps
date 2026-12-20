// Cockpit assembly: materials, caching, live instruments and control movement. One instance per aircraft
// type, reused across rebuilds (sliders rebuild the airframe, never the cockpit).
import * as THREE from 'three';
import { buildInterior, buildPilot } from './interior.js';

// Render layers: 0 = world, 1 = cockpit pass (drawn after a depth clear, with a close near plane),
// 2 = only seen from outside (pilot figure, outer glass tint).
export const LAYER = { WORLD: 0, COCKPIT: 1, OUTSIDE: 2 };
const std = (o, e = .85) => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, envMapIntensity: e, ...o });
const shared = {};
const base = () => (shared.m ||= {
  matte: std({ roughness: .82, metalness: .05 }), liner: std({ roughness: .9 }, .7), fabric: std({ roughness: 1 }, .5), gloss: std({ roughness: .42 }, .8), metal: std({ roughness: .38, metalness: .85 }, 1),
  mirror: std({ roughness: .06, metalness: 1 }, 1.2), lamp: new THREE.MeshBasicMaterial({ vertexColors: true }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xbfffe0, roughness: .04, metalness: 0, transparent: true, opacity: .1, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: .35, specularIntensity: .6 }),   // coated combiner: no glare off hangar lamps
});

const ENV = { matte: .85, liner: .75, fabric: .5, gloss: .8, metal: 1, plate: .85 };   // open sky fills the cockpit; the night hangar does not
const cache = new Map();
export function cockpitFor(type, lite = false) {
  if (cache.has(type.id)) return cache.get(type.id);
  const e = type.model.cockpit, r = buildInterior(type, lite), group = new THREE.Group(), seatG = new THREE.Group(), stick = new THREE.Group();
  const screen = new THREE.MeshStandardMaterial({ color: 0x050505, emissive: 0xffffff, emissiveMap: r.inst.tex, emissiveIntensity: 1, roughness: .22, metalness: 0, envMapIntensity: .25 });
  const plate = new THREE.MeshStandardMaterial({ map: r.tex.map, emissiveMap: r.tex.legend, emissive: 0xffffff, emissiveIntensity: 0, roughness: .8, metalness: .05, envMapIntensity: .85, vertexColors: true });
  const mats = { ...base(), screen, plate };
  seatG.add(...r.kit.build(mats)); if (r.stick.bins.size) { stick.add(...r.stick.build(mats)); stick.position.set(...(r.stick.origin || [0, 0, 0])); seatG.add(stick); }
  group.add(seatG); group.position.set(e.x, e.y, e.z); group.rotation.y = Math.PI;
  const pilot = new THREE.Group(); pilot.add(...buildPilot(type).build(mats)); pilot.position.copy(group.position); pilot.rotation.y = Math.PI;
  group.traverse(o => { if (o.isMesh) { o.castShadow = !o.material.transparent; o.receiveShadow = true; o.layers.enable(LAYER.COCKPIT); if (o.material.transparent) o.renderOrder = 5; } });
  pilot.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.layers.set(LAYER.OUTSIDE); } });
  let px = 0, pz = 0;
  const api = { group, pilot, layout: r.layout, inst: r.inst, tris: () => { let n = 0; group.traverse(o => { if (o.isMesh) n += o.geometry.index.count / 3; }); return n; },
    setDay(day) { for (const k of ['matte', 'liner', 'fabric', 'gloss', 'metal', 'plate']) mats[k].envMapIntensity = ENV[k] * (day ? 1.7 : 1); mats.glass.envMapIntensity = day ? .35 : .04; screen.emissiveIntensity = day ? 2.1 : .95; plate.emissiveIntensity = day ? 0 : .55; },
    draw: (s, now, every) => r.inst.draw(s, now, every),
    controls(dt, pitchRate, roll) { if (!r.stick.origin || r.stick.yokes) return; const k = 1 - Math.exp(-dt * 8); px += (THREE.MathUtils.clamp(pitchRate * .02, -.12, .12) - px) * k; pz += (THREE.MathUtils.clamp(-roll * .03, -.14, .14) - pz) * k; stick.rotation.set(px, 0, pz); } };
  cache.set(type.id, api); return api;
}
