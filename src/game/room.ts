// Everything outside the tank: the desk, the reading lamp that lights it all,
// the shelves and the window behind, and what the clockmaker left lying about.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import { Batch, gearGeometry } from './shapes';
import { blueprint, glow, nightWindow, shelves, wood, type Surface } from './textures';

/** Where the lamp's shade hangs: the thing the player points at. */
export const LAMP_AT = new THREE.Vector3(-2.7, 6.3, 2.7);

const LAMP_POWER = 215;
const BOUNCE = 1.5;

export interface Room {
  group: THREE.Group;
  /** `on` is how brightly the lamp burns, 0 to 1. */
  update(dt: number, clock: number, on: number, focus: boolean): void;
}

/** A small painted room for polished things to reflect: a lamp, a cool window, warm wood. */
export function reflections(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 14);
  const at = dome.getAttribute('position');
  const colors = new Float32Array(at.count * 3);
  for (let i = 0; i < at.count; i += 1) {
    const t = Math.min(1, Math.max(0, at.getY(i) / 40 + 0.5));
    colors[i * 3] = 0.17 + t * 0.34;
    colors[i * 3 + 1] = 0.115 + t * 0.235;
    colors[i * 3 + 2] = 0.075 + t * 0.18;
  }
  dome.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  scene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const panel = (x: number, y: number, z: number, w: number, h: number, r: number, g: number, b: number) => {
    const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    material.color.setRGB(r, g, b);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
  };
  panel(-7, 11, 6, 6, 5, 9, 6, 3.1);
  panel(13, 5, 5, 4, 8, 0.9, 1.5, 2.9);
  panel(2, 7, 14, 12, 3.2, 3.6, 2.7, 1.8);
  panel(5, 1.5, 15, 3, 5, 1.6, 1.1, 0.7);
  panel(-13, 2, 9, 3, 8, 1.1, 0.7, 0.4);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const texture = generator.fromScene(scene, 0.035).texture;
  generator.dispose();
  return texture;
}

