// The figure each fish is swimming, drawn in the water behind its tail: a line
// of fine lit specks in the colour of its shoal. Faint under the lamp, and
// plain to see with the lamp out.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Fish } from './swim';
import { glow } from './textures';

const LIFE = 1.7;
const EVERY = 0.055;
const COLORS = [new THREE.Color(1, 0.42, 0.24), new THREE.Color(1, 0.76, 0.3), new THREE.Color(0.3, 0.95, 0.86)];

const tail = new THREE.Vector3();

export class Trails {
  readonly points: THREE.Points;
  private readonly each: number;
  private readonly at: THREE.BufferAttribute;
  private readonly tint: THREE.BufferAttribute;
  private readonly age: Float32Array;
  private readonly force: Float32Array;
  private readonly next: number[];
  private wait = 0;

  constructor(kit: Kit, private readonly count: number) {
    this.each = kit.quality === 'low' ? 14 : Math.ceil(LIFE / EVERY);
    const total = count * this.each;
    this.at = new THREE.BufferAttribute(new Float32Array(total * 3), 3);
    this.tint = new THREE.BufferAttribute(new Float32Array(total * 3), 3);
    this.age = new Float32Array(total).fill(LIFE);
    this.force = new Float32Array(total);
    this.next = Array.from({ length: count }, () => 0);
    const shape = new THREE.BufferGeometry();
    shape.setAttribute('position', this.at);
    shape.setAttribute('color', this.tint);
    this.points = new THREE.Points(shape, new THREE.PointsMaterial({ map: glow(kit), size: 0.19, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
  }

  /** Wipes every trail, for a run that begins with the fish on the sand. */
  clear(): void { this.age.fill(LIFE); this.tint.array.fill(0); this.tint.needsUpdate = true; }

  update(dt: number, fishes: Fish[], dark: number): void {
    this.wait -= dt;
    const drop = this.wait <= 0;
    if (drop) this.wait = this.each < LIFE / EVERY ? LIFE / this.each : EVERY;
    const strong = 1.15 + dark * 0.3;
    fishes.forEach((fish, f) => {
      if (f >= this.count) return;
      if (drop) {
        const i = f * this.each + this.next[f];
        this.next[f] = (this.next[f] + 1) % this.each;
        tail.set(-0.62 * fish.length, 0, 0).applyQuaternion(fish.turn).add(fish.pos);
        this.at.setXYZ(i, tail.x, tail.y, tail.z);
        this.age[i] = 0;
        // A fish at rest leaves nothing; a frightened one leaves a bright streak.
        this.force[i] = fish.awake * Math.min(1, Math.max(0, fish.vel.length() - 0.2) * 1.2) * (fish.fear > 0 ? 1.5 : 1);
      }
      const color = COLORS[fish.shoal];
      for (let k = 0; k < this.each; k += 1) {
        const i = f * this.each + k;
        if (this.age[i] >= LIFE) continue;
        this.age[i] = Math.min(LIFE, this.age[i] + dt);
        const left = 1 - this.age[i] / LIFE;
        const v = strong * this.force[i] * left * left;
        this.tint.setXYZ(i, color.r * v, color.g * v, color.b * v);
      }
    });
    this.at.needsUpdate = true;
    this.tint.needsUpdate = true;
  }
}
