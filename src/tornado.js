import * as THREE from 'three';
import { glsl as funnelGlsl, BOTTOM, HEIGHT, TILT } from './funnel.js';

/*
 * GPU streak tornado.
 *
 * Every particle is a tapered ribbon of SEG curved segments. Positions are
 * computed entirely in the vertex shader from static attributes; the CPU only
 * updates a few uniforms per frame.
 *
 * Particles ride helices up a bent funnel (see funnel.js). Each ribbon vertex
 * evaluates the particle's path a little back in time, so streaks are long
 * curved helical arcs that always follow the motion.
 *
 * Kinds:
 *   0  strand   particles sharing one helix -> visible twisting fibre bundles
 *   1  loose    individual streaks filling the body
 *   2  ground   wide, flat red/pink swirl spreading from the tip
 *   3  dust     sparse sparkle dust drifting around the vortex
 */

export const SEG = 10;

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

  attribute vec4 aData;      // x: angle, y: start height / radius param, z: radius jitter, w: speed jitter
  attribute vec2 aRib;       // x: segment 0..SEG (0 = head), y: side -1 / +1
  attribute float aKind;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;

  ${funnelGlsl}

  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  vec3 path(float back, out float tOut, out float seam) {
    float a0 = aData.x;
    float rj = aData.z;
    float sj = aData.w;
    float P = uPhase - back;
    float time = uTime - back;
    float grow = 1.0 + 0.12 * uGrow;
    seam = 1.0;

    if (aKind > 2.5) {
      // dust: slow wide orbit, slowly rising
      float u = aData.y;
      float r = 1.0 + 11.0 * u;
      float ang = a0 + P * (0.04 + 0.3 / (r + 1.0));
      float h = fract(rj * 0.5 + 0.5 + P * 0.004 * sj);
      tOut = h;
      return vec3(cos(ang) * r, ${BOTTOM.toFixed(3)} - 1.5 + h * (${HEIGHT.toFixed(3)} + 3.0), sin(ang) * r * 0.8);
    }
    if (aKind > 1.5) {
      // ground swirl: flat, wide, slower further out
      float u = aData.y;
      float r = (0.18 + 4.6 * pow(u, 1.35)) * grow;
      float w = (0.35 + 2.2 / (r + 0.35)) * sj;
      float ang = a0 + P * w;
      vec3 c = funnelCenter(0.0, time);
      float y = ${BOTTOM.toFixed(3)} + rj * 0.04 + 0.35 * pow(1.0 - u, 4.0);
      tOut = 0.0;
      return c + vec3(cos(ang) * r, y, sin(ang) * r);
    }
    // body: rise along the funnel on a helix
    float t = fract(aData.y + RISE * P * (0.75 + 0.5 * hash(a0 * 13.1 + rj)));
    float ang = a0 + OMEGA * P * sj + TWIST * funnelF(t);
    float r = funnelRadius(t) * grow * (1.0 + 0.24 * rj);
    vec3 c = funnelCenter(t, time);
    float y = ${BOTTOM.toFixed(3)} + ${HEIGHT.toFixed(3)} * t;
    seam = smoothstep(0.0, 0.02, t) * (1.0 - smoothstep(0.86, 1.0, t));
    tOut = t;
    return c + vec3(cos(ang) * r, y, sin(ang) * r);
  }

  void main() {
    float k = aRib.x / ${SEG.toFixed(1)};             // 0 head .. 1 tail
    float h1 = hash(aData.x * 7.31 + aData.z);
    float len = uTrailLen * (0.55 + 0.9 * h1);
    if (aKind > 2.5) len = 0.12;
    else if (aKind > 1.5) len *= 1.5;
    float back = k * len;
    float eps = len / ${SEG.toFixed(1)} * 0.5;

    float t, seam, t2, seam2;
    vec3 p0 = path(back, t, seam);
    vec3 p1 = path(back + eps, t2, seam2);

    vec4 c0 = projectionMatrix * modelViewMatrix * vec4(p0, 1.0);
    vec4 c1 = projectionMatrix * modelViewMatrix * vec4(p1, 1.0);
    vec2 s0 = c0.xy / c0.w * uRes * 0.5;
    vec2 s1 = c1.xy / c1.w * uRes * 0.5;
    vec2 dir = s0 - s1;
    // hide the segment that would bridge the wrap from top back to the tip
    float jump = step(uRes.y * 0.25, length(dir));
    dir = length(dir) > 1e-4 ? normalize(dir) : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);

    float kindW = aKind > 2.5 ? 0.9 : (aKind > 1.5 ? 1.1 : 1.0);
    float worldW = uWidth * kindW * (0.6 + 0.8 * hash(aData.x * 3.7)) * pow(1.0 - k, 0.6);
    float halfPx = worldW * uScale / max(c0.w, 0.1) * 0.5;
    float thin = clamp(halfPx / 0.6, 0.0, 1.0);
    halfPx = max(halfPx, 0.6);
    c0.xy += nrm * aRib.y * halfPx / (uRes * 0.5) * c0.w;
    gl_Position = c0;
    vSide = aRib.y;

    // ---- colour
    vec3 col;
    float intensity;
    float head = pow(1.0 - k, 6.0);
    if (aKind > 2.5) {
      col = mix(palette(t), vec3(1.0), 0.3);
      intensity = 1.4 * (0.3 + 0.7 * pow(hash(aData.x * 5.3), 2.0));
    } else if (aKind > 1.5) {
      float u = aData.y;
      col = mix(vec3(1.0, 0.85, 0.6), vec3(1.0, 0.35, 0.05), smoothstep(0.0, 0.1, u));
      col = mix(col, vec3(1.0, 0.06, 0.1), smoothstep(0.1, 0.35, u));
      col = mix(col, vec3(1.0, 0.08, 0.45), smoothstep(0.45, 0.9, u));
      intensity = 2.2 * (1.0 - 0.65 * smoothstep(0.2, 1.0, u));
    } else {
      col = palette(t);
      float hot = 1.0 - smoothstep(0.0, 0.07, t);
      intensity = 1.7 + 2.5 * hot;
    }
    // occasional bright glints at streak heads
    float glint = step(0.96, hash(aData.x * 91.7 + aData.y * 13.0));
    intensity *= 1.0 + head * (0.35 + 1.4 * glint);
    col = mix(col, vec3(1.0), head * (0.1 + 0.4 * glint));
    vColor = col * intensity * (1.0 + 0.45 * uGrow) * (1.0 + uPulse);

    // the thin rope near the tip collects far more streaks per pixel than the wide top
    float density = aKind > 2.5 ? 5.0 : (aKind > 1.5 ? 1.0 : 0.2 + 0.8 * smoothstep(0.0, 1.8, funnelRadius(t)));
    float tail = pow(1.0 - k, 1.3);
    vAlpha = uDensity * density * tail * thin * seam * seam2 * (1.0 - jump);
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

    const nStrand = Math.round(count * 0.62);
    const nLoose = Math.round(count * 0.17);
    const nGround = Math.round(count * 0.11);
    // remainder = dust
    const strands = Array.from({ length: Math.max(40, Math.round(nStrand / 140)) }, () => ({
      a: Math.random() * Math.PI * 2,
      rj: clampG(gaussian()) * 0.9,
      sj: 0.92 + Math.random() * 0.16,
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
        const s = strands[p % strands.length];
        kd = 0;
        a0 = s.a + gaussian() * 0.035;
        rj = s.rj + gaussian() * 0.05;
        sj = s.sj;
        y = Math.random();
      } else if (p < nStrand + nLoose) {
        kd = 1;
        a0 = Math.random() * Math.PI * 2;
        rj = clampG(gaussian());
        sj = 0.9 + Math.random() * 0.2;
        y = Math.random();
      } else if (p < nStrand + nLoose + nGround) {
        kd = 2;
        a0 = Math.random() * Math.PI * 2;
        rj = clampG(gaussian());
        sj = 0.85 + Math.random() * 0.3;
        y = Math.random();
      } else {
        kd = 3;
        a0 = Math.random() * Math.PI * 2;
        rj = Math.random() * 2 - 1;
        sj = 0.5 + Math.random();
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
      uTrailLen: { value: 0.68 },
      uScale: { value: 800 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uWidth: { value: 0.016 },
      uGrow: { value: 0 },
      uPulse: { value: 0 },
      uDensity: { value: 0.085 * Math.min(1, Math.pow(7000 / count, 0.6)) },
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
    this.uniforms.uTrailLen.value = 0.68 / Math.max(1, Math.sqrt(this.spin));
    this.pulse *= Math.exp(-dt * 3.0);
    this.uniforms.uPulse.value = this.pulse;
  }
}
