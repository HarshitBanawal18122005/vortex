import * as THREE from 'three';
import { glowTexture, spriteGlsl } from './glow.js';
import { hues } from './colors.js';
import { glsl as funnelGlsl, BOTTOM, HEIGHT, mouth, funnelZ, funnelRadius, funnelCenter, funnelOmega } from './funnel.js';

/*
 * Every stored idea orbits inside the tornado as a bright comet streak.
 * Like the tornado, positions are computed entirely on the GPU; the CPU
 * mirror (positionAt) lets the fly-in animation land exactly on the comet.
 */

const TRAIL = 30;
const TRAIL_LEN = 0.7;       // in phase-seconds
const ORBIT_SCALE = 0.62;    // fraction of the funnel radius
const SPEED = 0.6;           // fraction of the surrounding vortex speed
const MAX = 600;             // most recent ideas shown as comets

const vertexShader = /* glsl */ `
  uniform float uPhase;
  uniform float uTime;
  uniform float uGrow;
  uniform float uScale;
  uniform float uSize;
  uniform float uTrailLen;

  attribute vec4 aIdea;    // x: angle, y: height t, z: birth time (uTime units), w: unused
  attribute float aTrail;

  varying vec3 vColor;
  varying float vAlpha;

  ${funnelGlsl}

  void main() {
    float a0 = aIdea.x;
    float t = aIdea.y;
    float birth = min(aIdea.z, 1.0e8);

    float back = aTrail * uTrailLen;
    float sampleTime = uTime - back;
    float tb = t + 0.015 * sin(sampleTime * 0.6 + a0 * 5.0);      // gentle bob
    float w = funnelOmega(t) * ${SPEED.toFixed(3)};
    float angle = a0 + (uPhase - back) * w;

    float grow = 1.0 + 0.14 * uGrow;
    float r = funnelRadius(tb) * grow * ${ORBIT_SCALE.toFixed(3)};
    vec3 pos = funnelCenter(tb, sampleTime) + vec3(cos(angle) * r, ${BOTTOM.toFixed(3)} + ${HEIGHT.toFixed(3)} * tb * grow, sin(angle) * r * funnelZ(tb));

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float head = pow(1.0 - aTrail, 5.0);
    gl_PointSize = uSize * (0.35 + 0.65 * (1.0 - aTrail) + 0.8 * head) * uScale / -mv.z;

    vec3 col = palette(t);
    vColor = mix(col, vec3(1.0), 0.1 + 0.35 * head) * (2.2 + 1.2 * head);

    // appear smoothly, and let the tail grow out from the head after birth
    float born = smoothstep(birth, birth + 0.3, uTime) * smoothstep(birth, birth + 0.25, sampleTime);
    vAlpha = born * pow(1.0 - aTrail, 1.3) * pastBall(mv.xyz, (modelViewMatrix * vec4(ballCenter(uTime), 1.0)).xyz);
  }
`;

const fragmentShader = /* glsl */ `
  ${spriteGlsl}
  uniform float uFade;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    gl_FragColor = vec4(safeColor(vColor * spriteMask() * vAlpha * uFade), 1.0);
  }
`;

export class Comets {
  constructor() {
    this.ideas = [];
    this.geo = new THREE.BufferGeometry();
    this.uniforms = {
      uPhase: { value: 0 },
      uTime: { value: 0 },
      uGrow: { value: 0 },
      uScale: { value: 500 },
      uSize: { value: 0.1 },
      uMouth: mouth,
      uHue: hues,
      uFade: { value: 1 },
      uTrailLen: { value: TRAIL_LEN },
      uSprite: { value: glowTexture() },
    };
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });
    this.points = new THREE.Points(this.geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 2;
    this._center = new THREE.Vector3();
    this.setIdeas([]);
  }

  /**
   * Rebuilds the comet buffer. `births` maps idea id -> birth time; ideas not in it
   * are shown immediately (born in the past), ideas with a far-future birth (1e8) stay hidden.
   */
  setIdeas(ideas, births = new Map()) {
    this.ideas = ideas.slice(-MAX);
    const n = this.ideas.length;
    const total = Math.max(1, n * TRAIL);
    const data = new Float32Array(total * 4);
    const trail = new Float32Array(total);
    let i = 0;
    this.index = new Map();
    this.ideas.forEach((idea, k) => {
      this.index.set(idea.id, k);
      const b = births.has(idea.id) ? births.get(idea.id) : -1e6;
      const birth = Number.isFinite(b) ? b : 1e8;   // hidden until it lands
      for (let s = 0; s < TRAIL; s++, i++) {
        data[i * 4] = idea.orbitA;
        data[i * 4 + 1] = idea.orbitT;
        data[i * 4 + 2] = birth;
        trail[i] = s / TRAIL;
      }
    });
    this.geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(total * 3), 3));
    this.geo.setAttribute('aIdea', new THREE.BufferAttribute(data, 4));
    this.geo.setAttribute('aTrail', new THREE.BufferAttribute(trail, 1));
    this.geo.setDrawRange(0, n * TRAIL);
  }

  /** Sets one idea's birth time (makes a hidden comet appear). */
  setBirth(id, birth) {
    const k = this.index.get(id);
    if (k === undefined) return;
    const attr = this.geo.getAttribute('aIdea');
    for (let s = 0; s < TRAIL; s++) attr.array[(k * TRAIL + s) * 4 + 2] = birth;
    attr.needsUpdate = true;
  }

  /** CPU mirror of the shader head position. */
  positionAt(idea, phase, time, grow, out) {
    const t = idea.orbitT + 0.015 * Math.sin(time * 0.6 + idea.orbitA * 5.0);
    const w = funnelOmega(idea.orbitT) * SPEED;
    const angle = idea.orbitA + phase * w;
    const g = 1 + 0.14 * grow;
    const r = funnelRadius(t) * g * ORBIT_SCALE;
    funnelCenter(t, time, this._center);
    return out.set(
      this._center.x + Math.cos(angle) * r,
      BOTTOM + HEIGHT * t * g,
      this._center.z + Math.sin(angle) * r * funnelZ(t)
    );
  }

  update(phase, time, grow, scale) {
    this.uniforms.uPhase.value = phase;
    this.uniforms.uTime.value = time;
    this.uniforms.uGrow.value = grow;
    this.uniforms.uScale.value = scale;
  }
}
