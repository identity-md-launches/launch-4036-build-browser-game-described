// The player's finger. Look moves it freely; move steps it from one thing to
// the next; near a key, a gear or the lamp it settles on it by itself, except
// under a mouse, which is exact enough without help.
import * as THREE from 'three';
import type { HudLayout, InputState } from '../platform/kit/types';
import { GLASS_Z, KEY_Y, KEY_Z } from './tank';
import { LAMP_AT } from './room';
import { GEAR_X, GEAR_Y } from './swim';

/** 0 to 2 the keys, 3 to 5 the gears, 6 the lamp. */
export const LAMP = 6;
/** On the glass, and on nothing. */
export const GLASS = 7;
export const NOTHING = -1;

interface Spot { at: THREE.Vector3; reach: number; x: number; y: number }

const VERTEX = `
uniform vec2 uSize;
varying vec2 vAt;
void main() {
  vAt = position.xy * 2.0;
  vec4 at = projectionMatrix * modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  at.xy += position.xy * uSize * at.w;
  gl_Position = at;
}`;
const FRAGMENT = `
uniform float uFill;
uniform float uGrip;
uniform float uPixel;
uniform float uPulse;
uniform vec3 uColor;
varying vec2 vAt;
float band(float r, float at, float wide) { return 1.0 - smoothstep(wide, wide + uPixel, abs(r - at)); }
void main() {
  float r = length(vAt);
  float at = mix(0.74, 0.66, uGrip);
  float turn = fract(atan(vAt.x, vAt.y) / 6.2831853 + 1.0);
  float shown = uFill < 0.0 ? 1.0 : step(turn, uFill);
  float ring = band(r, at, 0.032);
  float dark = band(r, at, 0.085);
  float dot = uFill < 0.0 ? 1.0 - smoothstep(0.1, 0.1 + uPixel, r) : 0.0;
  vec3 color = mix(vec3(0.03, 0.02, 0.01), mix(vec3(0.32, 0.27, 0.2), uColor, shown), max(ring, dot));
  float alpha = max(max(ring, dot), dark * 0.6);
  // A press sends a second ring outward.
  float wave = uPulse > 0.0 ? band(r, mix(0.96, at, uPulse), 0.02) * uPulse : 0.0;
  color = mix(color, uColor, wave);
  alpha = max(alpha, wave);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(color, alpha);
}`;

const probe = new THREE.Vector3();
const ray = new THREE.Vector3();

export class Pointer {
  x = 0;
  y = 0;
  focus = 1;
  /** Seconds it has been still. */
  still = 0;
  readonly mesh: THREE.Mesh;
  private readonly spots: Spot[] = [];
  private held = 1;
  private stepIn = 0;
  private quiet = 0;
  /** Seconds since the run began. */
  private age = 0;
  private grip = 0;
  /** How hard the finger is being pulled off the key it is winding. */
  private pullX = 0;
  private pullY = 0;
  private readonly uniforms = { uSize: { value: new THREE.Vector2() }, uFill: { value: -1 }, uGrip: { value: 0 }, uPixel: { value: 0.05 }, uPulse: { value: 0 }, uColor: { value: new THREE.Color(1, 0.86, 0.6) } };

