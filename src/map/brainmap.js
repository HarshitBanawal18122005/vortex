import * as THREE from 'three';
import { Layout } from './layout.js';
import { glowTexture, spriteGlsl } from '../glow.js';

/*
 * Brain map: every entry is a glowing node, every connection a glowing
 * thread with light pulses travelling along it.
 *
 * GPU side
 *   - node positions live in one float texture (xyz + kind/seed in w); it is
 *     uploaded only while the layout is still moving
 *   - nodes: ONE InstancedMesh of camera-facing quads (glow drawn in the
 *     fragment shader); size from the node's degree; gentle float in the shader
 *   - threads: ONE geometry for all links; each link is a slightly bowed curve
 *     of SEGS segments, drawn as a soft screen-space ribbon (a few px wide, so
 *     it reads on high-DPI phones too). Vertices fetch both end positions from
 *     the texture, so moving nodes never rewrites the thread buffers
 *   - pulses: ONE Points draw, a round glow travelling along every thread
 * The map is drawn after the bloom pass with its own soft glow (bloom's
 * truncated kernel turns small bright dots into squares).
 *   - hover / focus: a uniform plus one per-node "is neighbour" attribute
 * CPU side: the force layout (Barnes-Hut, cools down and stops) runs in a
 * Web Worker (main thread only as a fallback), plus picking.
 */

const SEGS = 6;
const TEXW = 64;
const IDEA = new THREE.Color('#4fd8ff');
const LEARN = new THREE.Color('#ffb347');

const common = /* glsl */ `
  uniform sampler2D uPos;
  uniform float uTime;
  uniform float uFocus;
  uniform float uDim;
  uniform float uReveal;
  uniform float uFade;
  uniform vec3 uIdea;
  uniform vec3 uLearn;
  uniform vec2 uView;         // viewport, CSS px
  uniform vec2 uGain;         // brightness for big graphs (x: nodes, y: threads): additive glow piles up
  uniform float uPxRatio;
  // the curve every thread follows (and every pulse rides on)
  vec3 threadPoint(vec3 pa, vec3 pb, float t, float seed) {
    vec3 d = pb - pa;
    float len = length(d);
    vec3 dir = d / max(len, 1e-4);
    vec3 side = normalize(cross(dir, abs(dir.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 side2 = cross(dir, side);
    float ang = seed * 6.2831;
    return mix(pa, pb, t) + (side * cos(ang) + side2 * sin(ang)) * sin(3.14159 * t) * len * 0.12;
  }
  // pulse position along a thread at time t (same in the ribbon and the sprite)
  float pulseSpeed(float seed, float hi) { return (0.16 + 0.2 * fract(seed * 7.31)) * (1.0 + 1.2 * hi); }
  float pulseT(float seed, float hi) {
    float ph = fract(uTime * pulseSpeed(seed, hi) + seed * 9.7);
    return seed > 0.5 ? ph : 1.0 - ph;
  }
  float growAt() { return clamp((uReveal - 0.35) / 0.55, 0.0, 1.0); }
  vec4 nodeData(float i) {
    return texelFetch(uPos, ivec2(int(mod(i, ${TEXW}.0)), int(floor(i / ${TEXW}.0))), 0);
  }
  // gentle floating, in world units (the same formula runs in JS for picking)
  vec3 drift(float seed, float t) {
    return 0.07 * vec3(sin(t * 0.41 + seed * 6.283), sin(t * 0.33 + seed * 12.17), sin(t * 0.37 + seed * 4.71));
  }
  vec3 worldPos(float i, out float kind, out float seed) {
    vec4 d = nodeData(i);
    kind = floor(d.w);
    seed = fract(d.w);
    return (modelMatrix * vec4(d.xyz, 1.0)).xyz + drift(seed, uTime);
  }
`;

