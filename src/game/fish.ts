// The mechanical fish: overlapping enamel plates on a jointed spine, brass
// fins, glass eyes and a small key of their own. Each kind of fish is drawn
// with one instanced mesh per joint.
import * as THREE from 'three';
import { Batch, gearGeometry, keyGeometry, tinted } from './shapes';
import { SHOAL_COUNTS, type Fish } from './swim';

interface Kind {
  enamel: number;
  trim: number;
  eye: number;
  /** Height and thickness for a length of 1. */
  tall: number;
  thick: number;
  /** Where the body is deepest: under 1 pushes it toward the nose. */
  belly: number;
  fin: number;
}

const KINDS: Kind[] = [
  { enamel: 0xc8492c, trim: 0xe0b060, eye: 0xffc36b, tall: 0.3, thick: 0.17, belly: 0.62, fin: 1.05 },
  { enamel: 0xe39422, trim: 0xf0c468, eye: 0x9ff2e4, tall: 0.27, thick: 0.19, belly: 0.55, fin: 1 },
  { enamel: 0x2f9a94, trim: 0xe0b060, eye: 0xffe2a0, tall: 0.19, thick: 0.12, belly: 0.7, fin: 0.8 },
];

/** Where the joints are, from the nose (0) to the root of the tail (1). */
const JOINTS = [0, 0.4, 0.64, 0.84, 1];
const LINKS = 4;

const half = (kind: Kind, s: number): number => kind.tall * (Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(s, kind.belly) * 0.97 + 0.015)), 0.8) + 0.05);

/** A flat fin cut from sheet brass, in the xy plane, its root on the x axis. */
function fin(points: Array<[number, number]>): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  points.forEach(([x, y], i) => { if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y); });
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 1 });
  geometry.translate(0, 0, -0.006);
  return geometry;
}

/** One plate of the body, with its front joint at the origin, nose along +x. */
function plate(kind: Kind, from: number, to: number): THREE.BufferGeometry {
  const points: THREE.Vector2[] = [];
  const steps = 9;
  for (let i = steps; i >= 0; i -= 1) {
    const u = i / steps;
    const s = from + (to - from) * u;
    // Each plate opens a little toward its back edge and laps over the next.
    points.push(new THREE.Vector2(Math.max(0.0001, half(kind, s) * (0.95 + 0.11 * u)), -(s - from)));
  }
  const geometry = new THREE.LatheGeometry(points, 22);
  geometry.rotateZ(-Math.PI / 2);
  geometry.scale(1, 1, kind.thick / kind.tall);
  geometry.computeVertexNormals();
  return geometry;
}

const CREAM = new THREE.Color(0xe8d0a0);

/** Darkens the back and pales the belly, so that a fish on its back is seen to be. */
function shaded(geometry: THREE.BufferGeometry, enamel: THREE.Color, tall: number): THREE.BufferGeometry {
  const at = geometry.getAttribute('position');
  const data = new Float32Array(at.count * 3);
  const color = new THREE.Color();
  for (let i = 0; i < at.count; i += 1) {
    const y = at.getY(i) / tall;
    color.copy(enamel).multiplyScalar(1 - 0.62 * THREE.MathUtils.smoothstep(y, 0.3, 0.8));
    color.lerp(CREAM, 0.92 * THREE.MathUtils.smoothstep(-y, 0.18, 0.42)).toArray(data, i * 3);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(data, 3));
  return geometry;
}

function link(kind: Kind, n: number): THREE.BufferGeometry {
  const enamel = new THREE.Color(kind.enamel);
  const brass = new THREE.Color(kind.trim);
  const dark = new THREE.Color(0x4a3420);
  const batch = new Batch();
  const from = JOINTS[n];
  const to = JOINTS[n + 1];
  const squash = kind.thick / kind.tall;
  batch.add(shaded(plate(kind, from, to), n % 2 === 0 ? enamel : enamel.clone().lerp(brass, 0.2), kind.tall));
  // The rolled brass edge of the plate.
  const rim = half(kind, to) * 1.06;
  batch.add(tinted(new THREE.TorusGeometry(rim, 0.012, 6, 28), brass), -(to - from), 0, 0, 0, Math.PI / 2, 0, squash, 1, 1);
  const f = kind.fin;
  if (n === 0) {
    batch.add(tinted(new THREE.SphereGeometry(half(kind, 0.03) * 0.85, 12, 8), brass), -0.012, 0, 0, 0, 0, 0, 1, 1, squash);
    for (const side of [-1, 1]) {
      const depth = half(kind, 0.17) * squash * 0.86 * side;
      batch.add(tinted(new THREE.TorusGeometry(0.045, 0.014, 8, 18), brass), -0.15, 0.03, depth, 0, side * 0.45, 0);
      const pectoral = fin([[0, 0], [-0.06, 0.03], [-0.26 * f, -0.05], [-0.24 * f, -0.1], [-0.15 * f, -0.12], [-0.03, -0.05]]);
      batch.add(tinted(pectoral, brass), -0.28, -half(kind, 0.3) * 0.34, half(kind, 0.3) * squash * 0.84 * side, side * 0.75, side * 0.36, 0.1);
    }
  } else if (n === 1) {
    batch.add(tinted(fin([[0.14, -0.02], [0.03, 0.23 * f], [-0.04, 0.17 * f], [-0.1, 0.25 * f], [-0.15, 0.14 * f], [-0.21, 0.17 * f], [-0.22, -0.03]]), brass), -0.02, half(kind, 0.5) * 0.92, 0);
    // Its own small key and wheel, on its flank.
    const flank = half(kind, 0.52) * squash;
    batch.add(tinted(gearGeometry(0.07, 10, 0.02, 'round', 0.02), dark), -0.12, 0, flank * 1.02);
    batch.add(tinted(keyGeometry(0.1), brass), -0.12, 0, flank * 0.9, 0, 0, 0.5, 0.55);
    batch.add(tinted(gearGeometry(0.07, 10, 0.02, 'round', 0.02), dark), -0.12, 0, -flank * 1.02);
  } else if (n === 2) {
    batch.add(tinted(fin([[0.05, 0.02], [-0.1, -0.13 * f], [-0.17, -0.11 * f], [-0.15, 0.02]]), brass), 0, -half(kind, 0.72) * 0.86, 0);
  } else {
    const tail = fin([[0.05, 0.03], [-0.1, 0.14 * f], [-0.27, 0.27 * f], [-0.22, 0.13 * f], [-0.25, 0.1 * f], [-0.19, 0.02], [-0.25, -0.08 * f], [-0.22, -0.12 * f], [-0.27, -0.25 * f], [-0.1, -0.13 * f], [0.05, -0.03]]);
    batch.add(tinted(tail, brass), -(to - from) * 0.8, 0, 0);
    for (const a of [-0.55, 0, 0.55]) batch.add(tinted(new THREE.CylinderGeometry(0.006, 0.01, 0.2, 6), dark), -(to - from) - 0.08, Math.sin(a) * 0.09, 0, 0, 0, Math.PI / 2 + a);
  }
  return batch.geometry();
}

