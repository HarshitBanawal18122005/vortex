import * as THREE from 'three';
import { glowTexture, spriteGlsl } from './glow.js';

// Calm dark space behind the Ideas and Vault screens: a sparse, slowly
// drifting starfield with faint rainbow tints. Very cheap to render.

const vert = /* glsl */ `
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aStar;     // xyz direction*radius, w: seed
  varying vec3 vCol;
  varying float vA;
  vec3 rainbow(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
  void main() {
    vec3 p = aStar.xyz;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 0.65 + 0.35 * sin(uTime * (0.6 + aStar.w * 2.0) + aStar.w * 40.0);
    gl_PointSize = max(1.5, (0.04 + 0.1 * pow(fract(aStar.w * 13.0), 3.0)) * uScale / -mv.z);
    vCol = mix(vec3(1.0), rainbow(aStar.w), 0.45);
    vA = tw;
  }
`;
const frag = /* glsl */ `
  ${spriteGlsl}
  uniform float uFade;
  varying vec3 vCol;
  varying float vA;
  void main() {
    gl_FragColor = vec4(safeColor(vCol * spriteMask() * vA * uFade * 0.9), 1.0);
  }
`;

export class Space {
  constructor({ count = 2500 } = {}) {
    const stars = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(15 + Math.random() * 45);
      stars.set([v.x, v.y, v.z, Math.random()], i * 4);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute('aStar', new THREE.BufferAttribute(stars, 4));
    this.uniforms = { uTime: { value: 0 }, uScale: { value: 500 }, uFade: { value: 0 }, uSprite: { value: glowTexture() } };
    this.points = new THREE.Points(geo, new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: vert, fragmentShader: frag,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.points.frustumCulled = false;
    this.group = new THREE.Group();
    this.group.add(this.points);
  }
  set fade(v) { this.uniforms.uFade.value = v; }
  get fade() { return this.uniforms.uFade.value; }
  update(dt, time, scale) {
    this.uniforms.uTime.value = time;
    this.uniforms.uScale.value = scale;
    this.group.rotation.y += dt * 0.01;
    this.group.rotation.x = Math.sin(time * 0.05) * 0.05;
  }
}