const nodeVert = /* glsl */ `
  ${common}
  uniform float uPx;          // pixels per world unit at distance 1
  attribute vec4 aNode;       // index, size, reveal order (0 centre .. 1 edge), degree
  attribute float aHi;        // 1 = neighbour of the focused node
  varying vec2 vUv;
  varying vec3 vCol;
  varying float vA;
  varying float vHot;
  void main() {
    float kind, seed;
    vec3 wp = worldPos(aNode.x, kind, seed);
    float isFocus = abs(aNode.x - uFocus) < 0.5 ? 1.0 : 0.0;
    float rv = smoothstep(aNode.z * 0.75, aNode.z * 0.75 + 0.25, uReveal);
    vec4 mv = viewMatrix * vec4(wp, 1.0);
    float size = aNode.y * (1.0 + 0.45 * isFocus) * (0.35 + 0.65 * rv);
    size = max(size, 7.0 * -mv.z / uPx) * 2.2;               // core never under ~7 px; quad holds the glow
    mv.xy += position.xy * size;
    gl_Position = projectionMatrix * mv;
    vUv = position.xy * 2.0;
    vCol = kind > 0.5 ? uLearn : uIdea;
    float lit = max(aHi, isFocus);
    vA = rv * uFade * mix(1.0, mix(0.16, 1.0, lit), uDim) * mix(uGain.x, 1.0, lit * uDim);
    vHot = isFocus * uDim + 0.25 * min(aNode.w, 6.0) / 6.0;
  }
`;

const nodeFrag = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vCol;
  varying float vA;
  varying float vHot;
  void main() {
    float d = length(vUv);
    if (d > 1.0) discard;
    float r = d * 2.2;                                       // 1.0 = the node's own radius
    float core = smoothstep(0.42, 0.16, r);
    float body = smoothstep(1.0, 0.55, r) * 0.55;
    float ring = smoothstep(0.08, 0.0, abs(r - 0.72)) * 0.3;
    float halo = exp(-r * r * 1.1) * 0.42 * (1.0 + vHot) * (1.0 - d);
    vec3 c = vCol * (body + ring + halo) + mix(vCol, vec3(1.0), 0.6) * core * (0.9 + 0.7 * vHot);
    gl_FragColor = vec4(min(c * vA, vec3(1.6)), 1.0);
  }
`;

const lineVert = /* glsl */ `
  ${common}
  attribute vec2 aEnds;       // node indices
  attribute vec2 aSeg;        // t at the other end of this segment, side (-1 / +1)
  // position.x: t along the thread (0..1), position.y: per-link seed
  varying float vT;
  varying float vSeed;
  varying float vSide;
  varying vec3 vCol;
  varying float vA;
  varying float vHi;
  void main() {
    float ka, sa, kb, sb;
    vec3 pa = worldPos(aEnds.x, ka, sa);
    vec3 pb = worldPos(aEnds.y, kb, sb);
    float t = position.x;
    float seed = position.y;
    float hi = (abs(aEnds.x - uFocus) < 0.5 || abs(aEnds.y - uFocus) < 0.5) ? 1.0 : 0.0;
    mat4 vp = projectionMatrix * viewMatrix;
    vec4 c0 = vp * vec4(threadPoint(pa, pb, t, seed), 1.0);
    vec4 c1 = vp * vec4(threadPoint(pa, pb, aSeg.x, seed), 1.0);
    // expand into a ribbon in screen space (perpendicular to the segment)
    vec2 s0 = c0.xy / max(c0.w, 1e-3) * uView;
    vec2 s1 = c1.xy / max(c1.w, 1e-3) * uView;
    vec2 dir = (s1 - s0) * sign(aSeg.x - t);
    dir = length(dir) > 1e-4 ? normalize(dir) : vec2(1.0, 0.0);
    float width = 1.6 + 1.4 * hi * uDim;              // half-width, CSS px
    c0.xy += vec2(-dir.y, dir.x) * aSeg.y * width / uView * c0.w;
    gl_Position = c0;
    if (c0.w < 0.05 || c1.w < 0.05) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);   // behind the camera
    vT = t;
    vSeed = seed;
    vSide = aSeg.y;
    vCol = mix(ka > 0.5 ? uLearn : uIdea, kb > 0.5 ? uLearn : uIdea, t);
    vHi = hi * uDim;
    vA = uFade * mix(1.0, mix(0.045, 1.0, hi), uDim) * mix(uGain.y, 1.0, hi * uDim);
  }
