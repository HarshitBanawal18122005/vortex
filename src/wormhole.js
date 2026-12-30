import * as THREE from 'three';
import { glsl as funnelGlsl, mouth } from './funnel.js';
import { glowTexture } from './glow.js';
import { hues, hueColor } from './colors.js';

/*
 * The tunnel behind the tornado's tip, ending in a fork of three portals:
 *   left   = Ideas            (cool cyan/blue)
 *   middle = Vocabulary Vault (green; below the other two on narrow screens)
 *   right  = Learning Vault   (warm amber/gold)
 *
 * Uniforms driven from main.js:
 *   uFade   0..1  overall visibility (for crossfades)
 *   uFork   0..1  the storm clears around the portals, portals fade in
 *   travel        distance flown (integrated from speed, so speed changes are smooth)
 */

export const PORTAL_Z = -8;
export const PORTALS = [
  { key: 'ideas', label: 'Ideas', side: -1, hueA: new THREE.Color(0.0, 0.85, 1.0), hueB: new THREE.Color(0.15, 0.3, 1.0) },
  { key: 'words', label: 'Vocabulary Vault', side: 0, hueA: new THREE.Color(0.05, 1.0, 0.22), hueB: new THREE.Color(0.0, 0.6, 0.35) },
  { key: 'vault', label: 'Learning Vault', side: 1, hueA: new THREE.Color(1.0, 0.75, 0.1), hueB: new THREE.Color(1.0, 0.3, 0.05) },
];

/*
 * The tunnel is the inside of the same storm: thousands of hair-thin tapered
 * ribbons, drawn like the tornado's streaks (tornado.js) and coloured by the same
 * living palette, hot in the far centre and running out to the mouth's colour at
 * the edges. Angles follow the logarithm of depth, so on screen every streak lies
 * on a spiral with the same curl near the light and straightens as it passes you.
 */
const SEG = 9;
const SPAN = 64;

const streakVert = /* glsl */ `
  uniform float uTime;
  uniform float uTravel;
  uniform float uSpeed;      // units / s
  uniform float uFade;
  uniform float uFork;
  uniform float uOpen;
  uniform float uRange;      // how far out along the palette the edges reach
  uniform float uTan;        // tan(half the vertical field of view)
  uniform float uLinePx;
  uniform float uCount;
  uniform vec2  uRes;
  attribute vec4 aData;      // x: angle, y: start, z: distance from the axis, w: how far away it is born
  attribute vec2 aRib;       // x: segment 0..SEG (0 = head), y: side
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;
  ${funnelGlsl}
  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  vec3 place(float depth, float r) {
    float ang = aData.x - 1.15 * log(max(depth, 0.0) + 0.6) + uTime * 0.32;
    r *= 1.0 + 0.07 * sin(ang * 3.0 + depth * 0.25 - uTime * 0.7);     // the walls breathe a little
    return vec3(cos(ang) * r, sin(ang) * r, -depth);
  }

  void main() {
    float h = hash(aData.x * 7.31 + aData.y * 3.7);
    float h2 = hash(aData.x * 17.3 + aData.z * 3.1);
    float k = aRib.x / ${SEG.toFixed(1)};
    float run = aData.w + 1.5;
    float life = fract(aData.y + uTravel * (0.75 + 0.5 * h) / run);
    float head = aData.w - life * run;                                 // depth of the head
    // length grows with depth, so far streaks stay visible, and with speed (motion blur)
    float len = (0.10 + 0.16 * h2) * (max(head, 0.0) + 1.2) + uSpeed * 0.022 * (0.5 + h);
    float d0 = head + k * len, d1 = d0 + len * ${(0.5 / SEG).toFixed(5)};
    vec4 c0 = projectionMatrix * modelViewMatrix * vec4(place(d0, aData.z), 1.0);
    vec4 c1 = projectionMatrix * modelViewMatrix * vec4(place(d1, aData.z), 1.0);
    vSide = aRib.y;
    if (c0.w < 0.05 || c1.w < 0.05) { gl_Position = c0; vColor = vec3(0.0); vAlpha = 0.0; return; }

    vec2 dir = c0.xy / c0.w * uRes - c1.xy / c1.w * uRes;
    dir = length(dir) > 1e-4 ? normalize(dir) : vec2(1.0, 0.0);
    float halfPx = uLinePx * (0.45 + 0.6 * h) * (0.35 + 0.65 * pow(1.0 - k, 0.7)) * (1.0 + 0.8 * smoothstep(3.0, 0.4, c0.w));
    float thin = min(1.0, halfPx / 0.62);                             // see tornado.js
    halfPx = max(halfPx, 0.62);
    c0.xy += vec2(-dir.y, dir.x) * aRib.y * halfPx / (uRes * 0.5) * c0.w;
    gl_Position = c0;

    float rho = aData.z / max(d0, 0.05) / uTan;                        // 0 at the light .. 1 at the top edge of the screen
    float t = uRange * pow(clamp(rho * 0.8, 0.0, 1.0), 0.55) + 0.05 * (h - 0.5);
    float hd = pow(1.0 - k, 6.0);
    float glint = step(0.955, hash(aData.x * 91.7 + aData.y * 13.0));
    vec3 col = mix(palette(clamp(t, 0.0, 1.0)), vec3(1.0), hd * (0.10 + 0.45 * glint));
    vColor = col * (1.5 + 2.4 * h2 * h2) * (1.0 + hd * (0.4 + 1.6 * glint));

    float a = 0.42 * uCount * pow(1.0 - k, 1.2);
    a *= smoothstep(0.0, 0.10, life) * smoothstep(0.15, 1.3, c0.w);
    a *= mix(0.3, 1.0, smoothstep(0.02, 0.4, rho)) * (1.0 + 1.5 * smoothstep(0.5, 1.6, rho));   // many streaks meet near the centre, few at the edges
    // opening: the light appears first, then the storm rushes outward
    float front = 2.4 / (0.05 + 1.25 * uOpen) - 1.0;
    a *= smoothstep(front, front + 6.0, d0);
    // the fork: the storm thins out and leaves a quiet clearing around the portals
    a *= 1.0 - uFork * (1.0 - 0.42 * smoothstep(0.55, 1.35, rho));
    vAlpha = a * thin * uFade;
  }
`;
const streakFrag = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;
  void main() { gl_FragColor = vec4(clamp(vColor * vAlpha * (1.0 - vSide * vSide), 0.0, 32.0), 1.0); }
