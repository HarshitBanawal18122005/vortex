import * as THREE from 'three';
import { glsl as funnelGlsl, BOTTOM, HEIGHT, TILT, mouth } from './funnel.js';
import { hues } from './colors.js';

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
 *   0  strand   members of ~24 loose bundles -> subtle fibre texture
 *   1  loose    individual hair-thin streaks filling the body
 *   2  skirt    short streaks circling the black ball at the base, thinning out sideways
 *   3  rim      blue/cyan streaks swirling around the mouth
 */

export const SEG = 12;
const STRANDS = 24;

const vertexShader = /* glsl */ `
  uniform float uPhase;
  uniform float uTime;
  uniform float uTrailLen;
  uniform vec2  uRes;
  uniform float uGrow;
  uniform float uPulse;
  uniform float uDensity;
  uniform float uSparkA;
  uniform float uRimA;
  uniform float uLinePx;
  uniform float uFade;       // whole-tornado fade (cross-fades)
  uniform float uCount;      // brightness compensation when fewer particles are drawn
  uniform vec3  uCamVel;     // camera velocity (world units / s) for motion blur
  uniform float uBlur;       // motion blur exposure (s)
  uniform float uGain;       // extra brightness while the camera is inside the funnel
  // interaction (CSS px, origin at screen centre, y up)
  uniform float uInteract;
  uniform float uPx;         // device px per CSS px
  uniform vec2  uPointer;
  uniform float uPush;       // repulsion strength (spring driven: overshoots a little)
  uniform vec4  uWake[4];    // recent pointer path: xy position, zw velocity (decaying)
  uniform vec4  uShock[2];   // xy centre, z age (s), w strength

  attribute vec4 aData;      // x: angle, y: start height / spark phase, z: radius jitter, w: speed jitter
  attribute vec2 aRib;       // x: segment 0..SEG (0 = head), y: side -1 / +1
  attribute float aKind;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;

  ${funnelGlsl}

  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  float gShockGlow;

  // Screen-space displacement of a streak sample by the pointer:
  // repulsion around the cursor, a swirling wake behind fast moves, shockwaves.
  vec2 disturb(vec2 sp, float seed) {
    vec2 off = vec2(0.0);
    const float R = 120.0;
    vec2 d = sp - uPointer;
    float r2 = dot(d, d);
    off += d * inversesqrt(r2 + 1.0) * (0.5 * R) * exp(-r2 / (R * R)) * uPush;

    for (int i = 0; i < 4; i++) {
      vec4 w = uWake[i];
      vec2 dw = sp - w.xy;
      float fw = exp(-dot(dw, dw) / (170.0 * 170.0));
      float v = length(w.zw);
      off += w.zw * 0.05 * fw;                                   // dragged along
      float side = sign(w.z * dw.y - w.w * dw.x);                // counter-rotating pair
      off += vec2(-dw.y, dw.x) * side * min(v * 0.00018, 0.6) * fw;
    }

    for (int i = 0; i < 2; i++) {
      vec4 sh = uShock[i];
      if (sh.w <= 0.0) continue;
      vec2 ds = sp - sh.xy;
      float dist = length(ds) + 1e-3;
      const float SPEED = 1100.0;
      float ring = exp(-pow((dist - sh.z * SPEED) / 46.0, 2.0));
      float after = sh.z - dist / SPEED;                          // time since the ring passed
      float scatter = after > 0.0 ? (1.0 - exp(-after * 22.0)) * exp(-after * 3.2) : 0.0;
      float reach = exp(-dist / 700.0);
      float a = (hash(seed) - 0.5) * 1.4;
      vec2 dir = ds / dist;
      dir = vec2(dir.x * cos(a) - dir.y * sin(a), dir.x * sin(a) + dir.y * cos(a));
      off += dir * sh.w * reach * (ring * 26.0 + scatter * 90.0 * (0.4 + 0.6 * hash(seed * 1.7)));
      gShockGlow += ring * sh.w * reach * exp(-sh.z * 1.2);
    }
    float m = length(off);
    return m > 170.0 ? off * (170.0 / m) : off;
  }

  vec3 path(float back, out float tOut, out float vis) {
    float a0 = aData.x;
    float rj = aData.z;
    float sj = aData.w;
    float time = uTime - back;
    float grow = 1.0 + 0.1 * uGrow;
    vis = 1.0;

    if (aKind > 1.5 && aKind < 2.5) {
      // skirt: short streaks caught in the spin around the ball, thinning out sideways
      float P = uPhase - back;
      float out1 = 1.16 + 1.9 * rj * rj;
      float ang = a0 + P * 2.1 * sj / (out1 * out1 * 0.6 + 0.4);
      float r = BALL_R * out1 * (1.0 + 0.05 * sin(time * 0.9 + a0 * 4.0));
      vec3 c = ballCenter(time);
      tOut = clamp((out1 - 1.16) / 1.9, 0.0, 1.0);
      float lift = (hash(a0 * 5.3) - 0.5) * (0.10 + 0.9 * tOut * tOut) - 0.12;
      vis = 0.25 + 0.75 * pow(0.5 + 0.5 * sin(uTime * (1.5 + 4.0 * hash(a0 * 9.1)) + a0 * 40.0), 3.0);
      return c + vec3(cos(ang) * r, lift + RING_TILT * sin(ang) * r, sin(ang) * r);
    }

    float P = uPhase - back;

    if (aKind > 2.5) {
      // rim: fast swirl around the mouth opening
      float t = 0.99 + 0.02 * rj;
      float ang = a0 + 0.75 * P * sj;
      float r = funnelRadius(t) * grow * (1.0 + 0.1 * rj + 0.03 * sin(ang * 3.0 + time));
      vec3 c = funnelCenter(t, time);
      float y = ${BOTTOM.toFixed(3)} + ${HEIGHT.toFixed(3)} * t + 0.4 * sin(ang * 2.0 + a0 * 7.0 + time * 0.7) + 0.3 * rj;
      tOut = 1.0;
      return c + vec3(cos(ang) * r, y, sin(ang) * r * funnelZ(t));
    }

    // body: stream down the horn on a steep helix. u runs uniformly; t = u^0.55
    // spends longer near the wide mouth (so it stays dense) and rushes down the tip.
    float u = fract(aData.y - RISE * 0.7 * P * (0.8 + 0.4 * hash(a0 * 13.1 + rj)));
    float t = u > 0.07 ? T_BALL + (1.0 - T_BALL) * pow((u - 0.07) / 0.93, 0.62) : T_BALL * u / 0.07;
    if (t < T_BALL) {
      // the base: most streaks spin out onto the ring, the rest hug the ball's underside
      float q = 1.0 - t / T_BALL;
      float ang = a0 + OMEGA * P * sj + TWIST * funnelF(t) + 0.9 * q;
      tOut = t;
      if (hash(a0 * 2.3 + rj * 5.1) < 0.78) {
        float R = BASE_R * (1.0 + 0.06 * rj + 1.55 * pow(q, 1.35));
        vis = 1.25 * pow(1.0 - q, 0.9);
        float z = sin(ang) * R;
        return ballCenter(time) + vec3(cos(ang) * R, RING_TILT * z * smoothstep(0.0, 0.35, q) + 0.10 * rj * q, z);
      }
      float ph = mix(2.9, 1.5708, 1.0 - q);
      float R = BASE_R * (1.0 + 0.05 * rj * rj);
      vis = 0.42 * smoothstep(1.0, 0.5, q);
      return ballCenter(time) + vec3(cos(ang) * R * sin(ph), R * cos(ph), sin(ang) * R * sin(ph));
    }
    float ang = a0 + OMEGA * P * sj + TWIST * funnelF(t);
    float r = funnelRadius(t) * grow * (1.0 + 0.12 * rj);
    vec3 c = funnelCenter(t, time);
    float y = ${BOTTOM.toFixed(3)} + ${HEIGHT.toFixed(3)} * t;
    vis = smoothstep(0.0, 0.02, u) * (1.0 - smoothstep(0.93, 1.0, u));
    tOut = t;
    return c + vec3(cos(ang) * r, y, sin(ang) * r * funnelZ(t));
  }

  void main() {
    float k = aRib.x / ${SEG.toFixed(1)};             // 0 head .. 1 tail
    float h1 = hash(aData.x * 7.31 + aData.z);
    float len = uTrailLen * (0.6 + 0.8 * h1);
    if (aKind > 1.5 && aKind < 2.5) len = 0.16 + 0.34 * h1;
    if (aKind > 2.5) len = uTrailLen * (0.5 + 0.9 * h1);
    float back = k * len;
    float eps = len / ${SEG.toFixed(1)} * 0.5;

    float t, vis, t2, vis2;
    vec3 p0 = path(back, t, vis);
    vec3 p1 = path(back + eps, t2, vis2);
    // camera motion blur: a trail sample from 'back' ago is drawn where it was
    // relative to the moving camera, so fast flight stretches streaks into speed lines
    float kb = back / max(len, 1e-4);
    p0 += uCamVel * (uBlur * kb);
    p1 += uCamVel * (uBlur * (kb + eps / max(len, 1e-4)));

    vec4 c0 = projectionMatrix * modelViewMatrix * vec4(p0, 1.0);
    vec4 c1 = projectionMatrix * modelViewMatrix * vec4(p1, 1.0);
    vSide = aRib.y;
    vec3 vp = (modelViewMatrix * vec4(p0, 1.0)).xyz, vb = (modelViewMatrix * vec4(ballCenter(uTime), 1.0)).xyz;
    float seen = pastBall(vp, vb);
    if (aKind < 1.5) seen *= overBall(vp, vb);
    // at / behind the camera (during the dive): emit the true clip position with
    // no screen-space offset so the GPU clips the ribbon correctly, and fade out
    if (c0.w < 0.05 || c1.w < 0.05) {
      gl_Position = c0;
      vColor = vec3(0.0);
      vAlpha = 0.0;
      return;
    }
    float nearFade = smoothstep(0.15, 1.2, c0.w);
    vec2 s0 = c0.xy / c0.w * uRes * 0.5;
    vec2 s1 = c1.xy / c1.w * uRes * 0.5;

    // pointer / touch field, evaluated in CSS pixels on screen
    gShockGlow = 0.0;
    if (uInteract > 0.001) {
      float seed = aData.x * 13.7 + aData.z * 5.3 + aData.y;
      vec2 o0 = disturb(s0 / uPx, seed);
      float g0 = gShockGlow;
      vec2 o1 = disturb(s1 / uPx, seed);
      gShockGlow = g0 * uInteract;
      s0 += o0 * uPx * uInteract;
      s1 += o1 * uPx * uInteract;
      c0.xy = s0 / (uRes * 0.5) * c0.w;
    }

    vec2 dir = s0 - s1;
    // hide a segment that would bridge the wrap from the tip back to the mouth
    float jump = aKind < 1.5 ? step(0.4, abs(t - t2)) : 0.0;
    dir = length(dir) > 1e-4 ? normalize(dir) : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);

    float halfPx, thin;
    {
      // hair-thin fibres: 1-2 px wide, tapering to the tail
      halfPx = uLinePx * (0.45 + 0.55 * hash(aData.x * 3.7)) * (0.35 + 0.65 * pow(1.0 - k, 0.7));
      if (aKind > 2.5) halfPx *= 1.4;
      // under about a pixel a line breaks into dots: draw it a pixel wide and dimmer instead
      thin = min(1.0, halfPx / 0.62);
      halfPx = max(halfPx, 0.62);
    }
    c0.xy += nrm * aRib.y * halfPx / (uRes * 0.5) * c0.w;
    gl_Position = c0;

    vec3 col;
    float intensity;
    float head = pow(1.0 - k, 6.0);
    if (aKind > 1.5 && aKind < 2.5) {
      float s = t;
      col = mix(hueColor(mix(uHue[0], uHue[1], hash(aData.x * 5.1))), vec3(1.0), 0.35 * step(0.7, hash(aData.z * 3.3)));
      intensity = 2.6 * (1.0 - 0.8 * s);
    } else if (aKind > 2.5) {
      col = hueColor(mix(uHue[3], uHue[4], 0.35 + 0.75 * hash(aData.x * 5.1)));
      col = mix(col, vec3(1.0), 0.18 * step(0.8, hash(aData.z * 3.3)));
      intensity = 3.2;
    } else {
      col = palette(t);
      // the outer right edge of the flaring mouth runs ahead to the rim's colour
      vec3 pr = p0 - funnelCenter(t, uTime);
      float right = smoothstep(0.2, 1.0, pr.x / max(funnelRadius(t), 0.01));
      col = mix(col, hueColor(uHue[4] + 14.0), right * smoothstep(0.62, 0.92, t));
      intensity = 1.9 + 0.7 * (1.0 - smoothstep(T_BALL * 0.6, T_BALL * 2.2, t));
      if (aKind > 0.5) intensity *= 0.8;
      // a few bright fibres among many dim ones gives the hair-like texture
      intensity *= 0.45 + 1.1 * pow(hash(aData.x * 17.3 + aData.z * 3.1), 2.0);
    }
    float glint = step(0.965, hash(aData.x * 91.7 + aData.y * 13.0));
    intensity *= 1.0 + head * (0.4 + 1.6 * glint);
    col = mix(col, vec3(1.0), head * (0.08 + 0.4 * glint));
    vColor = col * intensity * (1.0 + 0.45 * uGrow) * (1.0 + uPulse) * (1.0 + 3.5 * min(gShockGlow, 1.2));

    // thin rope near the tip collects far more streaks per pixel than the wide mouth
    float a;
    if (aKind > 2.5) a = uRimA;
    else if (aKind > 1.5) a = uSparkA;
    else a = uDensity * (0.25 + 0.75 * smoothstep(0.0, 0.3 * uMouth, funnelRadius(t)));
    float tail = pow(1.0 - k, 1.2);
    vAlpha = a * uCount * tail * thin * vis * vis2 * seen * (1.0 - jump) * nearFade * uFade * uGain;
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

    const nSpark = Math.min(1600, Math.round(count * 0.067));
    const nRim = Math.round(count * 0.1);
    const nStrand = Math.round(count * 0.35);
    const nLoose = count - nSpark - nRim - nStrand;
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

    // Kinds are shuffled through the buffer, so drawing only the first N
    // particles (adaptive quality) keeps the same mix of fibres, rim and sparks.
    const kinds = new Uint8Array(count);
    kinds.fill(1);
    let o = 0;
    for (let i = 0; i < nStrand; i++) kinds[o++] = 0;
    o += nLoose;
    for (let i = 0; i < nRim; i++) kinds[o++] = 3;
    for (let i = 0; i < nSpark; i++) kinds[o++] = 2;
    for (let i = count - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = kinds[i]; kinds[i] = kinds[j]; kinds[j] = tmp;
    }

    let v = 0, ii = 0, strandNo = 0;
    for (let p = 0; p < count; p++) {
      let kd = kinds[p], a0, y, rj, sj;
      if (kd === 0) {
        const s = strands[strandNo++ % STRANDS];
        a0 = s.a + gaussian() * 0.12;
        rj = s.rj + gaussian() * 0.08;
        sj = s.sj;
        y = Math.random();
      } else if (kd === 1) {
        a0 = Math.random() * Math.PI * 2;
        rj = clampG(gaussian());
        sj = 0.9 + Math.random() * 0.2;
        y = Math.random();
      } else if (kd === 3) {
        a0 = Math.random() * Math.PI * 2;
        rj = clampG(gaussian());
        sj = 0.8 + Math.random() * 0.4;
        y = Math.random();
      } else {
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
      uRes: { value: new THREE.Vector2(1, 1) },
      uGrow: { value: 0 },
      uPulse: { value: 0 },
      uDensity: { value: 0.06 * Math.pow(24000 / count, 0.8) },
      uSparkA: { value: 0.3 * Math.pow(1600 / nSpark, 0.6) },
      uRimA: { value: 0.022 * Math.pow(2400 / nRim, 0.8) },
      uLinePx: { value: 0.75 },
      uFade: { value: 1 },
      uCount: { value: 1 },
      uCamVel: { value: new THREE.Vector3() },
      uBlur: { value: 0 },
      uGain: { value: 1 },
      uInteract: { value: 0 },
      uPx: { value: 1 },
      uPointer: { value: new THREE.Vector2(1e5, 1e5) },
      uPush: { value: 0 },
      uWake: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(1e5, 1e5, 0, 0)) },
      uShock: { value: [0, 1].map(() => new THREE.Vector4(0, 0, 0, 0)) },
      uMouth: mouth,
      uHue: hues,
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

    this.geo = geo;
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.frustumCulled = false;

    this.hover = 0;        // pointer near the ball: the skirt and the base brighten

    this.group = new THREE.Group();
    this.group.rotation.x = TILT;
    this.group.add(this.mesh);
  }

  setViewport(width, height, pixelRatio = 1) {
    this.uniforms.uLinePx.value = 0.75 * Math.max(1, pixelRatio);
    this.uniforms.uPx.value = pixelRatio;
    this.uniforms.uRes.value.set(width, height);
  }

  /** Draw only a fraction of the particles (adaptive quality), keeping the same overall brightness. */
  setActiveFraction(f) {
    f = Math.min(1, Math.max(0.1, f));
    this.activeFraction = f;
    const n = Math.round(this.count * f);
    this.geo.setDrawRange(0, n * SEG * 6);
    this.uniforms.uCount.value = Math.pow(1 / f, 0.8);
  }

  get activeCount() { return Math.round(this.count * (this.activeFraction ?? 1)); }

  set fade(v) { this.uniforms.uFade.value = v; }
  get fade() { return this.uniforms.uFade.value; }

  setGrow(v) { this.uniforms.uGrow.value = v; }
  get grow() { return this.uniforms.uGrow.value; }

  flash(amount = 0.6) { this.pulse = Math.min(1.2, this.pulse + amount); }

  update(dt, time) {
    this.spin += (this.targetSpin - this.spin) * Math.min(1, dt * 2.5);
    this.phase += dt * this.spin;
    this.uniforms.uPhase.value = this.phase;
    this.uniforms.uTime.value = time;
    this.uniforms.uTrailLen.value = 1.3 / Math.max(1, Math.sqrt(this.spin));
    this.pulse *= Math.exp(-dt * 3.0);
    this.uniforms.uPulse.value = this.pulse;
  }
}
