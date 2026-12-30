// How the fish swim. Each gear traces a path through the water; a fish steers
// after its own place on that path, so a new gear bends the shoal into the
// next figure instead of snapping it there. Taps, a finger held still on the
// glass, and a spring running down all pull the fish off the path.
import * as THREE from 'three';
import { EIGHT, FLIP, GEARS, LAPS, RINGS, SWIFT, type Spring } from './machine';

/** The water, inside the glass. */
export const WATER = { left: -3.15, right: 3.15, floor: 1.82, top: 4.86, back: -0.72, front: 1.02 };
export const GEAR_X = [-2.2, 0, 2.2];
export const GEAR_Y = 3.4;

export interface Fish {
  shoal: number;
  /** Place in its shoal, and in the whole tank. */
  place: number;
  index: number;
  length: number;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  turn: THREE.Quaternion;
  /** 0 upright, 1 upside down. */
  over: number;
  /** 1 swimming, 0 lying on the sand. */
  awake: number;
  /** Seconds of fright left. */
  fear: number;
  /** The beat of its tail. */
  beat: number;
  effort: number;
  bed: THREE.Vector3;
  lean: number;
  /** On the sand. */
  down: boolean;
}

const SHOALS = [{ count: 4, length: 0.72, lane: 2.72 }, { count: 3, length: 1.0, lane: 3.5 }, { count: 5, length: 0.62, lane: 4.3 }];
export const SHOAL_COUNTS = SHOALS.map((s) => s.count);
const TOTAL = SHOALS.reduce((sum, s) => sum + s.count, 0);
const TAU = Math.PI * 2;

const goal = new THREE.Vector3();
const ahead = new THREE.Vector3();
const away = new THREE.Vector3();
const push = new THREE.Vector3();
const facing = new THREE.Quaternion();
const spin = new THREE.Quaternion();
const X = new THREE.Vector3(1, 0, 0);
const Y = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);

/** Where a fish belongs at phase `t` of its gear's figure. */
function along(gear: number, shoal: number, place: number, count: number, t: number, out: THREE.Vector3): THREE.Vector3 {
  const lane = SHOALS[shoal].lane;
  const way = shoal === 1 ? -1 : 1;
  if (gear === LAPS || gear === FLIP) {
    const a = way * (t + (place / count) * (gear === FLIP ? TAU : TAU * 0.8));
    return out.set(Math.cos(a) * 2.55, lane + Math.sin(a * 2 + place) * (gear === FLIP ? 0.3 : 0.14), 0.16 + Math.sin(a) * (0.56 + shoal * 0.07));
  }
  if (gear === RINGS) {
    // A ring round the hub of its own gear, tipped back so it reads as a ring from the front.
    const a = way * (t + (place / count) * TAU);
    const r = 0.98 + (shoal === 1 ? 0.1 : 0);
    return out.set(GEAR_X[shoal] * 0.97 + Math.cos(a) * r, GEAR_Y + 0.02 + Math.sin(a) * r * 0.86, 0.2 + Math.sin(a) * 0.6);
  }
  if (gear === EIGHT) {
    const a = t + (place / count) * TAU;
    return out.set(Math.sin(a) * 2.5 * way, lane + Math.sin(a * 2) * 0.46, 0.16 + Math.cos(a) * 0.74);
  }
  // Swift: a tight chase, one behind the other.
  const a = way * (t - place * 0.42);
  return out.set(Math.cos(a) * 2.75, lane + Math.sin(a * 3) * 0.2, 0.14 + Math.sin(a) * 0.72);
}

