import * as THREE from 'three';
import { glsl as funnelGlsl, BOTTOM, HEIGHT, TILT } from './funnel.js';

/*
 * GPU streak tornado.
 *
 * Every particle is a tapered ribbon of SEG curved segments. All positions are
 * computed in the vertex shader from static per-particle attributes: the CPU
 * only updates a few uniforms per frame.
 *
 * Each ribbon vertex evaluates the particle's orbit a little back in time
 * (the trail), plus a nearby point to get the screen-space direction, then
 * pushes itself sideways by half the ribbon width -> curved, tapered streaks
 * that always follow the spin.
 *
 * Kinds:  0 = funnel body   1 = mouth rim (wide, bright oval)   2 = base disk (red/orange swirl)
 */

export const SEG = 7;

const vertexShader = /* glsl */ `
  uniform float uPhase;      // integrated spin time (CPU), so spin changes stay smooth
  uniform float uTime;
  uniform float uTrailLen;
  uniform float uScale;      // pixels per world unit at distance 1
  uniform vec2  uRes;        // drawing buffer size in pixels
  uniform float uWidth;
  uniform float uGrow;       // 0..1, grows with stored ideas
  uniform float uPulse;      // brief flash when an idea lands
  uniform float uDensity;    // brightness normalisation across particle counts

  attribute vec4 aData;      // x: start angle, y: height t (or disk radius u), z: radius jitter, w: speed jitter
  attribute vec2 aRib;       // x: segment index 0..SEG (0 = head), y: side -1 / +1
  attribute float aKind;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;

  ${funnelGlsl}

  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  // world position of this particle, 'back' phase-seconds in the past
  vec3 orbit(float back, out float tOut) {
    float a0 = aData.x;
    float rj = aData.z;
    float sj = aData.w;
    float time = uTime - back;
    float grow = 1.0 + 0.14 * uGrow;
    vec3 p;
    if (aKind > 1.5) {
      // base disk: flat swirl around the tip, omega ~ 1/r as well
      float u = aData.y;
      float r = (0.16 + 2.3 * pow(u, 1.3)) * grow;
      float w = SWIRL * 1.15 / (r + R0) * sj;
      float ang = a0 + (uPhase - back) * w;
      vec3 c = funnelCenter(0.0, time);
      float y = ${BOTTOM.toFixed(3)} + rj * 0.06 + 0.12 * (1.0 - u) * (1.0 - u);
      p = c + vec3(cos(ang) * r, y, sin(ang) * r);
      tOut = 0.0;
    } else {
      float t = aData.y + 0.01 * sin(time * 0.8 + a0 * 3.0);
      float r = funnelRadius(t) * grow;
      r *= (aKind > 0.5) ? (1.03 + 0.04 * rj) : (1.0 + 0.3 * rj);
      float w = funnelOmega(aData.y) * sj;
      float ang = a0 + (uPhase - back) * w;
      vec3 c = funnelCenter(t, time);
      float y = ${BOTTOM.toFixed(3)} + ${HEIGHT.toFixed(3)} * t * grow;
      y += sin(ang * 2.0 + a0 * 3.0) * 0.05 * (0.3 + t);   // turbulence
      p = c + vec3(cos(ang) * r, y, sin(ang) * r);
      tOut = t;
    }
    return p;
  }

  void main() {
    float seg = aRib.x;
    float k = seg / ${SEG.toFixed(1)};                 // 0 head .. 1 tail
    float len = uTrailLen * (0.6 + 0.8 * hash(aData.x * 7.31));
    if (aKind > 1.5) len *= 1.2;
    float back = k * len;
    float eps = len / ${SEG.toFixed(1)} * 0.5;

    float t;
    vec3 p0 = orbit(back, t);
    float tt;
    vec3 p1 = orbit(back + eps, tt);

    vec4 c0 = projectionMatrix * modelViewMatrix * vec4(p0, 1.0);
    vec4 c1 = projectionMatrix * modelViewMatrix * vec4(p1, 1.0);
    vec2 s0 = c0.xy / c0.w * uRes * 0.5;
    vec2 s1 = c1.xy / c1.w * uRes * 0.5;
    vec2 dir = s0 - s1;
    dir = length(dir) > 1e-4 ? normalize(dir) : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);

    // taper: full width at the head, thin at the tail
    float kindW = aKind > 1.5 ? 1.2 : (aKind > 0.5 ? 1.7 : 1.0);
    float worldW = uWidth * kindW * (0.6 + 0.8 * hash(aData.x * 3.7)) * pow(1.0 - k, 0.7);
    float halfPx = worldW * uScale / max(c0.w, 0.1) * 0.5;
    // keep sub-pixel streaks at ~1px wide but dimmer, so they don't shimmer
    float thin = clamp(halfPx / 0.6, 0.0, 1.0);
    halfPx = max(halfPx, 0.6);
    c0.xy += nrm * aRib.y * halfPx / (uRes * 0.5) * c0.w;
    gl_Position = c0;
    vSide = aRib.y;

    // colour
    vec3 col;
    float intensity;
    if (aKind > 1.5) {
      float u = aData.y;
      col = mix(vec3(1.0, 0.55, 0.1), vec3(1.0, 0.06, 0.0), smoothstep(0.0, 0.55, u));
      col = mix(vec3(1.0, 0.9, 0.7), col, smoothstep(0.0, 0.12, u));
      intensity = 2.0 * (0.35 + 0.65 * smoothstep(0.0, 0.25, u)) * (1.0 - 0.6 * smoothstep(0.4, 1.0, u));
    } else {
      col = palette(t);
      float hot = 1.0 - smoothstep(0.0, 0.1, t);
      intensity = 1.9 + 2.0 * hot;
      if (aKind > 0.5) { col = mix(col, vec3(0.3, 0.8, 1.0), 0.4); intensity = 1.7; }
    }
    float head = pow(1.0 - k, 6.0);
    col = mix(col, vec3(1.0), 0.35 * head);
    intensity *= 1.0 + 0.8 * head;
    vColor = col * intensity * (1.0 + 0.5 * uGrow) * (1.0 + uPulse);

    // the thin rope at the tip collects far more streaks per pixel than the wide mouth
    float density = aKind > 0.5 ? 1.0 : 0.22 + 0.78 * smoothstep(0.0, 1.6, funnelRadius(t));
    float tail = pow(1.0 - k, 1.4);
    vAlpha = uDensity * density * tail * thin * (0.6 + 0.4 * (1.0 - abs(aData.z)));
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;
  void main() {
    float edge = 1.0 - vSide * vSide;     // soft falloff across the ribbon width
    gl_FragColor = vec4(vColor * vAlpha * edge, 1.0);
  }
`;

