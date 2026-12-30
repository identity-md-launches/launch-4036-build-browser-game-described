// Small loose things in the air and the water: a mote of light for every note
// the music box plays, brass sparks off a ratchet, sand kicked up by a fish,
// dust off the desk. Two pools of points: one adds light, the other covers.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { glow } from './textures';

interface Speck { x: number; y: number; z: number; vx: number; vy: number; vz: number; age: number; life: number; fall: number; drag: number; sway: number; r: number; g: number; b: number; a: number }

/** The colours of the three springs, for the bass, the tune and the high notes. */
const NOTES = [new THREE.Color(1.5, 0.36, 0.12), new THREE.Color(1.5, 0.82, 0.16), new THREE.Color(0.12, 1.15, 0.95)];

/** `size` is not in the units of the tank: three leaves the lens out of it, which here makes a point about a quarter as wide. */
class Cloud {
  readonly points: THREE.Points;
  private readonly specks: Speck[] = [];
  private readonly at: THREE.BufferAttribute;
  private readonly ink: THREE.BufferAttribute;
  private next = 0;
  private busy = false;

  constructor(map: THREE.Texture, count: number, size: number, light: boolean) {
    this.at = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    this.ink = new THREE.BufferAttribute(new Float32Array(count * 4), 4);
    for (let i = 0; i < count; i += 1) this.specks.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, age: 1, life: 0, fall: 0, drag: 0, sway: 0, r: 1, g: 1, b: 1, a: 0 });
    const shape = new THREE.BufferGeometry();
    shape.setAttribute('position', this.at);
    shape.setAttribute('color', this.ink);
    this.points = new THREE.Points(shape, new THREE.PointsMaterial({ map, size, vertexColors: true, transparent: true, depthWrite: false, blending: light ? THREE.AdditiveBlending : THREE.NormalBlending }));
    this.points.frustumCulled = false;
    this.points.visible = false;
    this.points.renderOrder = light ? 11 : 3;
  }

  add(speck: Speck): void {
    this.specks[this.next] = speck;
    this.next = (this.next + 1) % this.specks.length;
    this.busy = true;
  }

  clear(): void { for (const speck of this.specks) speck.age = speck.life + 1; this.busy = false; this.points.visible = false; }

  update(dt: number): void {
    if (!this.busy) return;
    let left = 0;
    this.specks.forEach((s, i) => {
      s.age += dt;
      const t = s.life > 0 ? s.age / s.life : 1;
      if (t >= 1) { this.ink.setXYZW(i, 0, 0, 0, 0); return; }
      left += 1;
      const slow = Math.exp(-s.drag * dt);
      s.vx *= slow;
      s.vy = s.vy * slow - s.fall * dt;
      s.vz *= slow;
      s.x += (s.vx + Math.sin(s.age * 3.1 + i) * s.sway) * dt;
      s.y += s.vy * dt;
      s.z += s.vz * dt;
      this.at.setXYZ(i, s.x, s.y, s.z);
      this.ink.setXYZW(i, s.r, s.g, s.b, s.a * Math.min(1, t * 12) * (1 - t) * (1 - t * 0.4));
    });
    this.busy = left > 0;
    this.points.visible = this.busy;
    this.at.needsUpdate = true;
    this.ink.needsUpdate = true;
  }
}

export class Specks {
  readonly group = new THREE.Group();
  private readonly lights: Cloud;
  private readonly sparks: Cloud;
  private readonly dust: Cloud;

  constructor(private readonly kit: Kit) {
    const map = glow(kit);
    this.lights = new Cloud(map, 48, 0.95, true);
    this.sparks = new Cloud(map, 96, 0.4, true);
    this.dust = new Cloud(map, 90, 1.25, false);
    this.group.add(this.lights.points, this.sparks.points, this.dust.points);
  }

  /** How many of `n` to make, for the player's settings. */
  private few(n: number): number { return Math.ceil(n * (this.kit.reducedMotion ? 0.35 : 1) * (this.kit.quality === 'low' ? 0.5 : 1)); }

  /** A note: it leaves the comb where its tine is and floats up over the glass. `step` is its place in the scale. */
  note(step: number, x: number, y: number, z: number): void {
    const high = Math.min(1, Math.max(0, (step + 7) / 21));
    const tint = NOTES[step < 1 ? 0 : step < 7 ? 1 : 2];
    const calm = this.kit.reducedMotion;
    this.lights.add({
      x: x - 0.4 + high * 0.8, y, z: z + Math.random() * 0.12,
      vx: (Math.random() - 0.35) * 0.3, vy: calm ? 0.25 : 1.15 + Math.random() * 0.4, vz: 0.05,
      age: 0, life: calm ? 0.9 : 2.8, fall: 0, drag: 0.28, sway: calm ? 0 : 0.32,
      r: tint.r, g: tint.g, b: tint.b, a: 0.95,
    });
  }

  /** Bright filings off a turning key or a rail. */
  spark(x: number, y: number, z: number, count: number, radius: number): void {
    for (let i = this.few(count); i > 0; i -= 1) {
      const a = Math.random() * Math.PI * 2;
      const push = 0.7 + Math.random() * 1.1;
      this.sparks.add({
        x: x + Math.cos(a) * radius, y: y + Math.sin(a) * radius, z,
        vx: Math.cos(a) * push, vy: Math.sin(a) * push + 0.7, vz: 0.4 + Math.random() * 0.5,
        age: 0, life: 0.45 + Math.random() * 0.4, fall: 3.2, drag: 1.2, sway: 0,
        r: 1.8, g: 1.05, b: 0.4, a: 1,
      });
    }
  }

  /** A soft cloud: sand under a fish, or dust off the desk. */
  puff(x: number, y: number, z: number, count: number, spread: number, dry: boolean): void {
    for (let i = this.few(count); i > 0; i -= 1) {
      const a = Math.random() * Math.PI * 2;
      const push = spread * (0.5 + Math.random());
      const shade = 0.75 + Math.random() * 0.3;
      this.dust.add({
        x: x + Math.cos(a) * spread * 0.3, y: y + Math.random() * 0.05, z: z + Math.sin(a) * spread * 0.2,
        vx: Math.cos(a) * push, vy: dry ? 0.25 + Math.random() * 0.4 : 0.55 + Math.random() * 0.75, vz: Math.sin(a) * push * 0.5,
        age: 0, life: 0.7 + Math.random() * 0.8, fall: dry ? 0.1 : 0.4, drag: 2.4, sway: 0.03,
        r: shade, g: 0.85 * shade, b: 0.58 * shade, a: dry ? 0.34 : 0.8,
      });
    }
  }

  clear(): void { this.lights.clear(); this.sparks.clear(); this.dust.clear(); }

  update(dt: number): void { this.lights.update(dt); this.sparks.update(dt); this.dust.update(dt); }
}