  constructor(private readonly camera: THREE.PerspectiveCamera) {
    const spot = (x: number, y: number, z: number, reach: number) => this.spots.push({ at: new THREE.Vector3(x, y, z), reach, x: 0, y: 0 });
    for (const x of GEAR_X) spot(x, KEY_Y, KEY_Z + 0.35, 0.6);
    for (const x of GEAR_X) spot(x, GEAR_Y, -1.05, 0.62);
    spot(LAMP_AT.x, LAMP_AT.y, LAMP_AT.z, 0.95);
    const material = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthTest: false, depthWrite: false });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 50;
    this.mesh.visible = false;
  }

  reset(): void { this.held = 1; this.focus = 1; this.still = 0; this.stepIn = 0; this.age = 0; this.pullX = 0; this.pullY = 0; this.uniforms.uPulse.value = 0; }

  /** Answers a press, wherever the finger is. */
  press(): void { this.uniforms.uPulse.value = 1; }

  private project(layout: HudLayout): void {
    for (const spot of this.spots) {
      probe.copy(spot.at).project(this.camera);
      spot.x = (probe.x * 0.5 + 0.5) * layout.width;
      spot.y = (0.5 - probe.y * 0.5) * layout.height;
    }
  }

  /** `locked` keeps it on the key being wound, until it is pulled away: a mouse the browser will not capture can only drag. */
  update(dt: number, input: InputState, layout: HudLayout, scale: number, locked: number): void {
    this.project(layout);
    const { width, height, inset } = layout;
    const lookX = input.look.x;
    const lookY = input.look.y;
    // The kit gives look in radians. These bring it back to about the distance the hand moved.
    const gain = input.device === 'keyboard' ? 420 : input.device === 'touch' ? 235 : Math.min(320, width * 0.24);
    // Taking hold of the mouse can report one great jump of it: leave out the first moments of a run,
    // and any leap no hand makes in a frame.
    this.age += dt;
    const far = Math.hypot(lookX, lookY) * gain;
    const looking = this.age > 0.45 && far > 0.004 && !(input.device === 'keyboard' && far > 260);
    const startX = this.x;
    const startY = this.y;

    if (locked < 0) { this.pullX = 0; this.pullY = 0; }
    if (locked >= 0) {
      this.held = locked;
      const fade = Math.exp(-dt * 1.4);
      if (this.age > 0.45 && far <= 260) { this.pullX = this.pullX * fade + lookX * gain; this.pullY = this.pullY * fade - lookY * gain; }
      if (Math.hypot(this.pullX, this.pullY) > Math.max(24, this.spots[locked].reach * scale) * 1.35) {
        this.held = -1;
        this.quiet = 0;
        this.x = this.spots[locked].x + this.pullX;
        this.y = this.spots[locked].y + this.pullY;
      }
    }
    else if (looking) {
      this.held = -1;
      this.x += lookX * gain;
      this.y -= lookY * gain;
      this.quiet = 0;
    } else this.quiet += dt;

    const push = Math.hypot(input.move.x, input.move.y);
    if (push < 0.45) this.stepIn = 0;
    else if (locked < 0) {
      this.stepIn -= dt;
      if (this.stepIn <= 0) {
        // The first step at once, then a pause, then a steady walk.
        this.stepIn = this.stepIn < -0.5 || this.held === -2 ? 0.2 : 0.34;
        this.step(input.move.x / push, -input.move.y / push);
      }
    }

    // A thumb or a stick lets go near a thing: take hold of it.
    if (this.held < 0 && input.device !== 'keyboard' && this.quiet > 0.12) {
      const near = this.under(scale, 1.25);
      if (near >= 0) this.held = near;
    }
    if (this.held >= 0) {
      const spot = this.spots[this.held];
      const k = 1 - Math.exp(-dt * 20);
      this.x += (spot.x - this.x) * k;
      this.y += (spot.y - this.y) * k;
    }
    this.x = Math.min(width - inset.right - 14, Math.max(inset.left + 14, this.x));
    this.y = Math.min(height - inset.bottom - 14, Math.max(inset.top + 14, this.y));
    this.still = Math.hypot(this.x - startX, this.y - startY) > 0.8 ? 0 : this.still + dt;

    const near = this.held >= 0 ? this.held : this.under(scale, 1);
    if (near >= 0) this.focus = near;
    else {
      const at = this.onGlass();
      this.focus = at.x > -3.5 && at.x < 3.5 && at.y > 1.62 && at.y < 5.15 ? GLASS : NOTHING;
    }
  }

  private under(scale: number, slack: number): number {
    let best = 1;
    let found = -1;
    this.spots.forEach((spot, i) => {
      const reach = Math.max(24, spot.reach * scale) * slack;
      const far = Math.hypot(spot.x - this.x, spot.y - this.y) / reach;
      if (far < best) { best = far; found = i; }
    });
    return found;
  }

  private step(dx: number, dy: number): void {
    let best = 1e9;
    let found = -1;
    this.spots.forEach((spot, i) => {
      if (i === this.held) return;
      const x = spot.x - this.x;
      const y = spot.y - this.y;
      const forward = x * dx + y * dy;
      if (forward < 12) return;
      const aside = Math.abs(x * dy - y * dx);
      if (aside > forward * 1.9) return;
      const cost = forward + aside * 2.2;
      if (cost < best) { best = cost; found = i; }
    });
    if (found >= 0) this.held = found;
  }

  /** Where the finger meets the front glass, in the world. */
  onGlass(): { x: number; y: number } {
    ray.set(this.ndcX, this.ndcY, 0.5).unproject(this.camera).sub(this.camera.position);
    const t = (GLASS_Z - this.camera.position.z) / ray.z;
    return { x: this.camera.position.x + ray.x * t, y: this.camera.position.y + ray.y * t };
  }

  /** Where the finger meets the top of the desk, or null when it is on something else or on the wall. */
  onDesk(): { x: number; z: number } | null {
    ray.set(this.ndcX, this.ndcY, 0.5).unproject(this.camera).sub(this.camera.position);
    if (ray.y > -1e-3) return null;
    const t = -this.camera.position.y / ray.y;
    const z = this.camera.position.z + ray.z * t;
    return z > -8 ? { x: this.camera.position.x + ray.x * t, z } : null;
  }

  private ndcX = 0;
  private ndcY = 0;

  /** Draws the ring. `fill` 0 to 1 shows a spring's winding, or -1 for a plain ring. */
  draw(dt: number, layout: HudLayout, scale: number, fill: number, pressed: boolean, color: number): void {
    this.ndcX = (this.x / layout.width) * 2 - 1;
    this.ndcY = 1 - (this.y / layout.height) * 2;
    const size = fill >= 0 ? Math.max(54, scale * 1.5) : 34;
    const now = this.uniforms.uSize.value.x * layout.width * 0.5;
    const eased = now > 0 ? now + (size - now) * (1 - Math.exp(-dt * 16)) : size;
    this.uniforms.uSize.value.set((eased * 2) / layout.width, (eased * 2) / layout.height);
    this.uniforms.uPixel.value = 3 / eased;
    this.uniforms.uFill.value = fill;
    this.grip += ((pressed ? 1 : 0) - this.grip) * (1 - Math.exp(-dt * 22));
    this.uniforms.uGrip.value = this.grip;
    this.uniforms.uPulse.value = Math.max(0, this.uniforms.uPulse.value - dt * 3.2);
    this.uniforms.uColor.value.setHex(color);
    this.mesh.visible = true;
    probe.set(this.ndcX, this.ndcY, 0.9).unproject(this.camera);
    this.mesh.position.copy(probe);
  }

  /** Puts it straight on what it holds, with no glide. */
  place(layout: HudLayout): void {
    this.project(layout);
    if (this.held >= 0) { this.x = this.spots[this.held].x; this.y = this.spots[this.held].y; }
    this.ndcX = (this.x / layout.width) * 2 - 1;
    this.ndcY = 1 - (this.y / layout.height) * 2;
  }
}