function gaussian() {
  const u = 1 - Math.random();
  const v = Math.random();
  const g = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  return Math.max(-2.2, Math.min(2.2, g)) / 2.2;
}

export class Tornado {
  constructor({ count = 14000 } = {}) {
    this.count = count;
    this.phase = 0;
    this.spin = 1;
    this.targetSpin = 1;
    this.pulse = 0;

    const rim = Math.round(count * 0.08);
    const disk = Math.round(count * 0.12);
    const body = count - rim - disk;

    const vpp = (SEG + 1) * 2;                 // vertices per particle
    const total = count * vpp;
    const data = new Float32Array(total * 4);
    const rib = new Float32Array(total * 2);
    const kind = new Float32Array(total);
    const index = new Uint32Array(count * SEG * 6);

    let v = 0, ii = 0;
    for (let p = 0; p < count; p++) {
      const kd = p < body ? 0 : p < body + rim ? 1 : 2;
      const a0 = Math.random() * Math.PI * 2;
      let y;
      if (kd === 0) y = Math.pow(Math.random(), 0.85);              // a bit denser toward the mouth
      else if (kd === 1) y = 0.955 + Math.random() * 0.06;           // the mouth rim
      else y = Math.random();                                         // disk radius parameter
      const rj = gaussian();
      const sj = 0.85 + Math.random() * 0.3;
      const base = v;
      for (let s = 0; s <= SEG; s++) {
        for (const side of [-1, 1]) {
          data.set([a0, y, rj, sj], v * 4);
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
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);

    this.uniforms = {
      uPhase: { value: 0 },
      uTime: { value: 0 },
      uTrailLen: { value: 0.8 },
      uScale: { value: 800 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uWidth: { value: 0.022 },
      uGrow: { value: 0 },
      uPulse: { value: 0 },
      // tuned at 6000 streaks; more streaks => each one a little dimmer
      uDensity: { value: 0.1 * Math.min(1, Math.pow(6000 / count, 0.6)) },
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

    // the whole vortex (streaks + idea comets + fly-ins) lives in this group
    this.group = new THREE.Group();
    this.group.rotation.x = TILT;
    this.group.add(this.mesh);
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
    // keep streak arc length about constant when the vortex spins up
    this.uniforms.uTrailLen.value = 0.8 / Math.max(1, Math.sqrt(this.spin));
    this.pulse *= Math.exp(-dt * 3.0);
    this.uniforms.uPulse.value = this.pulse;
  }
}
