/*
 * 3D force-directed layout (d3-force style) on flat typed arrays.
 *
 *   links     spring toward a rest length, strength 1/min(degree)
 *   charge    every node repels every other: Barnes-Hut octree, O(n log n)
 *   gravity   a weak pull to the centre keeps loose nodes from drifting off
 *
 * The simulation "cools" (alpha decays) and then stops costing anything;
 * it is reheated when the data changes. No allocations per tick: the octree
 * lives in preallocated arrays that only grow when the node count does.
 */

const THETA2 = 0.81;          // Barnes-Hut opening angle 0.9, squared
const CHARGE = -36;
const LINK_DIST = 26;
const GRAVITY = 0.035;
const VELOCITY_DECAY = 0.42;  // fraction of velocity lost per tick
const ALPHA_MIN = 0.002;
const ALPHA_DECAY = 1 - Math.pow(ALPHA_MIN, 1 / 320);
const MAX_DEPTH = 24;

export class Layout {
  constructor() {
    this.n = 0;
    this.m = 0;
    this.cap = 0;
    this.alpha = 0;
    this.ensure(64);
    this.edges = new Int32Array(0);
    this.ebias = new Float32Array(0);
    this.estr = new Float32Array(0);
    this.deg = new Int32Array(64);
  }

  ensure(n) {
    if (n <= this.cap) return;
    const cap = Math.max(64, 1 << Math.ceil(Math.log2(n)));
    const grow = (a, size, T = Float32Array) => { const b = new T(size); if (a) b.set(a.subarray(0, Math.min(a.length, size))); return b; };
    this.pos = grow(this.pos, cap * 3);
    this.vel = grow(this.vel, cap * 3);
    this.deg = grow(this.deg, cap, Int32Array);
    // octree: generous room (cells ~ 2-3x nodes in practice), plus a traversal stack
    const cells = cap * 6 + 64;
    this.cellCap = cells;
    this.cx = new Float32Array(cells); this.cy = new Float32Array(cells); this.cz = new Float32Array(cells);
    this.hs = new Float32Array(cells);
    this.sx = new Float32Array(cells); this.sy = new Float32Array(cells); this.sz = new Float32Array(cells);
    this.mass = new Float32Array(cells);
    this.point = new Int32Array(cells);
    this.child = new Int32Array(cells * 8);
    this.stack = new Int32Array(cells);
    this.cap = cap;
  }

  /** edges: Int32Array of node index pairs [a0, b0, a1, b1, …] */
  setGraph(n, edges) {
    this.ensure(n);
    this.n = n;
    this.m = edges.length / 2;
    this.edges = edges;
    const deg = this.deg;
    deg.fill(0, 0, n);
    for (let i = 0; i < edges.length; i++) deg[edges[i]]++;
    this.ebias = new Float32Array(this.m);
    this.estr = new Float32Array(this.m);
    for (let e = 0; e < this.m; e++) {
      const a = edges[e * 2], b = edges[e * 2 + 1];
      this.ebias[e] = deg[a] / (deg[a] + deg[b]);
      this.estr[e] = 1 / Math.min(deg[a], deg[b]);
    }
  }

  reheat(a = 0.6) { this.alpha = Math.max(this.alpha, a); }
  get active() { return this.alpha > ALPHA_MIN; }

  /** Runs ticks until `budgetMs` is spent (at least one). Returns ticks run. */
  run(budgetMs) {
    if (!this.active || this.n === 0) { this.alpha = 0; return 0; }
    const t0 = performance.now();
    let k = 0;
    do { this.tick(); k++; } while (this.active && performance.now() - t0 < budgetMs);
    return k;
  }

  tick() {
    const { n, pos, vel } = this;
    const alpha = (this.alpha += (0 - this.alpha) * ALPHA_DECAY);
    this.links(alpha);
    this.charge(alpha);
    const g = GRAVITY * alpha;
    const keep = 1 - VELOCITY_DECAY;
    for (let i = 0, j = 0; i < n; i++, j += 3) {
      vel[j] -= pos[j] * g; vel[j + 1] -= pos[j + 1] * g; vel[j + 2] -= pos[j + 2] * g;
      vel[j] *= keep; vel[j + 1] *= keep; vel[j + 2] *= keep;
      pos[j] += vel[j]; pos[j + 1] += vel[j + 1]; pos[j + 2] += vel[j + 2];
    }
  }

  links(alpha) {
    const { edges, ebias, estr, pos, vel, m } = this;
    for (let e = 0; e < m; e++) {
      const a = edges[e * 2] * 3, b = edges[e * 2 + 1] * 3;
      let dx = pos[b] + vel[b] - pos[a] - vel[a];
      let dy = pos[b + 1] + vel[b + 1] - pos[a + 1] - vel[a + 1];
      let dz = pos[b + 2] + vel[b + 2] - pos[a + 2] - vel[a + 2];
      let l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-3;
      l = ((l - LINK_DIST) / l) * alpha * estr[e];
      dx *= l; dy *= l; dz *= l;
      const bias = ebias[e];
      vel[b] -= dx * bias; vel[b + 1] -= dy * bias; vel[b + 2] -= dz * bias;
      vel[a] += dx * (1 - bias); vel[a + 1] += dy * (1 - bias); vel[a + 2] += dz * (1 - bias);
    }
  }

