import { Layout } from './layout.js';

/*
 * Runs the force layout off the main thread. Positions go back to the page
 * in two ping-pong buffers that are transferred, not copied: the page copies
 * them into its texture and hands the buffer straight back, so neither side
 * allocates per frame. When the simulation cools down it stops completely.
 */
const L = new Layout();
let gen = 0;
let pool = [];
let timer = 0;
let pendingFinal = false;

self.onmessage = (e) => {
  const d = e.data;
  if (d.type === 'graph') {
    gen = d.gen;
    L.setGraph(d.n, d.edges);
    L.pos.set(d.pos);
    L.vel.fill(0, 0, d.n * 3);
    L.alpha = 0;
    L.reheat(d.alpha);
    pool = [new Float32Array(Math.max(3, d.n * 3)), new Float32Array(Math.max(3, d.n * 3))];
    pendingFinal = false;
    schedule();
  } else if (d.type === 'return') {
    if (d.gen === gen && d.buf.length >= L.n * 3) pool.push(d.buf);
    if (pendingFinal) post();
    schedule();
  } else if (d.type === 'reheat') {
    L.reheat(d.alpha);
    schedule();
  }
};

function schedule() {
  if (!timer && L.active) timer = setTimeout(slice, 0);
}

function slice() {
  timer = 0;
  if (!L.active) return;
  const t0 = performance.now();
  do L.tick(); while (L.active && performance.now() - t0 < 10);
  post();
  schedule();
}

function post() {
  const buf = pool.pop();
  if (!buf) { pendingFinal = !L.active; return; }
  pendingFinal = false;
  buf.set(L.pos.subarray(0, L.n * 3));
  self.postMessage({ type: 'pos', gen, buf, alpha: L.alpha, active: L.active }, [buf.buffer]);
}