/** The figure all twelve make together when the three gears match. */
function together(gear: number, index: number, t: number, out: THREE.Vector3): THREE.Vector3 {
  const share = index / TOTAL;
  if (gear === LAPS) {
    const a = t + share * TAU;
    return out.set(Math.cos(a) * 2.7, 3.35 + Math.sin(a * 2) * 0.62, 0.15 + Math.sin(a) * 0.74);
  }
  if (gear === RINGS) {
    // Two wheels about the middle, turning against each other.
    const inner = index % 3 === 0;
    const n = inner ? 4 : 8;
    const slot = inner ? index / 3 : index - Math.floor(index / 3) - 1;
    const a = (inner ? -1.25 : 1) * t + (slot / n) * TAU;
    const r = inner ? 0.86 : 1.9;
    return out.set(Math.cos(a) * r * 1.12, 3.36 + Math.sin(a) * r * 0.7, 0.18 + Math.sin(a) * (inner ? 0.4 : 0.7));
  }
  if (gear === EIGHT) {
    const a = t + share * TAU;
    return out.set(Math.sin(a) * 2.75, 3.36 + Math.sin(a * 2) * 1.02, 0.15 + Math.cos(a) * 0.76);
  }
  if (gear === SWIFT) {
    // A funnel, narrow at the sand.
    const a = t + share * TAU * 2;
    const r = 0.45 + share * 1.75;
    return out.set(Math.cos(a) * r, 2.1 + share * 2.5, 0.15 + Math.sin(a) * Math.min(0.78, r * 0.6));
  }
  const a = t + share * TAU;
  const row = index % 2 === 0 ? 1 : -1;
  return out.set(Math.cos(a * row) * 2.6, 3.36 + row * 0.62 + Math.sin(a * 3) * 0.24, 0.15 + Math.sin(a * row) * 0.72);
}

export class Shoals {
  readonly fish: Fish[] = [];
  /** How far each shoal has gone round its figure. */
  private readonly phase = [0, 1.4, 3.1];
  private whole = 0;
  /** The fish that has come to look at the finger, or -1, and how close it has come. */
  curious = -1;
  private nibble = 0;
  /** Told when a fish leaves the sand or comes to rest on it. */
  onSand: (fish: Fish) => void = () => undefined;
  /** Told when the curious fish puts its nose to the glass. */
  onGlass: (fish: Fish, x: number, y: number) => void = () => undefined;

  constructor() {
    SHOALS.forEach((shoal, s) => {
      for (let i = 0; i < shoal.count; i += 1) {
        const index = this.fish.length;
        const spread = (index * 5) % TOTAL;
        this.fish.push({
          shoal: s, place: i, index, length: shoal.length,
          pos: new THREE.Vector3(), vel: new THREE.Vector3(), turn: new THREE.Quaternion(),
          over: 0, awake: 0, fear: 0, beat: index * 1.7, effort: 0,
          bed: new THREE.Vector3(-2.8 + (spread / (TOTAL - 1)) * 5.6, WATER.floor + shoal.length * 0.14, index % 2 === 0 ? 0.74 : -0.2),
          lean: (index % 2 === 0 ? 1 : -1) * (0.9 + (index % 3) * 0.12),
          down: true,
        });
      }
    });
    this.settle();
  }

  /** Puts every fish on the sand, run down. */
  settle(): void {
    for (const fish of this.fish) {
      fish.pos.copy(fish.bed);
      fish.vel.set(0, 0, 0);
      fish.awake = 0;
      fish.fear = 0;
      fish.over = 0;
      fish.effort = 0;
      fish.down = true;
      fish.turn.setFromAxisAngle(Y, fish.index * 2.1).multiply(spin.setFromAxisAngle(X, fish.lean));
    }
    this.curious = -1;
  }

  /** A push through the works of one shoal, along the way each fish is facing: a hop on the sand, a spurt in the water. */
  nudge(shoal: number, force: number): void {
    for (const fish of this.fish) {
      if (fish.shoal !== shoal || fish.fear > 0) continue;
      ahead.copy(X).applyQuaternion(fish.turn);
      fish.vel.addScaledVector(ahead, force * (0.4 + 0.6 * fish.awake));
      fish.vel.y += force * 0.8 * (1 - fish.awake);
      fish.effort = Math.max(fish.effort, Math.min(1, 0.3 + force * 0.5));
    }
  }

