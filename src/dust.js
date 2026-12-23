import * as THREE from 'three';
import { glowTexture, spriteGlsl } from './glow.js';

// Floating dust: small green/white specks drifting around the tornado.
// Some sit close to the camera so pointer parallax gives real depth.
const vert = /* glsl */ `
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aDust;     // xyz base position, w seed
  varying vec3 vCol;
  varying float vA;
  void main() {
    float s = aDust.w;
    vec3 p = aDust.xyz;
    // slow swirl around the vortex axis plus a gentle drift upward
    float ang = uTime * (0.03 + 0.05 * fract(s * 7.0)) * (p.y > 0.0 ? 1.0 : 1.3);
    p.xz = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * p.xz;
    p.y += mod(uTime * (0.05 + 0.12 * fract(s * 3.0)) + s * 20.0, 16.0) - 8.0;
    p.x += sin(uTime * 0.4 + s * 30.0) * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp((0.012 + 0.016 * pow(fract(s * 13.0), 4.0)) * uScale / -mv.z, 1.0, 2.6);
    vCol = fract(s * 5.0) < 0.65 ? vec3(0.35, 1.0, 0.3) : vec3(0.8, 0.9, 0.85);
    float tw = 0.55 + 0.45 * sin(uTime * (1.0 + 2.0 * fract(s * 11.0)) + s * 50.0);
    vA = tw * smoothstep(0.5, 2.0, -mv.z) * (0.35 + 0.65 * fract(s * 17.0));
  }
`;
const frag = /* glsl */ `
  ${spriteGlsl}
  uniform float uFade;
  varying vec3 vCol;
  varying float vA;
  void main() {
    gl_FragColor = vec4(safeColor(vCol * spriteMask() * vA * uFade * 0.8), 1.0);
  }
`;

export class Dust {
  constructor({ count = 900 } = {}) {
    const d = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      const near = Math.random() < 0.12;
      const r = near ? 3 + Math.random() * 6 : 2 + Math.random() * 12;
      const a = Math.random() * Math.PI * 2;
      d.set([Math.cos(a) * r + 1, (Math.random() - 0.5) * 18, Math.sin(a) * r + (near ? 5 : 0), Math.random()], i * 4);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute('aDust', new THREE.BufferAttribute(d, 4));
    this.uniforms = { uTime: { value: 0 }, uScale: { value: 800 }, uFade: { value: 1 }, uSprite: { value: glowTexture() } };
    this.points = new THREE.Points(geo, new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: vert, fragmentShader: frag,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.points.frustumCulled = false;
  }
  update(time, scale) {
    this.uniforms.uTime.value = time;
    this.uniforms.uScale.value = scale;
  }
}