export function buildRoom(kit: Kit, brass: THREE.MeshStandardMaterial, metal: Surface): Room {
  const group = new THREE.Group();
  const add = <T extends THREE.Object3D>(thing: T, x = 0, y = 0, z = 0): T => { thing.position.set(x, y, z); group.add(thing); return thing; };
  const shadows = <T extends THREE.Mesh>(mesh: T): T => { mesh.castShadow = true; mesh.receiveShadow = true; return mesh; };

  // ---- the desk ---------------------------------------------------------------
  const oak = wood(kit, 101, '#4a2412', '#8a5230');
  for (const texture of [oak.map, oak.bump, oak.rough]) texture.repeat.set(5, 15);
  const desk = new THREE.Mesh(new THREE.PlaneGeometry(60, 72), new THREE.MeshStandardMaterial({ map: oak.map, bumpMap: oak.bump, bumpScale: 0.6, roughnessMap: oak.rough, roughness: 0.6, metalness: 0.02, color: 0xb98a68 }));
  desk.rotation.x = -Math.PI / 2;
  desk.receiveShadow = true;
  add(desk, 0, 0, 24);
  // A leather mat under the tank.
  const mat = shadows(new THREE.Mesh(new RoundedBoxGeometry(9.6, 0.05, 5.6, 2, 0.02), new THREE.MeshStandardMaterial({ color: 0x20403a, bumpMap: metal.rough, bumpScale: 1.6, roughness: 0.78 })));
  add(mat, 0, 0.02, 0.5);

  // ---- the back of the room ------------------------------------------------------
  const books = shelves(kit);
  books.repeat.set(3, 1.6);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(64, 26), new THREE.MeshStandardMaterial({ map: books, roughness: 0.95, color: 0x9a8574, emissiveMap: books, emissive: 0xffb070, emissiveIntensity: 0.16 }));
  add(wall, 0, 8, -12);
  const pane = new THREE.MeshBasicMaterial({ map: nightWindow(kit), color: 0xc4d2ea });
  add(new THREE.Mesh(new THREE.PlaneGeometry(6, 9), pane), 10.2, 7.6, -11.9);

  // ---- the lamp ------------------------------------------------------------------------
  const lamp = new THREE.Group();
  group.add(lamp);
  const foot = new THREE.Vector3(-5.5, 0, -0.9);
  const stem = new THREE.CatmullRomCurve3([foot.clone().setY(0.3), new THREE.Vector3(-5.6, 3, -0.8), new THREE.Vector3(-5.3, 6.2, -0.2), new THREE.Vector3(-4.5, 7.6, 1.1), new THREE.Vector3(-3.6, 7.5, 2.5), LAMP_AT.clone().add(new THREE.Vector3(-0.27, 0.56, 0.28))]);
  const fitting = new Batch();
  fitting.add(new THREE.TubeGeometry(stem, 70, 0.075, 12), 0, 0, 0);
  fitting.add(new THREE.CylinderGeometry(0.8, 0.95, 0.16, 40), foot.x, 0.1, foot.z);
  fitting.add(new THREE.CylinderGeometry(0.42, 0.74, 0.14, 40), foot.x, 0.24, foot.z);
  fitting.add(new THREE.CylinderGeometry(0.13, 0.22, 0.34, 24), foot.x, 0.42, foot.z);
  fitting.add(new THREE.SphereGeometry(0.15, 18, 12), -5.42, 5.6, -0.42);
  lamp.add(shadows(fitting.mesh(brass)));

  const head = new THREE.Group();
  head.position.copy(LAMP_AT);
  const target = new THREE.Vector3(0.5, 1.6, -0.3);
  head.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), target.clone().sub(LAMP_AT).normalize());
  // The shade hangs a little straighter than the light it throws.
  head.quaternion.slerp(new THREE.Quaternion(), 0.12);
  lamp.add(head);
  const outline = [[0.13, 0.52], [0.2, 0.5], [0.3, 0.42], [0.62, 0.24], [0.86, 0.02], [0.92, -0.16], [0.93, -0.2]].map(([x, y]) => new THREE.Vector2(x, y));
  const enamel = new THREE.MeshStandardMaterial({ color: 0x14614a, bumpMap: metal.bump, bumpScale: 0.25, roughness: 0.2, metalness: 0.15, envMapIntensity: 1.3, emissive: 0x2a8a5c, emissiveIntensity: 0.1 });
  const shade = new THREE.Mesh(new THREE.LatheGeometry(outline.slice().reverse(), 48), enamel);
  shade.castShadow = false;
  // Lit from inside, so it is as bright as it looks, whatever else is on.
  const lining = new THREE.MeshBasicMaterial({ color: 0xffc27a, side: THREE.BackSide });
  const liningLit = new THREE.Color(1.15, 0.78, 0.42);
  const inner = new THREE.Mesh(new THREE.LatheGeometry(outline.slice().reverse(), 48), lining);
  inner.scale.setScalar(0.975);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.028, 10, 60), brass);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.2;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, 0.24, 22), brass);
  cap.position.y = 0.58;
  const bulbMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const bulbLit = new THREE.Color(2.6, 2.0, 1.3);
  const cold = new THREE.Color(0.05, 0.045, 0.04);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 14), bulbMaterial);
  bulb.position.y = -0.02;
  head.add(shade, inner, rim, cap, bulb);

  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow(kit), color: 0xffb765, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.scale.setScalar(3.6);
  add(halo, LAMP_AT.x + 0.2, LAMP_AT.y - 0.45, LAMP_AT.z - 0.4);

  const beam = new THREE.SpotLight(0xffd7a2, LAMP_POWER, 40, 0.96, 0.7, 2);
  beam.position.copy(LAMP_AT);
  beam.target.position.copy(target);
  beam.castShadow = true;
  beam.shadow.camera.near = 1;
  beam.shadow.camera.far = 22;
  beam.shadow.bias = -0.0006;
  beam.shadow.normalBias = 0.025;
  beam.shadow.radius = 4;
  group.add(beam, beam.target);
  // The lamp's light come back off the desk and the shelves.
  // From high in front, so no hot spot of it lands on the glass.
  const bounce = new THREE.DirectionalLight(0xffc48c, BOUNCE);
  bounce.position.set(-2, 7.5, 8);
  group.add(bounce);
  const moon = new THREE.DirectionalLight(0x8fb4ff, 0.6);
  moon.position.set(8, 7, 3);
  group.add(moon);
  const sky = new THREE.HemisphereLight(0x9fb6d8, 0x3a2414, 0.4);
  group.add(sky);

  // ---- what lies on the desk -------------------------------------------------------------
  const leathers = [0x6e2b22, 0x2b3f5c, 0x3a4a2c];
  let up = 0.02;
  leathers.forEach((color, i) => {
    const thick = 0.32 + (i % 2) * 0.1;
    const wide = 2.5 - i * 0.24;
    const book = new Batch();
    book.add(new RoundedBoxGeometry(wide, 0.05, 1.8 - i * 0.1, 2, 0.02), 0, thick / 2, 0);
    book.add(new RoundedBoxGeometry(wide, 0.05, 1.8 - i * 0.1, 2, 0.02), 0, -thick / 2, 0);
    book.add(new THREE.CylinderGeometry(thick / 2 + 0.02, thick / 2 + 0.02, wide, 18, 1, false, 0, Math.PI), 0, 0, 0.88 - i * 0.05, 0, Math.PI, Math.PI / 2, 1, 1, 0.4);
    const covers = shadows(book.mesh(new THREE.MeshStandardMaterial({ color, bumpMap: metal.rough, bumpScale: 1, roughness: 0.66 })));
    const leaves = shadows(new THREE.Mesh(new THREE.BoxGeometry(wide - 0.12, thick - 0.03, 1.66 - i * 0.1), new THREE.MeshStandardMaterial({ color: 0xd9c8a0, map: metal.map, bumpMap: metal.bump, roughness: 0.9 })));
    const stack = new THREE.Group();
    stack.add(covers, leaves);
    stack.rotation.y = [-0.16, 0.12, -0.05][i];
    up += thick / 2 + 0.03;
    add(stack, 6.1, up, -0.2);
    up += thick / 2 + 0.03;
  });
  // Spare gears, a cup of tools and the drawing.
  const spare = new Batch();
  spare.add(gearGeometry(0.62, 22, 0.1, 'wedge', 0.12), -5.35, 0.07, 1.35, -Math.PI / 2);
  spare.add(gearGeometry(0.4, 16, 0.09, 'round', 0.1), -4.75, 0.17, 1.8, -Math.PI / 2 + 0.12, 0.1);
  spare.add(gearGeometry(0.27, 12, 0.08, 'round', 0.07), -5.95, 0.06, 2.1, -Math.PI / 2);
  spare.add(gearGeometry(0.5, 20, 0.1, 'crescent', 0.12), 6.05, up + 0.05, -0.1, -Math.PI / 2);
  spare.add(new THREE.CylinderGeometry(0.32, 0.27, 0.72, 28, 1, true), 5.1, 0.36, 2.7);
  spare.add(new THREE.TorusGeometry(0.32, 0.03, 8, 30), 5.1, 0.72, 2.7, Math.PI / 2);
  for (const [x, z, lean, tall] of [[5.0, 2.65, 0.16, 1.5], [5.2, 2.75, -0.2, 1.3], [5.12, 2.6, -0.05, 1.7]]) spare.add(new THREE.CylinderGeometry(0.022, 0.03, tall, 8), x, tall / 2 + 0.06, z, 0.08, 0, lean);
  const loose = brass.clone();
  loose.side = THREE.DoubleSide;
  group.add(shadows(spare.mesh(loose)));
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 2.15, 14, 10), new THREE.MeshStandardMaterial({ map: blueprint(kit), bumpMap: metal.rough, bumpScale: 0.4, roughness: 0.9, side: THREE.DoubleSide }));
  const curl = sheet.geometry.getAttribute('position');
  for (let i = 0; i < curl.count; i += 1) curl.setZ(i, 0.02 + Math.pow(Math.abs(curl.getX(i)) / 1.45, 4) * 0.16);
  sheet.geometry.computeVertexNormals();
  sheet.rotation.set(-Math.PI / 2, 0, 0.32);
  add(shadows(sheet), 3.0, 0.03, 4.4);

  // Dust turning in the lamplight.
  const motes = 110;
  const drift = new Float32Array(motes * 3);
  const random = (i: number, k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return s - Math.floor(s); };
  for (let i = 0; i < motes; i += 1) { drift[i * 3] = -5 + random(i, 1) * 9; drift[i * 3 + 1] = 1 + random(i, 2) * 6; drift[i * 3 + 2] = 1.8 + random(i, 3) * 4; }
  const dustShape = new THREE.BufferGeometry();
  const dustAt = new THREE.BufferAttribute(drift, 3);
  dustShape.setAttribute('position', dustAt);
  const dustMaterial = new THREE.PointsMaterial({ map: glow(kit), color: 0xffdca8, size: 0.05, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false });
  const dust = new THREE.Points(dustShape, dustMaterial);
  dust.frustumCulled = false;
  group.add(dust);

  // The quality setting can change in the middle of a run: the shadows and the dust follow it.
  let made = '';
  const settle = () => {
    if (made === kit.quality) return;
    made = kit.quality;
    beam.castShadow = made !== 'low';
    const detail = made === 'high' ? 2048 : 1024;
    beam.shadow.mapSize.set(detail, detail);
    beam.shadow.map?.dispose();
    beam.shadow.map = null;
    dustShape.setDrawRange(0, made === 'low' ? 40 : motes);
  };

  let lit = 1;
  return {
    group,
    update(dt, clock, on, focus) {
      settle();
      lit += (on - lit) * (1 - Math.exp(-dt * 11));
      beam.intensity = LAMP_POWER * lit;
      bounce.intensity = BOUNCE * lit + 0.05;
      moon.intensity = 0.6 + (1 - lit) * 0.7;
      sky.intensity = 0.4 - (1 - lit) * 0.1;
      bulbMaterial.color.copy(cold).lerp(bulbLit, lit);
      lining.color.copy(cold).lerp(liningLit, lit);
      enamel.emissiveIntensity = 0.1 * lit + (focus ? 0.12 + 0.38 * lit : 0);
      halo.material.opacity = 0.2 * lit;
      wall.material.emissiveIntensity = 0.03 + 0.13 * lit;
      dustMaterial.opacity = 0.4 * lit;
      if (!kit.reducedMotion) {
        for (let i = 0; i < motes; i += 1) {
          drift[i * 3 + 1] += dt * 0.03 * (0.4 + random(i, 4));
          drift[i * 3] += Math.sin(clock * 0.3 + i) * dt * 0.03;
          if (drift[i * 3 + 1] > 7) drift[i * 3 + 1] = 1;
        }
        dustAt.needsUpdate = true;
      }
    },
  };
}