  /** A knock on the glass. Returns how many fish it sent off. */
  scatter(x: number, y: number): number {
    let sent = 0;
    for (const fish of this.fish) {
      away.set(fish.pos.x - x, (fish.pos.y - y) * 0.8, fish.pos.z - 1.35);
      const far = away.length();
      const force = Math.max(0.35, 1.25 - far * 0.2);
      away.normalize();
      // Fish straight behind the finger go to whichever side they are already on.
      if (Math.abs(away.x) < 0.35) away.x += fish.index % 2 === 0 ? 0.6 : -0.6;
      const strength = (1.6 + 4.6 * fish.awake) * force;
      fish.vel.addScaledVector(away, strength);
      fish.fear = Math.max(fish.fear, (0.5 + 1.5 * fish.awake) * Math.min(1.1, force + 0.2));
      if (fish.awake > 0.3) sent += 1;
    }
    this.curious = -1;
    return sent;
  }

  /** `finger` is a point on the glass the player has kept still, or null. */
  update(dt: number, springs: Spring[], matched: number, finger: { x: number; y: number } | null): void {
    springs.forEach((spring, s) => { this.phase[s] += dt * spring.drive * GEARS[spring.gear].pace; });
    if (matched >= 0) this.whole += dt * GEARS[matched].pace * Math.min(springs[0].drive, springs[1].drive, springs[2].drive);
    this.pickCurious(finger, springs);
    this.nibble = this.curious < 0 ? 0.35 : this.nibble - dt;

    for (const fish of this.fish) {
      const spring = springs[fish.shoal];
      const wake = Math.min(1, spring.drive / 0.2);
      fish.awake += (wake - fish.awake) * (1 - Math.exp(-dt * (wake > fish.awake ? 2.4 : 0.75)));
      fish.fear = Math.max(0, fish.fear - dt);

      const t = matched >= 0 ? this.whole : this.phase[fish.shoal];
      const rate = GEARS[spring.gear].pace * spring.drive;
      const at = (time: number, out: THREE.Vector3) => (matched >= 0 ? together(matched, fish.index, time, out) : along(spring.gear, fish.shoal, fish.place, SHOALS[fish.shoal].count, time, out));
      at(t, goal);
      at(t + 0.05, ahead).sub(goal).multiplyScalar(rate / 0.05);
      if (fish.index === this.curious && finger) {
        goal.set(finger.x + (fish.pos.x < finger.x ? -1 : 1) * fish.length * 0.42, finger.y, 0.98);
        ahead.set(0, 0, 0);
        if (this.nibble <= 0 && goal.distanceTo(fish.pos) < 0.22) {
          this.nibble = 2.1;
          fish.vel.x += fish.pos.x < finger.x ? 0.9 : -0.9;
          fish.effort = 1;
          this.onGlass(fish, finger.x, finger.y);
        }
      }
      const asleep = 1 - fish.awake;
      goal.lerp(fish.bed, asleep * asleep * (3 - 2 * asleep));
      ahead.multiplyScalar(fish.awake);

      const calm = fish.fear > 0 ? 0.1 : 1;
      const pull = (2.2 + rate * 4.4) * calm;
      push.copy(goal).sub(fish.pos).multiplyScalar(pull);
      const drag = fish.fear > 0 ? 1.7 : 2 * Math.sqrt(2.2 + rate * 4.4);
      push.addScaledVector(fish.vel, -drag).addScaledVector(ahead, drag * calm);
      this.keepApart(fish);
      push.clampLength(0, 11);
      fish.vel.addScaledVector(push, dt);
      fish.vel.clampLength(0, 7);
      fish.pos.addScaledVector(fish.vel, dt);
      this.keepIn(fish);
      this.face(fish, dt, springs, matched);
      const down = fish.awake < 0.3 && fish.pos.y < fish.bed.y + (fish.down ? 0.12 : 0.05);
      if (down !== fish.down) { fish.down = down; this.onSand(fish); }
    }
  }

