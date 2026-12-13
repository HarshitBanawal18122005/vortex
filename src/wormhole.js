import * as THREE from 'three';

/*
 * Twisting rainbow tunnel with speed lines, ending in a fork of two portals:
 *   left  = Ideas          (cool cyan/blue)
 *   right = Learning Vault (warm amber/gold)
 *
 * Uniforms driven from main.js:
 *   uFade   0..1  overall visibility (for crossfades)
 *   uFork   0..1  tunnel walls dissolve past the fork, portals fade in
 *   travel        distance flown (integrated from speed, so speed changes are smooth)
 */

export const PORTAL_Z = -8;
export const PORTALS = [
  { key: 'ideas', label: 'Ideas', x: -1.45, hueA: new THREE.Color(0.0, 0.85, 1.0), hueB: new THREE.Color(0.15, 0.3, 1.0) },
  { key: 'vault', label: 'Learning Vault', x: 1.45, hueA: new THREE.Color(1.0, 0.75, 0.1), hueB: new THREE.Color(1.0, 0.3, 0.05) },
];

const tubeVert = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const tubeFrag = /* glsl */ `
  uniform float uTime;
  uniform float uTravel;
  uniform float uFade;
  uniform float uFork;
  uniform float uSpeed;
  uniform float uOpen;
  varying vec3 vPos;
  const float TAU = 6.28318530718;

  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  vec3 rainbow(float h) {
    return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  }

  void main() {
    float depth = -vPos.z;
    float ang = atan(vPos.y, vPos.x);
    float flow = depth + uTravel;

    // twist: fine spiral filaments wind around the tunnel and rotate over time
    float tw = ang + depth * 0.13 + uTime * 1.4;
    vec3 col = rainbow(fract(tw / TAU + flow * 0.012));
    float fil = pow(0.5 + 0.5 * sin(tw * 14.0 + flow * 1.1), 28.0);
    float fil2 = pow(0.5 + 0.5 * sin(tw * 9.0 - flow * 0.6 + 1.7), 40.0);
    float glow = pow(0.5 + 0.5 * sin(tw * 3.0 + flow * 0.4), 6.0);

    // speed lines: thin streaks in random lanes around the wall, tinted by lane
    float lanes = 160.0;
    float lane = floor((ang / TAU + 0.5) * lanes);
    float r = hash(lane * 1.37);
    float lx = abs(fract((ang / TAU + 0.5) * lanes) - 0.5) * 2.0;
    float streak = fract(flow * (0.04 + 0.05 * r) + r * 17.0);
    float line = step(0.45, r) * smoothstep(0.75, 1.0, streak) * (1.0 - smoothstep(0.0, 0.5, lx));
    vec3 lineCol = mix(vec3(1.0), rainbow(fract(r * 3.0 + uTime * 0.05)), 0.55);

    float intensity = 0.02 + 0.9 * fil + 0.6 * fil2 + 0.08 * glow;
    vec3 c = col * intensity + lineCol * line * (0.7 + 0.8 * uSpeed);

    // fade near the camera and into the distance
    float vis = smoothstep(0.0, 4.0, depth) * (1.0 - smoothstep(40.0, 80.0, depth));
    // at the fork the walls dissolve beyond the portals
    vis *= 1.0 - uFork * (0.7 + 0.3 * smoothstep(3.0, 7.0, depth));
    // opening: the far end (screen centre) appears first, then the walls rush outward.
    // 2.4/front is the reveal's radius on screen: grow it linearly with uOpen.
    float front = 2.4 / (0.05 + 1.25 * uOpen) - 1.0;
    vis *= smoothstep(front, front + 6.0, depth);
    gl_FragColor = vec4(c * vis * uFade, 1.0);
  }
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

const linesVert = /* glsl */ `
  uniform float uTravel;
  uniform float uSpeed;
  uniform float uOpen;
  attribute vec3 aSeed;     // x: angle, y: radius, z: offset
  attribute float aEnd;     // 0 head, 1 tail
  varying float vA;
  varying vec3 vCol;
  vec3 rainbow(float h) {
    return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  }
  void main() {
    float span = 70.0;
    float z = -span + mod(aSeed.z * span + uTravel * (0.6 + 0.4 * fract(aSeed.z * 7.0)), span + 4.0);
    float len = 0.6 + uSpeed * 5.0;
    z -= aEnd * len;
    vec3 pos = vec3(cos(aSeed.x) * aSeed.y, sin(aSeed.x) * aSeed.y, z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    float front = 2.4 / (0.05 + 1.25 * uOpen) - 1.0;
    vA = (1.0 - aEnd) * smoothstep(-span, -span + 20.0, z) * (1.0 - smoothstep(-1.0, 2.0, z)) * smoothstep(front, front + 6.0, -z);
    vCol = mix(vec3(1.0), rainbow(fract(aSeed.x / 6.2831 + aSeed.z)), 0.5);
  }
`;
const linesFrag = /* glsl */ `
  uniform float uFade;
  varying float vA;
  varying vec3 vCol;
  void main() { gl_FragColor = vec4(vCol * vA * uFade * 1.6, 1.0); }
`;

export class Wormhole {
  constructor({ lines = 500 } = {}) {
    this.group = new THREE.Group();
    this.travel = 0;
    this.speed = 0;        // current speed (units/s)
    this.targetSpeed = 0;

    this.tubeUniforms = {
      uTime: { value: 0 }, uTravel: { value: 0 }, uFade: { value: 0 }, uFork: { value: 0 }, uSpeed: { value: 0 }, uOpen: { value: 1 },
    };
    const tubeGeo = new THREE.CylinderGeometry(2.4, 2.4, 90, 64, 1, true);
    tubeGeo.rotateX(Math.PI / 2);
    tubeGeo.translate(0, 0, -43);
    this.tube = new THREE.Mesh(tubeGeo, new THREE.ShaderMaterial({
      uniforms: this.tubeUniforms, vertexShader: tubeVert, fragmentShader: tubeFrag,
      side: THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.tube.frustumCulled = false;
    this.group.add(this.tube);

    // speed lines streaming past the camera
    const seeds = new Float32Array(lines * 2 * 3);
    const ends = new Float32Array(lines * 2);
    for (let i = 0; i < lines; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.5 + Math.random() * 1.8;
      const o = Math.random();
      for (let e = 0; e < 2; e++) {
        seeds.set([a, r, o], (i * 2 + e) * 3);
        ends[i * 2 + e] = e;
      }
    }
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lines * 2 * 3), 3));
    lg.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
    lg.setAttribute('aEnd', new THREE.BufferAttribute(ends, 1));
    this.lineUniforms = { uTravel: { value: 0 }, uSpeed: { value: 0 }, uFade: this.tubeUniforms.uFade, uOpen: this.tubeUniforms.uOpen };
    this.lines = new THREE.LineSegments(lg, new THREE.ShaderMaterial({
      uniforms: this.lineUniforms, vertexShader: linesVert, fragmentShader: linesFrag,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.lines.frustumCulled = false;
    this.group.add(this.lines);

    // fork portals
    this.portals = PORTALS.map((def) => {
      const uniforms = {
        uTime: this.tubeUniforms.uTime, uAlpha: { value: 0 }, uHover: { value: 0 },
        uColA: { value: def.hueA }, uColB: { value: def.hueB },
      };
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.ShaderMaterial({
        uniforms, vertexShader: portalVert, fragmentShader: portalFrag,
        transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      mesh.position.set(def.x, 0, PORTAL_Z);
      mesh.renderOrder = 2;
      this.group.add(mesh);
      return { ...def, mesh, uniforms, hover: 0, targetHover: 0, baseScale: 1, alpha: 1 };
    });
    this.meshes = this.portals.map((p) => p.mesh);
    this.raycaster = new THREE.Raycaster();
    this.hits = [];
  }

  set open(v) { this.tubeUniforms.uOpen.value = v; }
  get open() { return this.tubeUniforms.uOpen.value; }

  set fade(v) { this.tubeUniforms.uFade.value = v; }
  get fade() { return this.tubeUniforms.uFade.value; }
  set fork(v) { this.tubeUniforms.uFork.value = v; }
  get fork() { return this.tubeUniforms.uFork.value; }

  /** Fit both portals into the visible width (portrait phones are narrow). */
  layout(camera) {
    const dist = -PORTAL_Z;
    const halfH = Math.tan(THREE.MathUtils.degToRad(62) / 2) * dist;
    const halfW = halfH * camera.aspect;
    const sep = Math.min(1.45, halfW * 0.5);
    const size = Math.min(1, (sep * 2 - 0.25) / 2.4);
    for (const p of this.portals) {
      p.mesh.position.x = Math.sign(p.x) * sep;
      p.baseScale = size;
    }
    return sep;
  }

  update(dt, time, camera) {
    this.speed += (this.targetSpeed - this.speed) * Math.min(1, dt * 3);
    this.travel += this.speed * dt;
    const s = Math.min(1, Math.abs(this.speed) / 40);
    this.tubeUniforms.uTime.value = time;
    this.tubeUniforms.uTravel.value = this.travel;
    this.tubeUniforms.uSpeed.value = s;
    this.lineUniforms.uTravel.value = this.travel;
    this.lineUniforms.uSpeed.value = s;
    for (let i = 0; i < this.portals.length; i++) {
      const p = this.portals[i];
      p.hover += (p.targetHover - p.hover) * Math.min(1, dt * 8);
      p.uniforms.uHover.value = p.hover;
      p.uniforms.uAlpha.value = this.fork * this.fade * p.alpha;
      p.mesh.quaternion.copy(camera.quaternion);   // always face the viewer
      const pulse = 1 + 0.03 * Math.sin(time * 3 + p.x);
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