`;

const lineFrag = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  varying float vT;
  varying float vSeed;
  varying float vSide;
  varying vec3 vCol;
  varying float vA;
  varying float vHi;
  float pulseSpeed(float seed, float hi) { return (0.16 + 0.2 * fract(seed * 7.31)) * (1.0 + 1.2 * hi); }
  void main() {
    // threads grow from one end to the other during the fly-in
    if (vT > clamp((uReveal - 0.35) / 0.55, 0.0, 1.0)) discard;
    // a light pulse travels along every thread (direction alternates by seed)
    float ph = fract(uTime * pulseSpeed(vSeed, vHi) + vSeed * 9.7);
    float t = vSeed > 0.5 ? vT : 1.0 - vT;
    float x = (t - ph) * 9.0;
    float pulse = exp(-x * x);
    float edge = 1.0 - vSide * vSide;                // soft glow across the ribbon
    float base = 0.2 + 0.4 * vHi;
    vec3 c = vCol * (base + pulse * (0.7 + 0.9 * vHi));
    gl_FragColor = vec4(c * vA * edge, 1.0);
  }
`;

const pulseVert = /* glsl */ `
  ${common}
  attribute vec2 aEnds;
  // position.x: per-link seed
  varying vec3 vCol;
  varying float vA;
  void main() {
    float ka, sa, kb, sb;
    vec3 pa = worldPos(aEnds.x, ka, sa);
    vec3 pb = worldPos(aEnds.y, kb, sb);
    float seed = position.x;
    float hi = (abs(aEnds.x - uFocus) < 0.5 || abs(aEnds.y - uFocus) < 0.5) ? 1.0 : 0.0;
    float t = pulseT(seed, hi * uDim);
    vec4 mv = viewMatrix * vec4(threadPoint(pa, pb, t, seed), 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (9.0 + 7.0 * hi * uDim) * uPxRatio;
    vCol = mix(mix(ka > 0.5 ? uLearn : uIdea, kb > 0.5 ? uLearn : uIdea, t), vec3(1.0), 0.35);
    float ends = smoothstep(0.0, 0.12, t) * smoothstep(1.0, 0.88, t);   // fade out at the nodes
    vA = uFade * ends * step(t, growAt()) * mix(1.0, mix(0.05, 1.0, hi), uDim) * mix(uGain.y, 1.0, hi * uDim) * (mv.z < -0.05 ? 1.0 : 0.0);
  }
`;

const pulseFrag = /* glsl */ `
  ${spriteGlsl}
  varying vec3 vCol;
  varying float vA;
  void main() {
    gl_FragColor = vec4(safeColor(vCol * spriteMask() * vA * 0.9), 1.0);
  }
`;

function hash01(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 100000) / 100000;
}

