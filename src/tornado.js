import * as THREE from 'three';
import { glsl as funnelGlsl, BOTTOM, HEIGHT, TILT, funnelCenter } from './funnel.js';
import { glowTexture } from './glow.js';

/*
 * GPU streak tornado.
 *
 * Every particle is a tapered ribbon of SEG curved segments, computed
 * entirely in the vertex shader; the CPU only updates a few uniforms.
 *
 * Particles stream DOWN a curved horn on a steep helix (funnel.js). Each
 * ribbon vertex samples the particle's path a little back in time, so the
 * streaks are long fibres running along the funnel with a twist.
 *
 * Kinds:
 *   0  strand   members of ~10 bundles that share one helix -> bright fibres, dark gaps
 *   1  loose    dimmer individual streaks filling the body
 *   2  spark    red/pink/orange sparks bursting outward and down from the tip
 */

export const SEG = 12;
const STRANDS = 10;

const vertexShader = /* glsl */ `
  uniform float uPhase;
  uniform float uTime;
  uniform float uTrailLen;
  uniform float uScale;
  uniform vec2  uRes;
  uniform float uWidth;
  uniform float uGrow;
  uniform float uPulse;
  uniform float uDensity;

  attribute vec4 aData;      // x: angle, y: start height / spark phase, z: radius jitter, w: speed jitter
  attribute vec2 aRib;       // x: segment 0..SEG (0 = head), y: side -1 / +1
  attribute float aKind;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;

  ${funnelGlsl}

  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  vec3 path(float back, out float tOut, out float vis) {
    float a0 = aData.x;
    float rj = aData.z;
    float sj = aData.w;
    float time = uTime - back;
    float grow = 1.0 + 0.1 * uGrow;
    vis = 1.0;

    if (aKind > 1.5) {
      // spark: ballistic burst from the tip, outward and downward
      float rate = 0.55 * sj;
      float sHead = fract(aData.y + uPhase * rate);
      float s = sHead - back * rate;
      vis = step(0.0, s) * smoothstep(0.0, 0.04, s) * pow(1.0 - clamp(s, 0.0, 1.0), 1.6);
      s = max(s, 0.0);
      float life = s / rate;                        // seconds since launch
      float elev = mix(-0.15, -1.1, hash(a0 * 3.1));  // mostly downward
      float spd = 2.2 + 3.2 * hash(a0 * 9.7 + rj);
      vec3 dir = normalize(vec3(cos(a0), elev, sin(a0) * 0.8));
      vec3 tip = funnelCenter(0.0, uTime) + vec3(0.0, ${BOTTOM.toFixed(3)}, 0.0);
      tOut = s;
      return tip + dir * spd * life + vec3(0.0, -1.6 * life * life, 0.0);
    }

    // body: stream down the horn on a steep helix
    float P = uPhase - back;
    float t = fract(aData.y - RISE * P * (0.8 + 0.4 * hash(a0 * 13.1 + rj)));
    float ang = a0 + OMEGA * P * sj + TWIST * funnelF(t);
    float r = funnelRadius(t) * grow * (1.0 + 0.2 * rj);
    vec3 c = funnelCenter(t, time);
    float y = ${BOTTOM.toFixed(3)} + ${HEIGHT.toFixed(3)} * t;
    vis = smoothstep(0.0, 0.025, t) * (1.0 - smoothstep(0.9, 1.0, t));
    tOut = t;
    return c + vec3(cos(ang) * r, y, sin(ang) * r);
  }

  void main() {
    float k = aRib.x / ${SEG.toFixed(1)};             // 0 head .. 1 tail
    float h1 = hash(aData.x * 7.31 + aData.z);
    float len = uTrailLen * (0.6 + 0.8 * h1);
    if (aKind > 1.5) len = 0.16;
    float back = k * len;
    float eps = len / ${SEG.toFixed(1)} * 0.5;

    float t, vis, t2, vis2;
    vec3 p0 = path(back, t, vis);
    vec3 p1 = path(back + eps, t2, vis2);

    vec4 c0 = projectionMatrix * modelViewMatrix * vec4(p0, 1.0);
    vec4 c1 = projectionMatrix * modelViewMatrix * vec4(p1, 1.0);
    vec2 s0 = c0.xy / c0.w * uRes * 0.5;
    vec2 s1 = c1.xy / c1.w * uRes * 0.5;
    vec2 dir = s0 - s1;
    // hide a segment that would bridge the wrap from the tip back to the mouth
    float jump = step(uRes.y * 0.2, length(dir));
    dir = length(dir) > 1e-4 ? normalize(dir) : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);

    float kindW = aKind > 1.5 ? 1.3 : (aKind > 0.5 ? 0.8 : 1.0);
    float worldW = uWidth * kindW * (0.6 + 0.8 * hash(aData.x * 3.7)) * pow(1.0 - k, 0.6);
    float halfPx = worldW * uScale / max(c0.w, 0.1) * 0.5;
    float thin = clamp(halfPx / 0.6, 0.0, 1.0);
    halfPx = max(halfPx, 0.6);
    c0.xy += nrm * aRib.y * halfPx / (uRes * 0.5) * c0.w;
    gl_Position = c0;
    vSide = aRib.y;

    vec3 col;
    float intensity;
    float head = pow(1.0 - k, 6.0);
    if (aKind > 1.5) {
      float s = t;
      col = mix(vec3(1.0, 0.95, 0.8), vec3(1.0, 0.45, 0.05), smoothstep(0.0, 0.2, s));
      col = mix(col, vec3(1.0, 0.08, 0.25), smoothstep(0.2, 0.6, s));
      intensity = 3.0;
    } else {
      col = palette(t);
      // outer right edge of the flaring mouth glows blue
      vec3 pr = p0 - funnelCenter(t, uTime);
      float right = smoothstep(0.2, 1.0, pr.x / max(funnelRadius(t), 0.01));
      col = mix(col, vec3(0.1, 0.3, 1.0), right * smoothstep(0.62, 0.92, t));
      float hot = 1.0 - smoothstep(0.0, 0.06, t);
      intensity = 1.9 + 3.0 * hot;
      if (aKind > 0.5) intensity *= 0.75;
    }
    float glint = step(0.965, hash(aData.x * 91.7 + aData.y * 13.0));
    intensity *= 1.0 + head * (0.4 + 1.6 * glint);
    col = mix(col, vec3(1.0), head * (0.08 + 0.4 * glint));
    vColor = col * intensity * (1.0 + 0.45 * uGrow) * (1.0 + uPulse);

    // thin rope near the tip collects far more streaks per pixel than the wide mouth
    float density = aKind > 1.5 ? 1.6 : 0.22 + 0.78 * smoothstep(0.0, 1.6, funnelRadius(t));
    float tail = pow(1.0 - k, 1.2);
    vAlpha = uDensity * density * tail * thin * vis * vis2 * (1.0 - jump);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;
  void main() {
    float edge = 1.0 - vSide * vSide;
    gl_FragColor = vec4(clamp(vColor * vAlpha * edge, 0.0, 32.0), 1.0);
  }
`;

