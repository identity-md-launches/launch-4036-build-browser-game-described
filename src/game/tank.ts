// The aquarium: a walnut base with three keys, the main spring and the music
// box behind two little windows, and above it the glass, with the gears that
// drive the fish on a plate at the back of the water.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import { GEARS, MAIN, type Machine } from './machine';
import { Batch, Coil, gearGeometry, keyGeometry, type Spokes } from './shapes';
import { cylinderTurn } from './sound';
import { GEAR_X, GEAR_Y } from './swim';
import { badge, makeRng, sand, type Surface } from './textures';

export const KEY_Y = 0.82;
export const KEY_Z = 1.86;
/** The outside of the front glass. */
export const GLASS_Z = 1.42;
export const SPRING_COLORS = [0xc8492c, 0xe0a53a, 0x2f9a94];

const SPOKES: Spokes[] = ['round', 'wedge', 'crescent', 'slot', 'many'];
const TINES = 22;
const GEAR_FRONT = -1.16;

export interface Tank {
  group: THREE.Group;
  /** `focus` lights up what the pointer is on: 0 to 2 a key, 3 to 5 a gear, or -1. */
  update(dt: number, clock: number, machine: Machine, focus: number, dark: number, calm: boolean): void;
  pluck(step: number): void;
  /** Sends light from a key up through its gear: a stroke, a full spring, a gear seating. */
  pulse(column: number, force: number): void;
  /** Opens the clam while the gears match. */
  open: number;
}