export class BrainMap {
  constructor() {
    this.group = new THREE.Group();
    this.graph = new THREE.Group();          // layout space, scaled to a fixed size
    this.group.add(this.graph);
    this.layout = new Layout();
    this.keys = [];
    this.index = new Map();                  // key -> node index
    this.nodes = [];
    this.adj = [];                           // index -> neighbour indices
    this.n = 0;
    this.focus = -1;
    this.dimTarget = 0;
    this.scale = 1;
    this.targetRadius = 4;
    this.spin = 0;
    this.time = 0;
    this.gen = 0;
    this.simActive = false;
    this.posDirty = false;
    this.worker = null;
    try {
      this.worker = new Worker(new URL('./layout.worker.js', import.meta.url), { type: 'module' });
      this.worker.onmessage = (e) => this.onWorker(e.data);
      this.worker.onerror = (e) => { console.warn('Layout worker failed, using the main thread', e.message); this.worker = null; this.simActive = true; this.layout.reheat(0.5); };
    } catch {
      this.worker = null;
    }

    this.uniforms = {
      uPos: { value: null },
      uTime: { value: 0 },
      uFocus: { value: -1 },
      uDim: { value: 0 },
      uReveal: { value: 0 },
      uFade: { value: 0 },
      uPx: { value: 800 },
      uView: { value: new THREE.Vector2(800, 600) },
      uPxRatio: { value: 1 },
      uGain: { value: new THREE.Vector2(1, 1) },
      uSprite: { value: glowTexture() },
      uIdea: { value: new THREE.Vector3(IDEA.r, IDEA.g, IDEA.b) },
      uLearn: { value: new THREE.Vector3(LEARN.r, LEARN.g, LEARN.b) },
    };
    this.texCap = 0;
    this.nodeMat = new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: nodeVert, fragmentShader: nodeFrag,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    this.lineMat = new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: lineVert, fragmentShader: lineFrag,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    this.pulseMat = new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: pulseVert, fragmentShader: pulseFrag,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    this.pulses = null;
    this.nodeMesh = null;
    this.lines = null;
    this.ensureCapacity(256);
    // scratch (no allocations per frame)
    this.v = new THREE.Vector3();
    this.w = new THREE.Vector3();
  }

  // ---------------------------------------------------------------- buffers
  ensureCapacity(n) {
    if (n <= this.texCap) return;
    const cap = Math.max(256, 1 << Math.ceil(Math.log2(n)));
    const rows = Math.ceil(cap / TEXW);
    const data = new Float32Array(TEXW * rows * 4);
    if (this.texData) data.set(this.texData.subarray(0, Math.min(this.texData.length, data.length)));
    this.texData = data;
    this.tex?.dispose();
    this.tex = new THREE.DataTexture(data, TEXW, rows, THREE.RGBAFormat, THREE.FloatType);
    this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter;
    this.tex.generateMipmaps = false;
    this.tex.needsUpdate = true;
    this.uniforms.uPos.value = this.tex;

    // instanced quads
    if (this.nodeMesh) { this.graph.remove(this.nodeMesh); this.nodeMesh.geometry.dispose(); this.nodeMesh.dispose(); }
    const geo = new THREE.PlaneGeometry(1, 1);
    this.aNode = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
    this.aHi = new THREE.InstancedBufferAttribute(new Float32Array(cap), 1);
    this.aNode.setUsage(THREE.DynamicDrawUsage);
    this.aHi.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aNode', this.aNode);
    geo.setAttribute('aHi', this.aHi);
    this.nodeMesh = new THREE.InstancedMesh(geo, this.nodeMat, cap);
    this.nodeMesh.count = 0;
    this.nodeMesh.frustumCulled = false;
    this.nodeMesh.renderOrder = 2;
    this.graph.add(this.nodeMesh);
    this.texCap = cap;
  }