  private pickCurious(finger: { x: number; y: number } | null, springs: Spring[]): void {
    if (!finger) { this.curious = -1; return; }
    if (this.curious >= 0) {
      const f = this.fish[this.curious];
      if (f.fear <= 0 && springs[f.shoal].drive > 0.3) return;
      this.curious = -1;
    }
    let best = 1e9;
    for (const fish of this.fish) {
      if (fish.fear > 0 || fish.awake < 0.6) continue;
      const far = Math.hypot(fish.pos.x - finger.x, fish.pos.y - finger.y);
      if (far < best) { best = far; this.curious = fish.index; }
    }
  }

  /** Adds to `push` whatever keeps this fish clear of the others. */
  private keepApart(fish: Fish): void {
    for (const other of this.fish) {
      if (other === fish) continue;
      away.copy(fish.pos).sub(other.pos);
      // Fish are long and thin: they may pass closer above and below than nose to tail.
      away.y *= 1.35;
      const room = (fish.length + other.length) * 0.42;
      const far = away.length();
      if (far >= room || far < 1e-4) continue;
      push.addScaledVector(away, ((room - far) / (room * far)) * 7 * Math.max(0.15, fish.awake));
    }
  }

  private keepIn(fish: Fish): void {
    const { pos, vel } = fish;
    const side = fish.length * 0.42;
    const tall = fish.length * 0.18;
    if (pos.x < WATER.left + side) { pos.x = WATER.left + side; vel.x = Math.abs(vel.x) * 0.5; }
    if (pos.x > WATER.right - side) { pos.x = WATER.right - side; vel.x = -Math.abs(vel.x) * 0.5; }
    if (pos.y < WATER.floor + tall * 0.6) { pos.y = WATER.floor + tall * 0.6; vel.y = Math.abs(vel.y) * 0.4; }
    if (pos.y > WATER.top - tall) { pos.y = WATER.top - tall; vel.y = -Math.abs(vel.y) * 0.4; }
    if (pos.z < WATER.back) { pos.z = WATER.back; vel.z = Math.abs(vel.z) * 0.4; }
    if (pos.z > WATER.front) { pos.z = WATER.front; vel.z = -Math.abs(vel.z) * 0.4; }
  }

  private face(fish: Fish, dt: number, springs: Spring[], matched: number): void {
    const speed = fish.vel.length();
    const gear = matched >= 0 ? matched : springs[fish.shoal].gear;
    const over = gear === FLIP && fish.awake > 0.25 ? 1 : 0;
    fish.over += (over - fish.over) * (1 - Math.exp(-dt * 2.6));
    const awake = fish.awake;
    if (speed > 0.09) {
      const yaw = Math.atan2(-fish.vel.z, fish.vel.x);
      const climb = Math.max(-0.95, Math.min(0.95, Math.asin(Math.max(-1, Math.min(1, fish.vel.y / speed))))) * Math.min(1, speed * 1.6) * (0.35 + 0.65 * awake);
      facing.setFromAxisAngle(Y, yaw).multiply(spin.setFromAxisAngle(Z, climb));
      const roll = fish.over * Math.PI + (1 - awake) * fish.lean;
      facing.multiply(spin.setFromAxisAngle(X, roll));
      fish.turn.slerp(facing, 1 - Math.exp(-dt * (3 + Math.min(9, speed * 3.4))));
    } else if (awake < 0.4) {
      facing.setFromAxisAngle(Y, fish.index * 2.1).multiply(spin.setFromAxisAngle(X, fish.lean));
      fish.turn.slerp(facing, 1 - Math.exp(-dt * 0.8));
    }
    const effort = awake * Math.min(1, 0.3 + speed * 0.3) + (fish.fear > 0 ? 0.35 : 0);
    fish.effort += (effort - fish.effort) * (1 - Math.exp(-dt * 6));
    fish.beat += dt * (3.2 * awake + speed * 5.2 + (fish.fear > 0 ? 8 : 0)) * (0.62 / fish.length);
  }
}