export class FishModels {
  readonly group = new THREE.Group();
  readonly material: THREE.MeshStandardMaterial;
  private readonly bodies: THREE.InstancedMesh[][] = [];
  private readonly eyes: THREE.InstancedMesh[] = [];
  private readonly eyeMaterials: THREE.MeshStandardMaterial[] = [];
  private readonly root = new THREE.Object3D();
  private readonly links: THREE.Object3D[] = [];

  constructor(skin: { map: THREE.Texture; bump: THREE.Texture }) {
    skin.map.repeat.set(2.5, 1.4);
    skin.bump.repeat.set(2.5, 1.4);
    this.material = new THREE.MeshStandardMaterial({ color: 0xd6d6d6, vertexColors: true, map: skin.map, bumpMap: skin.bump, bumpScale: 1.1, metalness: 0.5, roughness: 0.32, side: THREE.DoubleSide, envMapIntensity: 1.1 });
    let parent: THREE.Object3D = this.root;
    for (let n = 0; n < LINKS; n += 1) {
      const joint = new THREE.Object3D();
      joint.position.x = n === 0 ? 0.5 : -(JOINTS[n] - JOINTS[n - 1]);
      parent.add(joint);
      this.links.push(joint);
      parent = joint;
    }
    KINDS.forEach((kind, k) => {
      const parts: THREE.InstancedMesh[] = [];
      for (let n = 0; n < LINKS; n += 1) {
        const mesh = new THREE.InstancedMesh(link(kind, n), this.material, SHOAL_COUNTS[k]);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.frustumCulled = false;
        parts.push(mesh);
        this.group.add(mesh);
      }
      this.bodies.push(parts);
      const glass = new THREE.MeshStandardMaterial({ color: 0x1a120a, emissive: kind.eye, emissiveIntensity: 0.7, roughness: 0.08, metalness: 0.1, bumpMap: skin.bump, bumpScale: 0.05 });
      const squash = kind.thick / kind.tall;
      const pair = new Batch();
      for (const side of [-1, 1]) pair.add(new THREE.SphereGeometry(0.037, 14, 10), -0.15, 0.03, half(kind, 0.17) * squash * 0.88 * side);
      const eyes = new THREE.InstancedMesh(pair.geometry(), glass, SHOAL_COUNTS[k]);
      eyes.frustumCulled = false;
      this.eyes.push(eyes);
      this.eyeMaterials.push(glass);
      this.group.add(eyes);
    });
  }

  /** `dark` is 1 when the lamp is out: the eyes light the water then. */
  update(fishes: Fish[], springs: Array<{ drive: number }>, dark: number): void {
    for (const fish of fishes) {
      this.root.position.copy(fish.pos);
      this.root.quaternion.copy(fish.turn);
      this.root.scale.setScalar(fish.length);
      const swing = 0.05 + fish.effort * 0.26;
      for (let n = 0; n < LINKS; n += 1) this.links[n].rotation.y = Math.sin(fish.beat - n * 0.85) * swing * (n === 0 ? 0.35 : 0.65 + n * 0.32) * Math.min(1, fish.effort * 5);
      this.root.updateMatrixWorld(true);
      const parts = this.bodies[fish.shoal];
      for (let n = 0; n < LINKS; n += 1) parts[n].setMatrixAt(fish.place, this.links[n].matrixWorld);
      this.eyes[fish.shoal].setMatrixAt(fish.place, this.links[0].matrixWorld);
    }
    this.bodies.forEach((parts) => parts.forEach((mesh) => { mesh.instanceMatrix.needsUpdate = true; }));
    this.eyes.forEach((mesh, k) => {
      mesh.instanceMatrix.needsUpdate = true;
      // Eyes flare with fright, and die down as it passes.
      const fright = Math.min(1, fishes.reduce((most, fish) => (fish.shoal === k ? Math.max(most, fish.fear) : most), 0));
      this.eyeMaterials[k].emissiveIntensity = (0.12 + 0.88 * Math.min(1, springs[k].drive * 2)) * (0.7 + dark * 2.4) * (1 + fright * 1.4);
    });
  }
}