  buildLines(edges, keys) {
    const m = edges.length / 2;
    const verts = m * SEGS * 4;
    if (this.lines) { this.graph.remove(this.lines); this.lines.geometry.dispose(); }
    if (this.pulses) { this.graph.remove(this.pulses); this.pulses.geometry.dispose(); }
    // ribbons: 4 vertices (2 per end) and 2 triangles per segment
    const pos = new Float32Array(Math.max(1, verts) * 3);
    const ends = new Float32Array(Math.max(1, verts) * 2);
    const seg = new Float32Array(Math.max(1, verts) * 2);
    const index = new Uint32Array(Math.max(1, m * SEGS * 6));
    const ppos = new Float32Array(Math.max(1, m) * 3);
    const pends = new Float32Array(Math.max(1, m) * 2);
    let v = 0, ix = 0;
    for (let e = 0; e < m; e++) {
      const a = edges[e * 2], b = edges[e * 2 + 1];
      const seed = hash01(`${keys[a]}|${keys[b]}`);
      ppos[e * 3] = seed;
      pends[e * 2] = a; pends[e * 2 + 1] = b;
      for (let s = 0; s < SEGS; s++) {
        const t0 = s / SEGS, t1 = (s + 1) / SEGS;
        const base = v;
        for (let k = 0; k < 4; k++) {
          const end = k >> 1;                 // 0: t0 end, 1: t1 end
          pos[v * 3] = end ? t1 : t0;
          pos[v * 3 + 1] = seed;
          ends[v * 2] = a; ends[v * 2 + 1] = b;
          seg[v * 2] = end ? t0 : t1;
          seg[v * 2 + 1] = k & 1 ? 1 : -1;
          v++;
        }
        index[ix++] = base; index[ix++] = base + 2; index[ix++] = base + 1;
        index[ix++] = base + 1; index[ix++] = base + 2; index[ix++] = base + 3;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aEnds', new THREE.BufferAttribute(ends, 2));
    geo.setAttribute('aSeg', new THREE.BufferAttribute(seg, 2));
    geo.setIndex(new THREE.BufferAttribute(index, 1));
    geo.setDrawRange(0, m * SEGS * 6);
    this.lines = new THREE.Mesh(geo, this.lineMat);
    this.lines.frustumCulled = false;
    this.lines.renderOrder = 1;
    this.graph.add(this.lines);

    const pgeo = new THREE.BufferGeometry();
    pgeo.setAttribute('position', new THREE.BufferAttribute(ppos, 3));
    pgeo.setAttribute('aEnds', new THREE.BufferAttribute(pends, 2));
    pgeo.setDrawRange(0, m);
    this.pulses = new THREE.Points(pgeo, this.pulseMat);
    this.pulses.frustumCulled = false;
    this.pulses.renderOrder = 3;
    this.graph.add(this.pulses);
  }

  // ---------------------------------------------------------------- data
  /**
   * nodes: [{ key, kind: 'idea'|'learning', title }], links: [{ a, b }] by key.
   * Positions of nodes that already existed are kept, new ones start near a
   * neighbour (or on a seeded spot), so the map stays recognisable.
   */
  setData(nodes, links) {
    const L = this.layout;
    const oldIndex = this.index;
    const oldPos = L.pos.slice(0, this.n * 3);
    const n = nodes.length;
    const index = new Map();
    nodes.forEach((d, i) => index.set(d.key, i));
    const pairs = [];
    const adj = nodes.map(() => []);
    for (const l of links) {
      const a = index.get(l.a), b = index.get(l.b);
      if (a === undefined || b === undefined || a === b) continue;
      pairs.push(a, b);
      adj[a].push(b);
      adj[b].push(a);
    }
    const edges = new Int32Array(pairs);
    L.setGraph(n, edges);
    this.ensureCapacity(n);

    // positions: keep / seed
    const pos = L.pos, vel = L.vel;
    const spread = 12 * Math.cbrt(Math.max(1, n));
    const placed = new Uint8Array(n);
    let added = 0;
    for (let i = 0; i < n; i++) {
      const o = oldIndex.get(nodes[i].key);
      if (o !== undefined) {
        pos[i * 3] = oldPos[o * 3]; pos[i * 3 + 1] = oldPos[o * 3 + 1]; pos[i * 3 + 2] = oldPos[o * 3 + 2];
        placed[i] = 1;
      }
      vel[i * 3] = vel[i * 3 + 1] = vel[i * 3 + 2] = 0;
    }
    for (let i = 0; i < n; i++) {
      if (placed[i]) continue;
      added++;
      const nb = adj[i].find((j) => placed[j]);
      const h1 = hash01(nodes[i].key), h2 = hash01(nodes[i].key + '#'), h3 = hash01('#' + nodes[i].key);
      if (nb !== undefined) {
        pos[i * 3] = pos[nb * 3] + (h1 - 0.5) * 20;
        pos[i * 3 + 1] = pos[nb * 3 + 1] + (h2 - 0.5) * 20;
        pos[i * 3 + 2] = pos[nb * 3 + 2] + (h3 - 0.5) * 20;
      } else {
        // seeded point in a ball: the same entries always start in the same place
        const r = spread * Math.cbrt(h1 * 0.9 + 0.1);
        const th = h2 * Math.PI * 2, ph = Math.acos(2 * h3 - 1);
        pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
        pos[i * 3 + 1] = r * Math.cos(ph);
        pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      }
      placed[i] = 1;
    }

    this.n = n;
    this.keys = nodes.map((d) => d.key);
    this.nodes = nodes;
    this.index = index;
    this.adj = adj;
    this.edgeCount = edges.length / 2;

    // per-node attributes: index, size (by degree), reveal order, degree
    const an = this.aNode.array;
    this.targetRadius = Math.min(7, Math.max(2.6, 1.55 * Math.cbrt(n)));
    // dense graphs: smaller nodes and dimmer glow, so the core does not burn white
    const sizeK = Math.min(1, Math.max(0.5, this.targetRadius / Math.cbrt(Math.max(1, n)) / 1.1));
    this.uniforms.uGain.value.set(Math.min(1, Math.max(0.35, Math.sqrt(150 / Math.max(1, n)))), Math.min(1, Math.max(0.25, Math.sqrt(160 / Math.max(1, edges.length / 2)))));
    for (let i = 0; i < n; i++) {
      const deg = adj[i].length;
      an[i * 4] = i;
      an[i * 4 + 1] = sizeK * 0.16 * Math.min(3.4, 1 + 0.55 * Math.sqrt(deg));
      an[i * 4 + 2] = 0;          // set from positions in order()
      an[i * 4 + 3] = deg;
      const kind = nodes[i].kind === 'learning' ? 1 : 0;
      this.texData[i * 4 + 3] = kind + Math.min(0.999, hash01(nodes[i].key + 's'));
    }
    this.aNode.needsUpdate = true;
    this.nodeMesh.count = n;
    this.buildLines(edges, nodes.map((d) => d.key));
    this.order();
    this.writePositions();
    if (this.focus >= n) this.focus = -1;
    this.setFocus(this.focus);
    const heat = added > 0 || !oldIndex.size ? 1 : 0.35;
    this.gen++;
    this.simActive = n > 0;
    if (this.worker) {
      this.layout.alpha = 0;
      this.worker.postMessage({ type: 'graph', gen: this.gen, n, edges: edges.slice(), pos: L.pos.slice(0, n * 3), alpha: heat });
    } else {
      L.reheat(heat);
    }
    if (!oldIndex.size) this.scale = this.targetRadius / L.radius();
  }

  onWorker(d) {
    if (d.type !== 'pos') return;
    if (d.gen === this.gen && d.buf.length >= this.n * 3) {
      this.layout.pos.set(d.buf.subarray(0, this.n * 3));
      this.posDirty = true;
      this.simActive = d.active;
    }
    // hand the buffer straight back (no allocation on either side)
    this.worker?.postMessage({ type: 'return', gen: d.gen, buf: d.buf }, [d.buf.buffer]);
  }

  /** reveal order: distance from the centre, 0..1 (nodes ignite centre-out) */
  order() {
    const { n } = this;
    const pos = this.layout.pos;
    let max = 1e-6;
    for (let i = 0; i < n; i++) max = Math.max(max, Math.hypot(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]));
    const an = this.aNode.array;
    for (let i = 0; i < n; i++) an[i * 4 + 2] = Math.hypot(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]) / max;
    this.aNode.needsUpdate = true;
  }