export function buildTank(kit: Kit, brass: THREE.MeshStandardMaterial, walnut: Surface, metal: Surface): Tank {
  const group = new THREE.Group();
  const add = <T extends THREE.Object3D>(thing: T, x = 0, y = 0, z = 0): T => { thing.position.set(x, y, z); group.add(thing); return thing; };

  // ---- the base ------------------------------------------------------------
  const timber = new THREE.MeshStandardMaterial({ map: walnut.map, bumpMap: walnut.bump, bumpScale: 1.2, roughnessMap: walnut.rough, roughness: 0.72, metalness: 0, color: 0xa86f48 });
  const hollow = new THREE.MeshStandardMaterial({ map: walnut.map, bumpMap: walnut.bump, color: 0x2a1a12, roughness: 0.95, side: THREE.BackSide });
  const windows = [-1.1, 1.1];
  const face = new THREE.Shape();
  face.moveTo(-3.86, 0.2); face.lineTo(3.86, 0.2); face.lineTo(3.86, 1.44); face.lineTo(-3.86, 1.44); face.closePath();
  for (const x of windows) { const hole = new THREE.Path(); hole.absellipse(x, KEY_Y, 0.52, 0.44, 0, Math.PI * 2, true); face.holes.push(hole); }
  const panel = new THREE.ExtrudeGeometry(face, { depth: 0.16, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 36 });
  // An extruded shape is textured by its own size: bring that to the grain of the wood.
  const panelUv = panel.getAttribute('uv');
  for (let i = 0; i < panelUv.count; i += 1) panelUv.setXY(i, panelUv.getX(i) * 0.16, panelUv.getY(i) * 0.3);
  const woods = new Batch();
  woods.add(panel, 0, 0, 1.56);
  woods.add(new RoundedBoxGeometry(7.72, 1.24, 0.3, 2, 0.04), 0, KEY_Y, -1.6);
  for (const x of [-3.71, 3.71]) woods.add(new RoundedBoxGeometry(0.3, 1.24, 3.1, 2, 0.04), x, KEY_Y, 0);
  woods.add(new RoundedBoxGeometry(7.98, 0.16, 3.72, 3, 0.06), 0, 0.2, 0);
  woods.add(new RoundedBoxGeometry(7.98, 0.14, 3.72, 3, 0.06), 0, 1.45, 0);
  group.add(woods.mesh(timber));
  const inside = new THREE.Mesh(new THREE.BoxGeometry(7.4, 1.2, 1.2), hollow);
  inside.receiveShadow = true;
  add(inside, 0, KEY_Y, 1.0);

  // ---- the brass that holds it together ------------------------------------
  const trims = new Batch();
  for (const x of [-3.5, 3.5]) for (const z of [-1.4, 1.4]) trims.add(new THREE.SphereGeometry(0.17, 18, 12), x, 0.09, z, 0, 0, 0, 1.25, 0.7, 1.25);
  trims.add(new RoundedBoxGeometry(7.36, 0.12, 0.13, 2, 0.04), 0, 1.58, 1.42);
  trims.add(new RoundedBoxGeometry(7.36, 0.12, 0.13, 2, 0.04), 0, 1.58, -1.42);
  for (const x of [-3.58, 3.58]) trims.add(new RoundedBoxGeometry(0.13, 0.12, 2.9, 2, 0.04), x, 1.58, 0);
  for (const z of [-1.42, 1.42]) {
    trims.add(new RoundedBoxGeometry(7.4, 0.13, 0.16, 2, 0.05), 0, 5.22, z);
    trims.add(new THREE.CylinderGeometry(0.04, 0.04, 7.2, 10), 0, 5.35, z, 0, 0, Math.PI / 2);
  }
  for (const x of [-3.6, 3.6]) {
    trims.add(new RoundedBoxGeometry(0.16, 0.13, 2.9, 2, 0.05), x, 5.22, 0);
    trims.add(new THREE.CylinderGeometry(0.04, 0.04, 2.8, 10), x, 5.35, 0, Math.PI / 2);
    for (const z of [-1.42, 1.42]) {
      trims.add(new THREE.CylinderGeometry(0.075, 0.075, 3.7, 16), x, 3.38, z);
      for (const y of [1.72, 1.8, 3.4, 5.02, 5.1]) trims.add(new THREE.TorusGeometry(0.085, 0.026, 8, 18), x, y, z, Math.PI / 2);
      trims.add(new THREE.CylinderGeometry(0.12, 0.09, 0.12, 16), x, 5.4, z);
      trims.add(new THREE.SphereGeometry(0.13, 18, 14), x, 5.57, z);
      trims.add(new THREE.ConeGeometry(0.045, 0.14, 12), x, 5.74, z);
    }
  }
  // A crest over the middle of the front rail.
  const crest = new THREE.Mesh(gearGeometry(0.3, 16, 0.06, 'round', 0.1), brass);
  crest.castShadow = true;
  add(crest, 0, 5.38, 1.46);
  trims.add(new THREE.SphereGeometry(0.09, 14, 10), 0, 5.38, 1.5);
  for (const side of [-1, 1]) for (let i = 0; i < 3; i += 1) trims.add(new THREE.TorusGeometry(0.17 - i * 0.04, 0.028, 8, 20, Math.PI), side * (0.5 + i * 0.27), 5.32, 1.46);
  // Rims of the two windows, the escutcheons round the keys, and screws.
  for (const x of windows) {
    trims.add(new THREE.TorusGeometry(0.5, 0.042, 10, 48), x, KEY_Y, 1.75, 0, 0, 0, 1.06, 0.9, 1);
    for (let i = 0; i < 6; i += 1) { const a = (i / 6) * Math.PI * 2; trims.add(new THREE.SphereGeometry(0.03, 8, 6), x + Math.cos(a) * 0.62, KEY_Y + Math.sin(a) * 0.54, 1.74, 0, 0, 0, 1, 1, 0.5); }
  }
  for (const x of GEAR_X) {
    trims.add(new THREE.CylinderGeometry(0.2, 0.26, 0.1, 28), x, KEY_Y, 1.78, Math.PI / 2);
    for (let i = 0; i < 4; i += 1) { const a = Math.PI / 4 + (i / 4) * Math.PI * 2; trims.add(new THREE.SphereGeometry(0.026, 8, 6), x + Math.cos(a) * 0.36, KEY_Y + Math.sin(a) * 0.36, 1.76, 0, 0, 0, 1, 1, 0.6); }
  }
  for (const x of [-3.55, 3.55]) for (const y of [0.44, 1.2]) trims.add(new THREE.SphereGeometry(0.045, 10, 8), x, y, 1.74, 0, 0, 0, 1, 1, 0.5);
  group.add(trims.mesh(brass));

  // ---- the keys, each over a disc in the colour of its shoal ------------------
  const keyShape = [keyGeometry(0.4), keyGeometry(0.47), keyGeometry(0.4)];
  const keyMaterials: THREE.MeshStandardMaterial[] = [];
  const discMaterials: THREE.MeshStandardMaterial[] = [];
  const keys = GEAR_X.map((x, i) => {
    const enamel = new THREE.MeshStandardMaterial({ color: SPRING_COLORS[i], bumpMap: metal.bump, bumpScale: 0.3, roughness: 0.28, metalness: 0.25, emissive: SPRING_COLORS[i], emissiveIntensity: 0 });
    discMaterials.push(enamel);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.05, 40), enamel);
    disc.rotation.x = Math.PI / 2;
    disc.receiveShadow = true;
    add(disc, x, KEY_Y, 1.75);
    const material = brass.clone();
    material.emissive.setHex(0xffb45a);
    // Handled brass, duller than the rest: its flat wings face the player, and must catch the lamp from there.
    material.color.setHex(0xf0bc60);
    material.metalness = 0.55;
    material.roughness = 0.42;
    material.emissiveIntensity = 0;
    keyMaterials.push(material);
    const key = new THREE.Mesh(keyShape[i], material);
    key.castShadow = true;
    return add(key, x, KEY_Y, KEY_Z - 0.06);
  });

  // ---- the main spring, behind the left window ---------------------------------
  const coil = new Coil(0.07, 0.4, 0.26);
  const strip = new THREE.MeshStandardMaterial({ color: 0x9fb4c9, metalness: 0.95, roughness: 0.24, side: THREE.DoubleSide, bumpMap: metal.bump, bumpScale: 0.2, envMapIntensity: 1.7 });
  const springMesh = new THREE.Mesh(coil.geometry, strip);
  add(springMesh, windows[0], KEY_Y, 1.34);
  const drum = new Batch();
  drum.add(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 14), 0, 0, 0, Math.PI / 2);
  drum.add(gearGeometry(0.47, 30, 0.05, 'slot', 0.1), 0, 0, -0.24);
  const drumMesh = add(drum.mesh(brass), windows[0], KEY_Y, 1.34);

  // ---- the music box, behind the right one -------------------------------------
  const cylinderParts = new Batch();
  cylinderParts.add(new THREE.CylinderGeometry(0.2, 0.2, 0.86, 30), 0, 0, 0, 0, 0, Math.PI / 2);
  cylinderParts.add(gearGeometry(0.25, 18, 0.05, 'round', 0.06), -0.45, 0, 0, 0, Math.PI / 2);
  const rng = makeRng(5);
  for (let i = 0; i < 90; i += 1) {
    const a = rng() * Math.PI * 2;
    cylinderParts.add(new THREE.SphereGeometry(0.012, 5, 4), -0.36 + Math.floor(rng() * TINES) * (0.72 / (TINES - 1)), Math.sin(a) * 0.205, Math.cos(a) * 0.205);
  }
  const cylinder = add(cylinderParts.mesh(brass), windows[1], KEY_Y + 0.1, 1.24);
  const steel = new THREE.MeshStandardMaterial({ color: 0xc9d4df, metalness: 0.95, roughness: 0.25, bumpMap: metal.bump, bumpScale: 0.2, envMapIntensity: 1.6 });
  const tines = new THREE.InstancedMesh(new THREE.BoxGeometry(0.022, 0.3, 0.014).translate(0, 0.15, 0), steel, TINES);
  add(tines, windows[1], KEY_Y - 0.3, 1.5);
  add(new Batch().add(new RoundedBoxGeometry(0.88, 0.1, 0.1, 2, 0.02)).mesh(brass), windows[1], KEY_Y - 0.32, 1.5);
  const ring = new Float32Array(TINES);
  const tineAt = new THREE.Object3D();

  // ---- the water's bed and the plate at the back ----------------------------------
  const grit = sand(kit);
  grit.map.repeat.set(3, 1.3);
  grit.bump.repeat.set(3, 1.3);
  const bedShape = new THREE.PlaneGeometry(7.1, 2.8, 60, 20);
  const bedAt = bedShape.getAttribute('position');
  for (let i = 0; i < bedAt.count; i += 1) {
    const x = bedAt.getX(i);
    const y = bedAt.getY(i);
    bedAt.setZ(i, 0.05 * Math.sin(x * 2.1 + y) + 0.04 * Math.sin(y * 3.7 - x * 1.3) + Math.max(0, y - 0.3) * 0.12);
  }
  bedShape.computeVertexNormals();
  const bed = new THREE.Mesh(bedShape, new THREE.MeshStandardMaterial({ map: grit.map, bumpMap: grit.bump, bumpScale: 2, roughness: 0.92 }));
  bed.rotation.x = -Math.PI / 2;
  bed.receiveShadow = true;
  add(bed, 0, 1.68, 0);

  const backShape = new THREE.Shape();
  backShape.moveTo(-3.55, 1.6); backShape.lineTo(3.55, 1.6); backShape.lineTo(3.55, 5.18); backShape.lineTo(-3.55, 5.18); backShape.closePath();
  for (const x of GEAR_X) { const hole = new THREE.Path(); hole.absarc(x, GEAR_Y, 1.02, 0, Math.PI * 2, true); backShape.holes.push(hole); }
  const verdigris = new THREE.MeshStandardMaterial({ color: 0x2c6a68, map: metal.map, bumpMap: metal.bump, bumpScale: 2.2, roughnessMap: metal.rough, roughness: 0.85, metalness: 0.45 });
  const backGeometry = new THREE.ExtrudeGeometry(backShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1, curveSegments: 48 });
  const backUv = backGeometry.getAttribute('uv');
  for (let i = 0; i < backUv.count; i += 1) backUv.setXY(i, backUv.getX(i) * 0.24, backUv.getY(i) * 0.24);
  const back = new THREE.Mesh(backGeometry, verdigris);
  back.receiveShadow = true;
  add(back, 0, 0, -1.36);
  const works = new THREE.Mesh(new THREE.BoxGeometry(7.1, 3.6, 0.7), new THREE.MeshStandardMaterial({ color: 0x10201f, map: metal.map, roughness: 0.9, metalness: 0.3, side: THREE.BackSide }));
  add(works, 0, 3.4, -1.72);

  const fittings = new Batch();
  for (const x of GEAR_X) {
    fittings.add(new THREE.TorusGeometry(1.03, 0.03, 8, 64), x, GEAR_Y, -1.29);
    fittings.add(new THREE.CylinderGeometry(0.035, 0.035, 0.62, 10), x, 1.95, -1.2);
    fittings.add(new THREE.CylinderGeometry(0.07, 0.07, 0.12, 14), x, 2.24, -1.24, Math.PI / 2);
    for (let i = 0; i < 8; i += 1) { const a = Math.PI / 8 + (i / 8) * Math.PI * 2; fittings.add(new THREE.SphereGeometry(0.032, 8, 6), x + Math.cos(a) * 1.13, GEAR_Y + Math.sin(a) * 1.13, -1.29, 0, 0, 0, 1, 1, 0.5); }
  }
  for (let i = 0; i < 15; i += 1) fittings.add(new THREE.SphereGeometry(0.035, 8, 6), -3.36 + i * 0.48, 4.98, -1.28, 0, 0, 0, 1, 1, 0.5);
  group.add(fittings.mesh(brass));

  // ---- the gears ---------------------------------------------------------------------
  const wheelShapes = SPOKES.map((spokes) => gearGeometry(0.9, 26, 0.1, spokes, 0.36));
  const wheelMaterials = GEARS.map((gear) => new THREE.MeshStandardMaterial({ color: gear.metal, map: metal.map, bumpMap: metal.bump, bumpScale: 0.9, roughnessMap: metal.rough, roughness: 0.5, metalness: 0.85, envMapIntensity: 1.5, emissive: gear.metal, emissiveIntensity: 0.05 }));
  const badgeShape = new THREE.CircleGeometry(0.36, 40);
  const badgeMaterials = GEARS.map((gear, i) => {
    const picture = badge(kit, i, gear.enamel);
    return new THREE.MeshStandardMaterial({ map: picture, emissiveMap: picture, emissive: 0xffffff, emissiveIntensity: 0.3, roughness: 0.25, metalness: 0.1 });
  });
  const pinionShape = gearGeometry(0.27, 9, 0.09, 'round', 0.05);
  const columns = GEAR_X.map((x) => {
    const holder = add(new THREE.Group(), x, GEAR_Y, GEAR_FRONT);
    const wheel = new THREE.Mesh(wheelShapes[0], wheelMaterials[0]);
    wheel.castShadow = true;
    wheel.receiveShadow = true;
    const face2 = new THREE.Mesh(badgeShape, badgeMaterials[0]);
    face2.position.z = 0.115;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.03, 8, 40), brass);
    collar.position.z = 0.1;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.4, 0.12, 36), brass);
    hub.rotation.x = Math.PI / 2;
    hub.position.z = 0.05;
    holder.add(wheel, hub, face2, collar);
    const pinion = new THREE.Mesh(pinionShape, brass);
    pinion.castShadow = true;
    add(pinion, x, GEAR_Y - 1.17, GEAR_FRONT);
    // Its own light, so the gear under the finger warms up.
    const lit = new THREE.MeshStandardMaterial({ color: 0x3a2a14, emissive: 0xffc46a, emissiveIntensity: 0, roughness: 0.4, metalness: 0.5, bumpMap: metal.bump });
    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.03, 0.045, 8, 64), lit);
    add(halo, x, GEAR_Y, -1.25);
    return { holder, wheel, face: face2, pinion, lit, angle: 0, shown: -1 };
  });

  // ---- what grows in it: springs, brass weed, and a clam ----------------------------------
  const weeds: Array<{ thing: THREE.Object3D; way: number; shift: number }> = [];
  const patina = new THREE.MeshStandardMaterial({ color: 0x4f9a7c, map: metal.map, bumpMap: metal.bump, bumpScale: 1, roughness: 0.5, metalness: 0.65, side: THREE.DoubleSide });
  const copper = new THREE.MeshStandardMaterial({ color: 0xc9713f, map: metal.map, bumpMap: metal.bump, bumpScale: 0.6, roughness: 0.38, metalness: 0.85, envMapIntensity: 1.4 });
  class Helix extends THREE.Curve<THREE.Vector3> {
    constructor(private readonly tall: number, private readonly radius: number, private readonly turns: number) { super(); }
    getPoint(t: number, target = new THREE.Vector3()): THREE.Vector3 {
      const a = t * this.turns * Math.PI * 2;
      const r = this.radius * (1 - t * 0.72);
      return target.set(Math.cos(a) * r, t * this.tall, Math.sin(a) * r);
    }
  }
  const frond = (tall: number, leaves: number): THREE.BufferGeometry => {
    const batch = new Batch();
    batch.add(new THREE.CylinderGeometry(0.012, 0.028, tall, 8), 0, tall / 2, 0);
    const leaf = new THREE.Shape();
    leaf.moveTo(0, 0); leaf.quadraticCurveTo(0.17, 0.09, 0.34, 0.03); leaf.quadraticCurveTo(0.19, -0.06, 0, 0);
    const blade = new THREE.ExtrudeGeometry(leaf, { depth: 0.012, bevelEnabled: false, curveSegments: 6 });
    for (let i = 0; i < leaves; i += 1) {
      const up = 0.16 + (i / leaves) * (tall - 0.16);
      batch.add(blade, 0, up, 0, 0, i * 2.4, 0.5, 1.15 - (i / leaves) * 0.5);
    }
    batch.add(new THREE.SphereGeometry(0.035, 10, 8), 0, tall + 0.02, 0);
    return batch.geometry();
  };
  const planted: Array<[number, number, number, number]> = [[-3.05, -0.75, 1.5, 0], [-2.72, -0.95, 1.05, 1], [3.02, -0.8, 1.3, 0], [2.7, -0.95, 1.7, 1], [-3.12, 0.55, 0.7, 1], [3.1, 0.65, 0.62, 0], [1.12, -1.0, 0.75, 0], [-1.1, -1.0, 0.62, 1]];
  planted.forEach(([x, z, tall, kind], i) => {
    const mesh = kind === 0
      ? new THREE.Mesh(frond(tall, Math.round(tall * 8)), patina)
      : new THREE.Mesh(new THREE.TubeGeometry(new Helix(tall, 0.15, tall * 6.5), Math.round(tall * 90), 0.018, 6), copper);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    add(mesh, x, 1.66, z);
    weeds.push({ thing: mesh, way: 0.05 + (i % 3) * 0.02, shift: i * 1.3 });
  });

  const shellGeometry = (): THREE.BufferGeometry => {
    const shell = new THREE.SphereGeometry(0.42, 44, 14, 0, Math.PI * 2, 0, Math.PI / 2);
    const p = shell.getAttribute('position');
    for (let i = 0; i < p.count; i += 1) {
      const x = p.getX(i);
      const z = p.getZ(i);
      // Ribs that fan out from the hinge at the back.
      const fan = Math.atan2(x, z + 0.44);
      const lift = 1 + 0.07 * Math.cos(fan * 22);
      p.setXYZ(i, x * 1.18 * lift, p.getY(i) * 0.62 * lift, z * 0.92 * lift);
    }
    shell.computeVertexNormals();
    return shell;
  };
  const nacre = new THREE.MeshStandardMaterial({ color: 0xe6c9a8, map: metal.map, bumpMap: metal.bump, bumpScale: 0.5, roughness: 0.3, metalness: 0.6, side: THREE.DoubleSide, envMapIntensity: 1.3 });
  const clam = add(new THREE.Group(), 0, 1.72, 0.42);
  const lower = new THREE.Mesh(shellGeometry(), nacre);
  lower.rotation.x = Math.PI;
  lower.scale.y = 0.6;
  const hinge = new THREE.Group();
  hinge.position.z = -0.36;
  const upper = new THREE.Mesh(shellGeometry(), nacre);
  upper.position.z = 0.36;
  upper.castShadow = true;
  hinge.add(upper);
  const pearlMaterial = new THREE.MeshStandardMaterial({ color: 0xfff4e2, emissive: 0xffd9a0, emissiveIntensity: 0, roughness: 0.16, metalness: 0.1, bumpMap: metal.bump, bumpScale: 0.05 });
  const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 18), pearlMaterial);
  pearl.position.set(0, 0.06, 0.06);
  const shine = new THREE.PointLight(0xffd7a0, 0, 5, 2);
  shine.position.set(0, 0.4, 0.25);
  clam.add(lower, hinge, pearl, shine);

  let open = 0;
  const surge = [0, 0, 0];
  const warm = [0, 0, 0];
  const calm = () => kit.reducedMotion;
  const tank: Tank = {
    group,
    open: 0,
    pulse(column, force) { surge[column] = Math.max(surge[column], calm() ? force * 0.5 : force); },
    pluck(step) {
      const at = Math.round(((step + 17) / 34) * (TINES - 1));
      ring[Math.min(TINES - 1, Math.max(0, at))] = 1;
    },
    update(dt, clock, machine, focus, dark, still) {
      machine.springs.forEach((spring, i) => {
        const jolt = Math.sin(spring.jolt * Math.PI * 5) * spring.jolt * 0.1;
        // The key eases through each half turn, the way a wrist does.
        const through = 1 - spring.stroke;
        const ease = spring.stroke > 0 ? (through * through * (3 - 2 * through) - through) * Math.PI : 0;
        keys[i].rotation.z = spring.angle - ease - jolt;
        keys[i].position.z = KEY_Z - 0.06 - (spring.stroke > 0 ? 0.03 : 0);
        surge[i] *= Math.exp(-dt * 4.5);
        const glow = 0.03 + (focus === i ? 0.17 : 0) + surge[i] * 0.12;
        keyMaterials[i].emissiveIntensity += (glow - keyMaterials[i].emissiveIntensity) * Math.min(1, dt * 24);
        // The enamel behind a key is as bright as its spring is wound.
        discMaterials[i].emissiveIntensity = 0.04 + spring.level * 0.42 + surge[i] * 0.9;

        const column = columns[i];
        if (column.shown !== spring.gear) {
          column.shown = spring.gear;
          column.wheel.geometry = wheelShapes[spring.gear];
          column.wheel.material = wheelMaterials[spring.gear];
          column.face.material = badgeMaterials[spring.gear];
        }
        const way = i === MAIN ? -1 : 1;
        column.angle += dt * spring.drive * (0.5 + GEARS[spring.gear].pace * 0.75) * way;
        // Out of the works, forward onto its axle, with a last turn as it seats.
        const out = Math.abs(spring.swap * 2 - 1);
        const seated = out * out * (3 - 2 * out);
        column.holder.position.z = GEAR_FRONT - (1 - seated) * 0.72;
        column.holder.scale.setScalar(0.72 + 0.28 * seated);
        column.wheel.rotation.z = column.angle + (1 - seated) * 2.4 * way;
        column.pinion.rotation.z = -column.angle * (26 / 9) + Math.PI / 9;
        warm[i] += ((focus === i + 3 ? 1.5 : 0) - warm[i]) * Math.min(1, dt * 12);
        column.lit.emissiveIntensity = warm[i] + surge[i] * 1.6;
      });
      badgeMaterials.forEach((material) => { material.emissiveIntensity = 0.3 + dark * 0.45; });

      const main = machine.springs[MAIN];
      coil.set(main.level);
      // The crest turns with the main spring, and quicker while a dance is on.
      crest.rotation.z -= dt * main.drive * (0.35 + open * 1.4);
      springMesh.rotation.z = -main.angle * 0.5;
      drumMesh.rotation.z = -main.angle * 0.5;
      cylinder.rotation.x += cylinderTurn(main.gear, main.drive) * dt * 1.6;
      for (let i = 0; i < TINES; i += 1) {
        ring[i] = Math.max(0, ring[i] - dt * 4);
        tineAt.position.set(-0.4 + (i / (TINES - 1)) * 0.8, 0, 0);
        tineAt.rotation.set(-0.42 + Math.sin(clock * 90) * ring[i] * 0.1 + ring[i] * 0.3, 0, 0);
        tineAt.scale.set(1, 1.2 - (i / TINES) * 0.45, 1);
        tineAt.updateMatrix();
        tines.setMatrixAt(i, tineAt.matrix);
      }
      tines.instanceMatrix.needsUpdate = true;

      const stir = still ? 0.4 : 1;
      for (const weed of weeds) {
        weed.thing.rotation.z = Math.sin(clock * 0.9 + weed.shift) * weed.way * stir;
        weed.thing.rotation.x = Math.cos(clock * 0.7 + weed.shift) * weed.way * 0.6 * stir;
      }
      open += (tank.open - open) * (1 - Math.exp(-dt * 2.2));
      hinge.rotation.x = -open * 1.05 - Math.sin(clock * 1.3) * 0.02 * (1 - open);
      pearlMaterial.emissiveIntensity = open * 0.7;
      shine.intensity = open * 2.2;
    },
  };
  return tank;
}