function gaussian() {
  const u = 1 - Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
const clampG = (g) => Math.max(-2.2, Math.min(2.2, g)) / 2.2;

export class Tornado {
  constructor({ count = 16000 } = {}) {
    this.count = count;
    this.phase = 0;
    this.spin = 1;
    this.targetSpin = 1;
    this.pulse = 0;

    const nStrand = Math.round(count * 0.6);
    const nLoose = Math.round(count * 0.3);
    // remainder = sparks
    const strands = Array.from({ length: STRANDS }, (_, i) => ({
      a: (i / STRANDS) * Math.PI * 2 + (Math.random() - 0.5) * 0.3,
      rj: clampG(gaussian()) * 0.5,
      sj: 0.95 + Math.random() * 0.1,
    }));

    const vpp = (SEG + 1) * 2;
    const total = count * vpp;
    const data = new Float32Array(total * 4);
    const rib = new Float32Array(total * 2);
    const kind = new Float32Array(total);
    const index = new Uint32Array(count * SEG * 6);

    let v = 0, ii = 0;
    for (let p = 0; p < count; p++) {
      let kd, a0, y, rj, sj;
      if (p < nStrand) {
        const s = strands[p % STRANDS];
        kd = 0;
        a0 = s.a + gaussian() * 0.07;
        rj = s.rj + gaussian() * 0.04;
        sj = s.sj;
        y = Math.random();
      } else if (p < nStrand + nLoose) {
        kd = 1;
        a0 = Math.random() * Math.PI * 2;
        rj = clampG(gaussian());
        sj = 0.9 + Math.random() * 0.2;
        y = Math.random();
      } else {
        kd = 2;
        a0 = Math.random() * Math.PI * 2;
        rj = Math.random();
        sj = 0.7 + Math.random() * 0.6;
        y = Math.random();
      }
      const base = v;
      for (let s = 0; s <= SEG; s++) {
        for (const side of [-1, 1]) {
          data[v * 4] = a0; data[v * 4 + 1] = y; data[v * 4 + 2] = rj; data[v * 4 + 3] = sj;
          rib[v * 2] = s;
          rib[v * 2 + 1] = side;
          kind[v] = kd;
          v++;
        }
      }
      for (let s = 0; s < SEG; s++) {
        const a = base + s * 2, b = a + 1, c = a + 2, d = a + 3;
        index.set([a, b, c, b, d, c], ii);
        ii += 6;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(total * 3), 3));
    geo.setAttribute('aData', new THREE.BufferAttribute(data, 4));
    geo.setAttribute('aRib', new THREE.BufferAttribute(rib, 2));
    geo.setAttribute('aKind', new THREE.BufferAttribute(kind, 1));
    geo.setIndex(new THREE.BufferAttribute(index, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 16);

    this.uniforms = {
      uPhase: { value: 0 },
      uTime: { value: 0 },
      uTrailLen: { value: 0.8 },
      uScale: { value: 800 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uWidth: { value: 0.014 },
      uGrow: { value: 0 },
      uPulse: { value: 0 },
      uDensity: { value: 0.055 * Math.min(1, Math.pow(7000 / count, 0.6)) },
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

    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.frustumCulled = false;

    // white-hot core at the tip: a tiny overexposed point inside a pink halo
    const glow = glowTexture();
    const mk = (color, scale) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glow, color, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      s.scale.setScalar(scale);
      s.renderOrder = 4;
      return s;
    };
    this.core = mk(new THREE.Color(5, 4.7, 4.4), 0.32);
    this.halo = mk(new THREE.Color(0.9, 0.22, 0.35), 1.1);

    this.group = new THREE.Group();
    this.group.rotation.x = TILT;
    this.group.add(this.mesh, this.halo, this.core);
    this._c = new THREE.Vector3();
  }

  setViewport(pixelsPerUnit, width, height) {
    this.uniforms.uScale.value = pixelsPerUnit;
    this.uniforms.uRes.value.set(width, height);
  }

  setGrow(v) { this.uniforms.uGrow.value = v; }
  get grow() { return this.uniforms.uGrow.value; }

  flash(amount = 0.6) { this.pulse = Math.min(1.2, this.pulse + amount); }

  update(dt, time) {
    this.spin += (this.targetSpin - this.spin) * Math.min(1, dt * 2.5);
    this.phase += dt * this.spin;
    this.uniforms.uPhase.value = this.phase;
    this.uniforms.uTime.value = time;
    this.uniforms.uTrailLen.value = 0.8 / Math.max(1, Math.sqrt(this.spin));
    this.pulse *= Math.exp(-dt * 3.0);
    this.uniforms.uPulse.value = this.pulse;

    funnelCenter(0, time, this._c);
    this._c.y = BOTTOM;
    const flick = 1 + 0.08 * Math.sin(time * 23) + 0.05 * Math.sin(time * 37);
    this.core.position.copy(this._c);
    this.halo.position.copy(this._c);
    this.core.scale.setScalar(0.32 * flick * (1 + this.pulse * 0.6));
    this.halo.scale.setScalar(1.1 * (1 + 0.1 * Math.sin(time * 3)) * (1 + this.pulse * 0.4));
  }
}