  writePositions() {
    const { n } = this;
    const p = this.layout.pos, d = this.texData;
    for (let i = 0; i < n; i++) { d[i * 4] = p[i * 3]; d[i * 4 + 1] = p[i * 3 + 1]; d[i * 4 + 2] = p[i * 3 + 2]; }
    this.tex.needsUpdate = true;
  }

  // ---------------------------------------------------------------- focus
  setFocus(i) {
    this.focus = i;
    this.uniforms.uFocus.value = i;
    const hi = this.aHi.array;
    hi.fill(0, 0, this.n);
    if (i >= 0) {
      hi[i] = 1;
      for (const j of this.adj[i]) hi[j] = 1;
    }
    this.aHi.needsUpdate = true;
    this.dimTarget = i >= 0 ? 1 : 0;
  }

  // ---------------------------------------------------------------- frame
  set reveal(v) { this.uniforms.uReveal.value = v; }
  get reveal() { return this.uniforms.uReveal.value; }
  set fade(v) { this.uniforms.uFade.value = v; }
  get fade() { return this.uniforms.uFade.value; }

  update(dt, time, pxPerUnit, budgetMs, width, height, pxRatio) {
    this.time = time;
    const u = this.uniforms;
    u.uTime.value = time;
    u.uPx.value = pxPerUnit;
    u.uView.value.set(width / 2, height / 2);
    u.uPxRatio.value = pxRatio;
    u.uDim.value += (this.dimTarget - u.uDim.value) * Math.min(1, dt * 6);
    if (!this.worker && this.layout.active) {
      this.layout.run(budgetMs);
      this.posDirty = true;
      this.simActive = this.layout.active;
    }
    if (this.posDirty) {
      this.posDirty = false;
      this.writePositions();
    }
    // keep the graph a constant size on screen as the layout breathes
    const want = this.targetRadius / this.layout.radius();
    this.scale += (want - this.scale) * Math.min(1, dt * 2.5);
    this.graph.scale.setScalar(this.scale);
    this.graph.rotation.y += this.spin * dt;
    this.group.updateMatrixWorld();
  }

