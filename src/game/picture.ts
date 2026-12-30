// How the scene reaches the screen: a glow round what is bright, then a last
// pass that warms the lights, cools the darks and rounds off the corners.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Kit } from '../platform/kit/types';

const VERTEX = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FRAGMENT = `
uniform sampler2D tDiffuse;
varying vec2 vUv;
void main() {
  vec4 at = texture2D(tDiffuse, vUv);
  vec3 c = at.rgb;
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c += mix(vec3(-0.006, 0.004, 0.016), vec3(0.016, 0.004, -0.014), smoothstep(0.08, 0.7, l));
  c = mix(vec3(l), c, 1.08);
  vec2 q = (vUv - 0.5) * vec2(1.0, 0.92);
  c *= 1.0 - smoothstep(0.32, 0.86, length(q)) * 0.5;
  gl_FragColor = vec4(c, at.a);
}`;

// A polished edge far from the camera can be one pixel, thousands of times brighter than white,
// and the glow would spread it over the whole view. This caps it, keeping its colour.
const CAP = `
uniform sampler2D tDiffuse;
varying vec2 vUv;
void main() {
  vec4 at = texture2D(tDiffuse, vUv);
  float most = max(at.r, max(at.g, at.b));
  if (!(most >= 0.0 && most < 60000.0)) { gl_FragColor = vec4(3.0, 2.6, 2.0, 1.0); return; }
  gl_FragColor = vec4(at.rgb * min(1.0, 3.0 / max(most, 0.001)), at.a);
}`;

export class Picture {
  private composer: EffectComposer | null = null;
  private readonly size = new THREE.Vector2();
  private made = '';
  private quality: Kit['quality'] = 'high';

  constructor(private readonly kit: Kit, private readonly scene: THREE.Scene, private readonly camera: THREE.PerspectiveCamera) {}

  render(renderer: THREE.WebGLRenderer): void {
    if (this.kit.quality === 'low') { renderer.render(this.scene, this.camera); return; }
    renderer.getDrawingBufferSize(this.size);
    if (!this.composer || this.quality !== this.kit.quality) {
      if (this.composer) { for (const pass of this.composer.passes) pass.dispose(); this.composer.dispose(); }
      this.quality = this.kit.quality;
      this.made = '';
      const target = new THREE.WebGLRenderTarget(this.size.x, this.size.y, { type: THREE.HalfFloatType, samples: this.quality === 'high' ? 4 : 2 });
      this.composer = new EffectComposer(renderer, target);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.composer.addPass(new ShaderPass(new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: null } }, vertexShader: VERTEX, fragmentShader: CAP })));
      this.composer.addPass(new UnrealBloomPass(new THREE.Vector2(this.size.x / 2, this.size.y / 2), 0.25, 0.55, 1.05));
      this.composer.addPass(new OutputPass());
      this.composer.addPass(new ShaderPass(new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: null } }, vertexShader: VERTEX, fragmentShader: FRAGMENT })));
    }
    const key = `${this.size.x}x${this.size.y}`;
    if (key !== this.made) { this.made = key; this.composer.setSize(this.size.x, this.size.y); }
    this.composer.render();
  }
}