`;

const portalVert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const portalFrag = /* glsl */ `
  uniform float uTime;
  uniform float uAlpha;
  uniform float uHover;
  uniform vec3 uColA;
  uniform vec3 uColB;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    // glowing ring
    float ring = exp(-pow((r - 0.78) * 16.0, 2.0)) * (1.0 + 0.6 * uHover);
    // swirling arms inside
    float swirl = 0.5 + 0.5 * sin(a * 4.0 + r * 11.0 - uTime * 5.0);
    float inner = pow(swirl, 4.0) * smoothstep(0.8, 0.1, r) * 0.35;
    float core = exp(-r * r * 22.0) * (0.45 + 0.35 * uHover);
    float halo = exp(-pow((r - 0.78) * 4.0, 2.0)) * 0.12;
    vec3 c = mix(uColB, uColA, smoothstep(0.0, 0.8, r)) * (ring + inner + halo) + vec3(1.0) * core;
    float mask = 1.0 - smoothstep(0.95, 1.0, r);
    gl_FragColor = vec4(c * mask * uAlpha, 1.0);
  }
`;

export class Wormhole {
  constructor({ count = 11000 } = {}) {
    this.group = new THREE.Group();
    this.count = count;
    this.travel = 0;
    this.speed = 0;        // current speed (units/s)
    this.targetSpeed = 0;

    this.uniforms = {
      uTime: { value: 0 }, uTravel: { value: 0 }, uSpeed: { value: 0 }, uFade: { value: 0 }, uFork: { value: 0 }, uOpen: { value: 1 },
      uRange: { value: 1 }, uTan: { value: 0.8 }, uLinePx: { value: 0.75 }, uCount: { value: Math.pow(11000 / count, 0.8) },
      uRes: { value: new THREE.Vector2(1, 1) }, uMouth: mouth, uHue: hues,
    };
    this.baseCount = this.uniforms.uCount.value;
    const vpp = (SEG + 1) * 2;
    const data = new Float32Array(count * vpp * 4), rib = new Float32Array(count * vpp * 2);
    const index = new Uint32Array(count * SEG * 6);
    for (let p = 0, v = 0, ii = 0; p < count; p++) {
      const ang = Math.random() * Math.PI * 2, start = Math.random();
      const wall = Math.random() < 0.75;       // most streaks form the wall, the rest fill the air
      const r = wall ? 2.1 + 0.9 * Math.random() : 0.45 + 1.6 * Math.sqrt(Math.random());
      const born = 1.7 * Math.pow(SPAN / 1.7, Math.pow(Math.random(), 1.2));     // most are born near, so the edges of the screen stay full
      const base = v;
      for (let s = 0; s <= SEG; s++) for (const side of [-1, 1]) { data.set([ang, start, r, born], v * 4); rib.set([s, side], v * 2); v++; }
      for (let s = 0; s < SEG; s++) { const a = base + s * 2; index.set([a, a + 1, a + 2, a + 1, a + 3, a + 2], ii); ii += 6; }
    }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * vpp * 3), 3));
    this.geo.setAttribute('aData', new THREE.BufferAttribute(data, 4));
    this.geo.setAttribute('aRib', new THREE.BufferAttribute(rib, 2));
    this.geo.setIndex(new THREE.BufferAttribute(index, 1));
    this.streaks = new THREE.Mesh(this.geo, new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: streakVert, fragmentShader: streakFrag, side: THREE.DoubleSide,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.streaks.frustumCulled = false;
    this.group.add(this.streaks);

    // the light at the far end: the tornado's tip, seen from inside
    const mk = (scale) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending }));
      s.position.z = -40;
      s.scale.setScalar(scale);
      this.group.add(s);
      return s;
    };
    this.halo = mk(30);
    this.core = mk(13);
    this._rgb = [0, 0, 0];

    // fork portals
    this.portals = PORTALS.map((def) => {
      const uniforms = {
        uTime: this.uniforms.uTime, uAlpha: { value: 0 }, uHover: { value: 0 },
        uColA: { value: def.hueA }, uColB: { value: def.hueB },
      };
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.ShaderMaterial({
        uniforms, vertexShader: portalVert, fragmentShader: portalFrag,
        transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      mesh.position.set(0, 0, PORTAL_Z);         // placed by layout()
      mesh.renderOrder = 2;
      this.group.add(mesh);
      return { ...def, mesh, uniforms, hover: 0, targetHover: 0, baseScale: 1, alpha: 1 };
    });
    this.meshes = this.portals.map((p) => p.mesh);
    this.raycaster = new THREE.Raycaster();
    this.hits = [];
  }

  set open(v) { this.uniforms.uOpen.value = v; }
  get open() { return this.uniforms.uOpen.value; }

  set fade(v) { this.uniforms.uFade.value = v; }
  get fade() { return this.uniforms.uFade.value; }
  set fork(v) { this.uniforms.uFork.value = v; }
  get fork() { return this.uniforms.uFork.value; }

  /** All in a row, or a triangle where the row doesn't fit (portrait phones). */
  layout(camera) {
    const dist = -PORTAL_Z;
    const halfH = Math.tan(THREE.MathUtils.degToRad(62) / 2) * dist;
    const halfW = halfH * camera.aspect;
    const row = halfW > 4.1;
    const sep = row ? 2.75 : Math.min(1.45, halfW * 0.5);
    const size = row ? 1 : Math.min(1, (sep * 2 - 0.25) / 2.4);
    for (const p of this.portals) {
      p.mesh.position.x = p.side * sep;
      p.mesh.position.y = row ? 0 : p.side ? 1.55 : -1.3;
      p.baseScale = size;
    }
  }

  setViewport(width, height, pixelRatio) {
    this.uniforms.uRes.value.set(width, height);
    this.uniforms.uLinePx.value = 0.75 * Math.max(1, pixelRatio);
  }

  /** Draw only a fraction of the streaks (adaptive quality), keeping the same overall brightness. */
  setActiveFraction(f) {
    this.geo.setDrawRange(0, Math.round(this.count * f) * SEG * 6);
    this.uniforms.uCount.value = this.baseCount * Math.pow(1 / f, 0.8);
  }

  set range(v) { this.uniforms.uRange.value = v; }
  get range() { return this.uniforms.uRange.value; }

  update(dt, time, camera) {
    this.speed += (this.targetSpeed - this.speed) * Math.min(1, dt * 3);
    this.travel += this.speed * dt;
    const u = this.uniforms;
    u.uTime.value = time;
    u.uTravel.value = this.travel;
    u.uSpeed.value = Math.abs(this.speed);
    u.uTan.value = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
    const light = this.fade * Math.max(0, 1 - this.fork * 2.2) * Math.min(1, this.open * 2);
    hueColor(hues.value[0], this._rgb);
    this.halo.material.color.setRGB(0.6 * this._rgb[0] + 0.12, 0.6 * this._rgb[1] + 0.12, 0.6 * this._rgb[2] + 0.12);
    this.core.material.color.setRGB(1.25, 1.2, 1.12);
    this.halo.material.opacity = light;
    this.core.material.opacity = light;
    for (let i = 0; i < this.portals.length; i++) {
      const p = this.portals[i];
      p.hover += (p.targetHover - p.hover) * Math.min(1, dt * 8);
      p.uniforms.uHover.value = p.hover;
      p.uniforms.uAlpha.value = this.fork * this.fade * p.alpha;
      p.mesh.quaternion.copy(camera.quaternion);   // always face the viewer
      const pulse = 1 + 0.03 * Math.sin(time * 3 + p.side);
      p.mesh.scale.setScalar((p.baseScale || 1) * pulse * (1 + 0.12 * p.hover));
    }
  }

  /** Returns the portal key under a screen point, or null. */
  pick(ndc, camera) {
    this.raycaster.setFromCamera(ndc, camera);
    this.hits.length = 0;
    this.raycaster.intersectObjects(this.meshes, false, this.hits);
    if (!this.hits.length) return null;
    const obj = this.hits[0].object;
    for (let i = 0; i < this.portals.length; i++) if (this.portals[i].mesh === obj) return this.portals[i].key;
    return null;
  }
}