  /** World position of node i (matches the shader's drift). */
  nodeWorld(i, out) {
    const p = this.layout.pos;
    out.set(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]).applyMatrix4(this.graph.matrixWorld);
    const seed = this.texData[i * 4 + 3] % 1;
    const t = this.time;
    out.x += 0.07 * Math.sin(t * 0.41 + seed * 6.283);
    out.y += 0.07 * Math.sin(t * 0.33 + seed * 12.17);
    out.z += 0.07 * Math.sin(t * 0.37 + seed * 4.71);
    return out;
  }

  nodeSize(i) { return this.aNode.array[i * 4 + 1]; }

  /**
   * Nearest node under a screen point (CSS px). Returns index or -1.
   * Projects every node (cheap, a few thousand at most), no allocations.
   */
  pick(sx, sy, camera, width, height, slop = 10) {
    let best = -1, bestD = Infinity;
    const v = this.v;
    const fy = 1 / Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
    for (let i = 0; i < this.n; i++) {
      this.nodeWorld(i, v);
      v.applyMatrix4(camera.matrixWorldInverse);
      const z = -v.z;
      if (z <= 0.05) continue;
      const px = (v.x / z) * fy * (height / 2) + width / 2;
      const py = -(v.y / z) * fy * (height / 2) + height / 2;
      const r = Math.max(7, (this.nodeSize(i) * fy * (height / 2)) / z) * 0.5 + slop;
      const d = Math.hypot(px - sx, py - sy);
      if (d < r && d - r * 0.25 < bestD) { bestD = d - r * 0.25; best = i; }
    }
    return best;
  }

  /** Screen position of node i in CSS px (z < 0 when behind the camera). */
  screenOf(i, camera, width, height, out) {
    this.nodeWorld(i, out).project(camera);
    out.x = ((out.x + 1) / 2) * width;
    out.y = ((1 - out.y) / 2) * height;
    return out;
  }
}
