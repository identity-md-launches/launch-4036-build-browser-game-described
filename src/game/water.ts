// The water and the glass round it: light moving on the sand, shafts from the
// lamp, bubbles, the skin of the surface, and the rings a tap leaves.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { GLASS_Z } from './tank';
import { glow, makeRng, paint } from './textures';

const CAUSTIC_VERTEX = `
varying vec2 vAt;
void main() {
  vAt = uv * vec2(7.0, 3.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const CAUSTIC_FRAGMENT = `
uniform float uTime;
uniform float uStrength;
uniform vec3 uColor;
varying vec2 vAt;
void main() {
  vec2 p = mod(vAt * 3.4, 6.28318) - 250.0;
  vec2 i = p;
  float c = 1.0;
  for (int n = 0; n < 4; n++) {
    float t = uTime * (1.0 - 3.5 / float(n + 1));
    i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + t) / 0.006), p.y / (cos(i.y + t) / 0.006)));
  }
  c = 1.17 - pow(c / 4.0, 1.4);
  float light = pow(abs(c), 8.0);
  vec2 q = vAt / vec2(7.0, 3.0);
  float edge = smoothstep(0.0, 0.12, q.x) * smoothstep(0.0, 0.12, 1.0 - q.x) * smoothstep(0.0, 0.2, q.y) * smoothstep(0.0, 0.2, 1.0 - q.y);
  gl_FragColor = vec4(uColor * clamp(light, 0.0, 1.4) * uStrength * edge, 1.0);
}`;

const INNER = 7;
const BUBBLES = 60;

interface Bubble { x: number; y: number; z: number; size: number; shift: number; rise: number }
interface Ripple { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; age: number }

export class Water {
  readonly group = new THREE.Group();
  private readonly uniforms = { uTime: { value: 0 }, uStrength: { value: 0.3 }, uColor: { value: new THREE.Color(0.72, 0.95, 0.86) } };
  private readonly wallUniforms = { uTime: this.uniforms.uTime, uStrength: { value: 0.1 }, uColor: this.uniforms.uColor };
  private readonly caustics: THREE.Mesh[] = [];
  private readonly shafts: THREE.Mesh[] = [];
  private readonly shaftMaterial: THREE.MeshBasicMaterial;
  private readonly bubbles: Bubble[] = [];
  private readonly bubbleMesh: THREE.InstancedMesh;
  private readonly surface: THREE.Mesh;
  private readonly inner: THREE.PointLight;
  private readonly skin: THREE.Texture;
  private readonly ripples: Ripple[] = [];
  private readonly placer = new THREE.Object3D();
  /** The spot of light a tap leaves on the glass, and how much of it is left. */
  private readonly spark: THREE.Sprite;
  private sparkLeft = 0;
  /** How awake the tank's own light is: it comes up with the main spring. */
  private wake = 0;
  private readonly rng = makeRng(77);

  constructor(private readonly kit: Kit) {
    const flat = (color: number, opacity: number, z: number, order: number) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(7.12, 3.34), new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
      mesh.position.set(0, 3.28, z);
      mesh.renderOrder = order;
      this.group.add(mesh);
    };
    // Depth: a thin veil of green behind the fish and a thinner one before them.
    flat(0x0e4a4e, 0.12, -0.98, 1);
    flat(0x1f8a8c, 0.1, 1.2, 4);

    const material = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: CAUSTIC_VERTEX, fragmentShader: CAUSTIC_FRAGMENT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(7.1, 2.8), material);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 1.8, 0);
    const faint = new THREE.ShaderMaterial({ uniforms: this.wallUniforms, vertexShader: CAUSTIC_VERTEX, fragmentShader: CAUSTIC_FRAGMENT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(7.1, 3.2), faint);
    wall.position.set(0, 3.3, -1.02);
    this.caustics.push(floor, wall);
    // A light of the tank's own, under the lid. It falls off slowly, so what swims past it is lit but not burnt out.
    this.inner = new THREE.PointLight(0xffe9c9, INNER, 9, 1);
    this.inner.position.set(0.4, 5.1, 1.1);
    this.group.add(this.inner);
    for (const mesh of this.caustics) { mesh.renderOrder = 2; this.group.add(mesh); }

    const beam = paint(kit, 64, 256, 91, true, (ctx, w, h) => {
      const across = ctx.createLinearGradient(0, 0, w, 0);
      across.addColorStop(0, 'rgba(255,255,255,0)');
      across.addColorStop(0.5, 'rgba(255,255,255,1)');
      across.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = across;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'destination-in';
      const down = ctx.createLinearGradient(0, 0, 0, h);
      down.addColorStop(0, 'rgba(255,255,255,1)');
      down.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = down;
      ctx.fillRect(0, 0, w, h);
    }, false);
    this.shaftMaterial = new THREE.MeshBasicMaterial({ map: beam, color: 0xffe0ae, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    for (let i = 0; i < 6; i += 1) {
      const shaft = new THREE.Mesh(new THREE.PlaneGeometry(0.7 + (i % 3) * 0.35, 3.3), this.shaftMaterial);
      shaft.position.set(-2.4 + i * 0.95, 3.25, -0.5 + (i % 2) * 0.7);
      shaft.rotation.z = 0.2;
      shaft.renderOrder = 3;
      this.shafts.push(shaft);
      this.group.add(shaft);
    }

    this.skin = paint(kit, 256, 256, 92, false, (ctx, w, h, rng) => {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i += 1) {
        const x = rng() * w; const y = rng() * h; const r = 14 + rng() * 34;
        for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) {
          const g = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
          g.addColorStop(0, i % 2 === 0 ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)');
          g.addColorStop(1, 'rgba(128,128,128,0)');
          ctx.fillStyle = g;
          ctx.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
        }
      }
    });
    this.skin.repeat.set(3, 1.2);
    this.surface = new THREE.Mesh(new THREE.PlaneGeometry(7.1, 2.8), new THREE.MeshStandardMaterial({ color: 0x4fa6a4, bumpMap: this.skin, bumpScale: 3, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false }));
    this.surface.rotation.x = -Math.PI / 2;
    this.surface.position.y = 4.98;
    this.surface.renderOrder = 5;
    this.group.add(this.surface);

    // The glass shows only what it reflects.
    const pane = new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.05, metalness: 0, bumpMap: this.skin, bumpScale: 0.12, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: 1.1 });
    const front = new THREE.Mesh(new THREE.PlaneGeometry(7.14, 3.6), pane);
    front.position.set(0, 3.42, GLASS_Z - 0.03);
    front.renderOrder = 8;
    this.group.add(front);
    for (const x of [-3.56, 3.56]) {
      const side = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 3.6), pane);
      side.rotation.y = x < 0 ? -Math.PI / 2 : Math.PI / 2;
      side.position.set(x, 3.42, 0);
      side.renderOrder = 8;
      this.group.add(side);
    }
    const streak = paint(kit, 256, 128, 93, true, (ctx, w, h) => {
      for (const [x, wide, a] of [[60, 26, 0.5], [100, 9, 0.32], [205, 16, 0.26]]) {
        const g = ctx.createLinearGradient(x - wide, 0, x + wide, 0);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(0.5, `rgba(255,255,255,${a})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(x - wide + 26, 0); ctx.lineTo(x + wide + 26, 0); ctx.lineTo(x + wide - 26, h); ctx.lineTo(x - wide - 26, h);
        ctx.fill();
      }
    }, false);
    const sheen = new THREE.Mesh(new THREE.PlaneGeometry(7.14, 3.6), new THREE.MeshBasicMaterial({ map: streak, color: 0xffe9c8, transparent: true, opacity: 0.09, blending: THREE.AdditiveBlending, depthWrite: false }));
    sheen.position.set(0, 3.42, GLASS_Z - 0.01);
    sheen.renderOrder = 9;
    this.group.add(sheen);

    const count = BUBBLES;
    for (let i = 0; i < count; i += 1) {
      const bubble: Bubble = { x: 0, y: 0, z: 0, size: 0, shift: this.rng() * 7, rise: 1 };
      this.place(bubble, 1.75 + this.rng() * 3.2);
      this.bubbles.push(bubble);
    }
    this.bubbleMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshStandardMaterial({ color: 0xcdeee8, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.42, bumpMap: this.skin, bumpScale: 0.1, envMapIntensity: 2, depthWrite: false }), count);
    this.bubbleMesh.frustumCulled = false;
    this.bubbleMesh.renderOrder = 3;
    this.group.add(this.bubbleMesh);

    this.spark = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow(kit), color: 0xffe6b8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.spark.renderOrder = 10;
    this.spark.visible = false;
    this.group.add(this.spark);
    for (let i = 0; i < 6; i += 1) {
      const ring = new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      const mesh = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 56), ring);
      mesh.visible = false;
      mesh.renderOrder = 10;
      this.ripples.push({ mesh, material: ring, age: 9 });
      this.group.add(mesh);
    }
  }

  private place(bubble: Bubble, y: number): void {
    // Three small vents in the sand, and strays.
    const vent = Math.floor(this.rng() * 4);
    bubble.x = vent < 3 ? [-1.75, 1.6, 2.85][vent] + (this.rng() - 0.5) * 0.18 : (this.rng() - 0.5) * 6;
    bubble.z = vent < 3 ? [-0.85, -0.6, 0.3][vent] + (this.rng() - 0.5) * 0.18 : -0.9 + this.rng() * 1.8;
    bubble.y = y;
    bubble.size = 0.012 + Math.pow(this.rng(), 2) * 0.034;
    bubble.rise = 0.5 + this.rng() * 0.4;
  }

  /** Rings on the glass where it was tapped, and a few bubbles knocked loose. */
  tap(x: number, y: number): void {
    this.sparkLeft = this.kit.reducedMotion ? 0.4 : 1;
    this.spark.position.set(x, y, GLASS_Z + 0.01);
    const start = [0, 0.09];
    for (const delay of start) {
      const ripple = this.ripples.reduce((oldest, r) => (r.age > oldest.age ? r : oldest));
      ripple.age = -delay;
      ripple.mesh.position.set(x, y, GLASS_Z + 0.02);
    }
    for (let i = 0; i < 7; i += 1) {
      const bubble = this.bubbles[Math.floor(this.rng() * this.bubbles.length)];
      bubble.x = x + (this.rng() - 0.5) * 0.7;
      bubble.y = Math.min(4.8, Math.max(1.8, y + (this.rng() - 0.5) * 0.7));
      bubble.z = 0.9 + this.rng() * 0.3;
    }
  }

  /** A small ring on the glass, from the inside: a nose against it. */
  kiss(x: number, y: number): void {
    const ripple = this.ripples.reduce((oldest, r) => (r.age > oldest.age ? r : oldest));
    ripple.age = 0.3;
    ripple.mesh.position.set(x, y, GLASS_Z - 0.04);
    this.burst(x, y, 0.95, 2);
  }

  /** A puff of bubbles out of the works. */
  burst(x: number, y: number, z: number, count: number): void {
    for (let i = 0; i < count; i += 1) {
      const bubble = this.bubbles[Math.floor(this.rng() * this.bubbles.length)];
      bubble.x = x + (this.rng() - 0.5) * 0.6;
      bubble.y = y + (this.rng() - 0.5) * 0.4;
      bubble.z = z + this.rng() * 0.3;
      bubble.rise = 0.7 + this.rng() * 0.7;
    }
  }

  /** `power` is how fast the main spring turns; `stir` is how hard the fish are swimming; `sinking` turns the bubbles over; `swirl` winds them into the whirlpool. */
  update(dt: number, clock: number, power: number, stir: number, sinking: number, swirl: number, dark: number): void {
    const low = this.kit.quality === 'low';
    for (const mesh of this.caustics) mesh.visible = !low;
    const calm = this.kit.reducedMotion ? 0.35 : 1;
    this.uniforms.uTime.value += dt * (0.35 + stir * 0.35) * calm;
    this.wake += (Math.min(1, power * 1.15) - this.wake) * (1 - Math.exp(-dt * 2.6));
    const awake = 0.45 + 0.55 * this.wake;
    this.uniforms.uStrength.value = 0.32 * awake * (1 - dark * 0.8);
    this.wallUniforms.uStrength.value = 0.075 * (1 - dark * 0.8);
    this.inner.intensity = INNER * awake * (1 - dark * 0.42);
    this.shaftMaterial.opacity = 0.17 * awake * (1 - dark);
    this.shafts.forEach((shaft, i) => { shaft.scale.x = 0.8 + 0.35 * Math.sin(clock * (0.3 + i * 0.07) * calm + i * 2); });
    this.skin.offset.set(clock * 0.012, clock * 0.02);
    this.surface.position.y = 4.98 + Math.sin(clock * 0.8) * 0.006;

    this.bubbleMesh.count = low ? 26 : BUBBLES;
    this.bubbles.forEach((bubble, i) => {
      const speed = bubble.rise * (0.35 + stir * 0.55) * (1 - 2 * sinking);
      bubble.y += speed * dt;
      if (bubble.y > 4.95) this.place(bubble, sinking > 0.5 ? 4.9 : 1.72);
      if (bubble.y < 1.7) this.place(bubble, sinking > 0.5 ? 4.9 : 1.74);
      if (swirl > 0.02) {
        const turn = dt * 2.2 * swirl;
        const x = bubble.x * Math.cos(turn) - bubble.z * 2.6 * Math.sin(turn);
        bubble.z = (bubble.x * Math.sin(turn)) / 2.6 + bubble.z * Math.cos(turn);
        bubble.x = Math.max(-3.3, Math.min(3.3, x));
        bubble.z = Math.max(-1, Math.min(1.1, bubble.z));
      }
      this.placer.position.set(bubble.x + Math.sin(clock * 2.3 + bubble.shift) * 0.035, bubble.y, bubble.z);
      this.placer.scale.setScalar(bubble.size);
      this.placer.updateMatrix();
      this.bubbleMesh.setMatrixAt(i, this.placer.matrix);
    });
    this.bubbleMesh.instanceMatrix.needsUpdate = true;

    this.sparkLeft = Math.max(0, this.sparkLeft - dt * 3.4);
    this.spark.visible = this.sparkLeft > 0;
    this.spark.scale.setScalar(1.5 - this.sparkLeft * 0.5);
    this.spark.material.opacity = this.sparkLeft * this.sparkLeft * 0.7;

    for (const ripple of this.ripples) {
      ripple.age += dt;
      const t = ripple.age / 0.62;
      ripple.mesh.visible = t >= 0 && t < 1;
      if (!ripple.mesh.visible) continue;
      ripple.mesh.scale.setScalar(0.08 + 0.85 * (1 - Math.pow(1 - t, 2.4)));
      ripple.material.opacity = 0.75 * Math.pow(1 - t, 1.6);
    }
  }
}
