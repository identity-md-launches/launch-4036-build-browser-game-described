// Shapes shared by the tank, the fish and the room: toothed wheels, winding
// keys, and a way to put many still pieces into one mesh.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** Collects still pieces of one material and turns them into a single mesh. */
export class Batch {
  private parts: THREE.BufferGeometry[] = [];
  private placer = new THREE.Object3D();

  add(geometry: THREE.BufferGeometry, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx): this {
    this.placer.position.set(x, y, z);
    this.placer.rotation.set(rx, ry, rz);
    this.placer.scale.set(sx, sy, sz);
    this.placer.updateMatrix();
    const part = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    part.applyMatrix4(this.placer.matrix);
    this.parts.push(part);
    return this;
  }

  geometry(): THREE.BufferGeometry {
    const merged = mergeGeometries(this.parts, false);
    this.parts.forEach((part) => part.dispose());
    this.parts = [];
    return merged;
  }

  mesh(material: THREE.Material, shadow = true): THREE.Mesh {
    const mesh = new THREE.Mesh(this.geometry(), material);
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    return mesh;
  }
}

/** Gives a geometry one colour at every corner, for meshes that share a material. */
export function tinted(geometry: THREE.BufferGeometry, color: THREE.Color): THREE.BufferGeometry {
  const count = geometry.getAttribute('position').count;
  const data = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) color.toArray(data, i * 3);
  geometry.setAttribute('color', new THREE.BufferAttribute(data, 3));
  return geometry;
}

export type Spokes = 'round' | 'many' | 'wedge' | 'slot' | 'crescent';

/** A toothed wheel lying in the xy plane with its middle at the origin. `radius` is where it meets the next wheel. */
export function gearGeometry(radius: number, teeth: number, depth: number, spokes: Spokes, bore: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const pitch = (Math.PI * 2) / teeth;
  const half = Math.min(0.075, radius * 0.14);
  const at = (r: number, a: number, first = false) => {
    if (first) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r); else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  };
  for (let i = 0; i < teeth; i += 1) {
    const a = i * pitch;
    at(radius - half, a - pitch * 0.3, i === 0);
    at(radius + half * 0.75, a - pitch * 0.15);
    at(radius + half, a - pitch * 0.1);
    at(radius + half, a + pitch * 0.1);
    at(radius + half * 0.75, a + pitch * 0.15);
    at(radius - half, a + pitch * 0.3);
  }
  shape.closePath();
  const hole = (draw: (path: THREE.Path) => void) => { const path = new THREE.Path(); draw(path); shape.holes.push(path); };
  const inner = bore * 1.18;
  const outer = radius - half - radius * 0.11;
  const wedge = (from: number, to: number, a: number, b: number) => hole((p) => { p.absarc(0, 0, to, a, b, false); p.absarc(0, 0, from, b, a, true); p.closePath(); });
  if (spokes === 'round' || spokes === 'many') {
    const n = spokes === 'round' ? 6 : 9;
    const r = (inner + outer) / 2;
    const size = Math.min((outer - inner) / 2, Math.sin(Math.PI / n) * r * 0.8);
    for (let i = 0; i < n; i += 1) { const a = (i / n) * Math.PI * 2; hole((p) => p.absarc(Math.cos(a) * r, Math.sin(a) * r, size, 0, Math.PI * 2, true)); }
  } else if (spokes === 'wedge') {
    for (let i = 0; i < 5; i += 1) { const a = (i / 5) * Math.PI * 2; wedge(inner, outer, a + 0.13, a + Math.PI * 0.4 - 0.13); }
  } else if (spokes === 'slot') {
    for (let i = 0; i < 12; i += 1) { const a = (i / 12) * Math.PI * 2; wedge(inner, outer, a + 0.1, a + Math.PI / 6 - 0.1); }
  } else {
    for (let i = 0; i < 3; i += 1) { const a = (i / 3) * Math.PI * 2; wedge(inner + 0.03, outer, a + 0.24, a + Math.PI * 0.66 - 0.24); }
  }
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 1, curveSegments: 10 });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

/** A butterfly key, its stem along z and its wings at the front, turning about z. */
export function keyGeometry(size: number): THREE.BufferGeometry {
  const wings = new THREE.Shape();
  const n = 48;
  for (let i = 0; i <= n; i += 1) {
    const t = (i / n) * Math.PI * 2;
    // Two rounded lobes joined at a narrow waist.
    const r = size * (0.36 + 0.64 * Math.pow(Math.abs(Math.cos(t)), 0.85));
    const x = Math.cos(t) * r;
    const y = Math.sin(t) * r * 1.15;
    if (i === 0) wings.moveTo(x, y); else wings.lineTo(x, y);
  }
  for (const side of [-1, 1]) { const eye = new THREE.Path(); eye.absellipse(side * size * 0.6, 0, size * 0.21, size * 0.25, 0, Math.PI * 2, true); wings.holes.push(eye); }
  const plate = new THREE.ExtrudeGeometry(wings, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 14 });
  const batch = new Batch();
  batch.add(plate, 0, 0, 0.36);
  batch.add(new THREE.CylinderGeometry(size * 0.17, size * 0.17, 0.4, 16), 0, 0, 0.2, Math.PI / 2);
  batch.add(new THREE.TorusGeometry(size * 0.19, 0.03, 8, 20), 0, 0, 0.12);
  batch.add(new THREE.SphereGeometry(size * 0.17, 14, 10), 0, 0, 0.47);
  return batch.geometry();
}

/** The strip of the main spring: loose against its drum when run down, tight round its axle when wound. */
export class Coil {
  readonly geometry = new THREE.BufferGeometry();
  private readonly points = 190;
  private readonly position: THREE.BufferAttribute;
  private readonly normal: THREE.BufferAttribute;
  private shown = -1;

  constructor(private readonly inner: number, private readonly outer: number, private readonly width: number) {
    const count = this.points * 2;
    this.position = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    this.normal = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    const uv = new Float32Array(count * 2);
    const index: number[] = [];
    for (let i = 0; i < this.points; i += 1) {
      uv[i * 4] = i / 12; uv[i * 4 + 1] = 0; uv[i * 4 + 2] = i / 12; uv[i * 4 + 3] = 1;
      if (i > 0) { const a = i * 2; index.push(a - 2, a, a - 1, a - 1, a, a + 1); }
    }
    this.geometry.setAttribute('position', this.position);
    this.geometry.setAttribute('normal', this.normal);
    this.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    this.geometry.setIndex(index);
    this.set(0);
  }

  set(level: number): void {
    if (Math.abs(level - this.shown) < 0.002) return;
    this.shown = level;
    const turns = 4.5 + level * 3.5;
    const lean = 0.42 + level * 1.9;
    for (let i = 0; i < this.points; i += 1) {
      const t = i / (this.points - 1);
      const r = this.inner + (this.outer - this.inner) * (level * Math.pow(t, lean) + (1 - level) * Math.pow(t, 0.42));
      const a = (t - 1) * turns * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      this.position.setXYZ(i * 2, c * r, s * r, -this.width / 2);
      this.position.setXYZ(i * 2 + 1, c * r, s * r, this.width / 2);
      this.normal.setXYZ(i * 2, c * 0.8, s * 0.8, 0.6);
      this.normal.setXYZ(i * 2 + 1, c * 0.8, s * 0.8, 0.6);
    }
    this.position.needsUpdate = true;
    this.normal.needsUpdate = true;
    this.geometry.computeBoundingSphere();
  }
}
