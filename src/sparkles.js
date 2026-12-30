import * as THREE from 'three';
import { glsl as funnelGlsl, mouth } from './funnel.js';
import { hues } from './colors.js';

/*
 * Sparkles around the black ball at the tornado's base. Each one is flung off the
 * ball's side, drifts outward while it circles, twinkles, and goes out. The brightest
 * are small four-pointed stars. Drawn after the bloom, like the other small sprites.
 */
const vert = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  uniform float uScale;
  uniform float uPx;
  uniform float uHover;
  attribute vec4 aSpark;     // x: angle, y: phase, z: size, w: speed
  varying vec3 vCol;
  varying float vA;
  varying float vStar;
  ${funnelGlsl}
  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  void main() {
    float s = fract(aSpark.y + uTime * 0.11 * aSpark.w);
    float turn = floor(aSpark.y + uTime * 0.11 * aSpark.w);
    float h = hash(aSpark.x * 3.1 + turn * 1.7), h2 = hash(aSpark.x * 7.7 + turn);
    float r = BALL_R * (1.10 + (0.9 + 2.9 * h) * (1.0 - pow(1.0 - s, 1.8)));
    float ang = aSpark.x + turn * 2.4 + uPhase * 0.5 + 1.5 * (1.0 - exp(-s * 2.5));
    float y = (h2 - 0.5) * (0.7 + 2.0 * s) + 0.35 * s - 0.1;
    vec3 ball = ballCenter(uTime);
    vec4 mv = modelViewMatrix * vec4(ball + vec3(cos(ang) * r, y + RING_TILT * sin(ang) * r, sin(ang) * r), 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = pow(0.5 + 0.5 * sin(uTime * (3.0 + 6.0 * h) + aSpark.x * 60.0), 4.0);
    vStar = step(0.55, aSpark.z);
    float size = mix(0.07 + 0.09 * aSpark.z, 0.34 + 0.42 * (aSpark.z - 0.55) / 0.45, vStar) * (0.7 + 0.5 * tw);
    gl_PointSize = clamp(size * uScale / -mv.z, 2.0 * uPx, 46.0 * uPx);
    vCol = mix(hueColor(mix(uHue[0], uHue[1], h)), vec3(1.0), 0.3 + 0.4 * tw);
    vA = smoothstep(0.0, 0.08, s) * pow(1.0 - s, 1.4) * (0.18 + 1.1 * tw) * (1.0 + 0.8 * uHover);
    vA *= pastBall(mv.xyz, (modelViewMatrix * vec4(ball, 1.0)).xyz) * smoothstep(0.5, 2.5, -mv.z);
  }
`;
const frag = /* glsl */ `
  uniform float uFade;
  varying vec3 vCol;
  varying float vA;
  varying float vStar;
  void main() {
    vec2 p = abs(gl_PointCoord * 2.0 - 1.0);
    float d = length(p);
    float soft = exp(-d * d * 7.0);
    float star = exp(-d * d * 60.0) * 1.4 + (exp(-p.y * 26.0) * exp(-p.x * 3.6) + exp(-p.x * 26.0) * exp(-p.y * 3.6)) * 0.85;
    float m = mix(soft, star, vStar) * (1.0 - smoothstep(0.8, 1.0, max(p.x, p.y)));
    gl_FragColor = vec4(min(vCol * m * vA * uFade * 1.5, 4.0), 1.0);
  }
`;

export class Sparkles {
  constructor({ count = 320 } = {}) {
    const a = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) a.set([Math.random() * Math.PI * 2, Math.random(), Math.random(), 0.7 + 0.8 * Math.random()], i * 4);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute('aSpark', new THREE.BufferAttribute(a, 4));
    this.uniforms = { uTime: { value: 0 }, uPhase: { value: 0 }, uScale: { value: 800 }, uPx: { value: 1 }, uFade: { value: 1 }, uHover: { value: 0 }, uMouth: mouth, uHue: hues };
    this.points = new THREE.Points(geo, new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: vert, fragmentShader: frag,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.points.frustumCulled = false;
  }
  update(time, phase, scale, px, hover) {
    const u = this.uniforms;
    u.uTime.value = time; u.uPhase.value = phase; u.uScale.value = scale; u.uPx.value = px; u.uHover.value = hover;
  }
}