  // ---- Barnes-Hut octree
  build() {
    const { n, pos } = this;
    let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
    for (let j = 0; j < n * 3; j += 3) {
      const x = pos[j], y = pos[j + 1], z = pos[j + 2];
      if (x < x0) x0 = x; if (x > x1) x1 = x;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (z < z0) z0 = z; if (z > z1) z1 = z;
    }
    this.ncell = 0;
    this.newCell((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.max(x1 - x0, y1 - y0, z1 - z0) / 2 + 1e-3);
    for (let i = 0; i < n; i++) this.insert(i);
  }

  newCell(x, y, z, h) {
    const c = this.ncell++;
    this.cx[c] = x; this.cy[c] = y; this.cz[c] = z; this.hs[c] = h;
    this.sx[c] = 0; this.sy[c] = 0; this.sz[c] = 0; this.mass[c] = 0;
    this.point[c] = -1;
    this.child.fill(-1, c * 8, c * 8 + 8);
    return c;
  }

  childOf(c, x, y, z) {
    const oct = (x >= this.cx[c] ? 1 : 0) | (y >= this.cy[c] ? 2 : 0) | (z >= this.cz[c] ? 4 : 0);
    let k = this.child[c * 8 + oct];
    if (k < 0) {
      const h = this.hs[c] / 2;
      k = this.newCell(this.cx[c] + (oct & 1 ? h : -h), this.cy[c] + (oct & 2 ? h : -h), this.cz[c] + (oct & 4 ? h : -h), h);
      this.child[c * 8 + oct] = k;
    }
    return k;
  }

  insert(i) {
    const { pos } = this;
    const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
    let c = 0;
    for (let depth = 0; ; depth++) {
      this.mass[c] += 1; this.sx[c] += x; this.sy[c] += y; this.sz[c] += z;
      const p = this.point[c];
      if (p === -2) { c = this.childOf(c, x, y, z); continue; }      // internal cell
      if (p === -1) { this.point[c] = i; return; }                    // empty leaf
      // occupied leaf: split it, unless too deep / out of room (then it is a bucket)
      if (depth >= MAX_DEPTH || this.ncell + 16 > this.cellCap) return;
      this.point[c] = -2;
      const j = p * 3;
      const k = this.childOf(c, pos[j], pos[j + 1], pos[j + 2]);
      this.mass[k] = 1; this.sx[k] = pos[j]; this.sy[k] = pos[j + 1]; this.sz[k] = pos[j + 2];
      this.point[k] = p;
      c = this.childOf(c, x, y, z);
    }
  }

  charge(alpha) {
    const { n, pos, vel, stack, mass, point, child, hs, sx, sy, sz } = this;
    if (n < 2) return;
    this.build();
    const s = CHARGE * alpha;
    for (let i = 0; i < n; i++) {
      const j = i * 3;
      const x = pos[j], y = pos[j + 1], z = pos[j + 2];
      let fx = 0, fy = 0, fz = 0;
      let sp = 0;
      stack[sp++] = 0;
      while (sp > 0) {
        const c = stack[--sp];
        const mc = mass[c];
        if (mc === 0) continue;
        const p = point[c];
        if (p === i && mc === 1) continue;
        let dx = sx[c] / mc - x, dy = sy[c] / mc - y, dz = sz[c] / mc - z;
        let l2 = dx * dx + dy * dy + dz * dz;
        const w = hs[c] * 2;
        if (p === -2 && (w * w) / THETA2 >= l2) {                 // too close: open the cell
          const base = c * 8;
          for (let o = 0; o < 8; o++) { const k = child[base + o]; if (k >= 0) stack[sp++] = k; }
          continue;
        }
        if (p === i) continue;                                       // bucket that holds i (rare)
        if (l2 < 1e-6) {                                             // coincident: jiggle apart
          dx = (Math.random() - 0.5) * 1e-2; dy = (Math.random() - 0.5) * 1e-2; dz = (Math.random() - 0.5) * 1e-2;
          l2 = dx * dx + dy * dy + dz * dz;
        }
        if (l2 < 1) l2 = Math.sqrt(l2);                              // soften very close pairs
        const f = (s * mc) / l2;
        fx += dx * f; fy += dy * f; fz += dz * f;
      }
      vel[j] += fx; vel[j + 1] += fy; vel[j + 2] += fz;
    }
  }

  /** Radius that holds most of the graph (RMS distance from the centre, padded). */
  radius() {
    const { n, pos } = this;
    if (!n) return 1;
    let s = 0;
    for (let j = 0; j < n * 3; j += 3) s += pos[j] * pos[j] + pos[j + 1] * pos[j + 1] + pos[j + 2] * pos[j + 2];
    return Math.sqrt(s / n) * 1.45 + 1;
  }
}
