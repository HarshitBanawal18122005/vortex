import * as THREE from 'three';
import { BrainMap } from './brainmap.js';
import { h, icon } from '../ui/common.js';
import * as links from '../links.js';
import * as vault from '../vault/store.js';
import { onIdeasChange } from '../ideas.js';
import { openEntry, anyEditorOpen } from '../nav.js';
import { sound } from '../sound.js';

/*
 * The brain map view: the 3D graph (BrainMap) plus its camera (orbit around
 * the graph: drag to rotate, wheel / pinch to zoom, search flies to a node)
 * and a light DOM overlay (top bar, search, legend, node labels).
 */

const MAX_LABELS = 9;
const isTouch = matchMedia('(pointer: coarse)').matches;
const smooth = THREE.MathUtils.smoothstep;
const easeOut = (x) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const wrapPi = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export const MAP_FOV = 50;

export function createMapView({ canvas, camera, onBack }) {
  const map = new BrainMap();
  map.group.visible = false;

  // ---------------------------------------------------------------- DOM
  const back = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Back to cards', title: 'Back to cards (Esc)' }, icon('back'));
  const search = h('input', { class: 'search-input', type: 'search', placeholder: 'Find in map', 'aria-label': 'Find a node', autocomplete: 'off', enterkeyhint: 'go' });
  const results = h('ul', { class: 'map-results', role: 'listbox', hidden: true });
  const searchBox = h('div', { class: 'map-search' }, h('label', { class: 'search' }, icon('search'), search), results);
  const count = h('span', { class: 'count' });
  const lockNote = h('span', { class: 'legend-lock', hidden: true }, icon('lock'), h('span', { text: 'Learnings hidden: vault locked' }));
  const legend = h('div', { class: 'map-legend' },
    h('span', { class: 'legend-item' }, h('span', { class: 'conn-dot idea' }), 'Ideas'),
    h('span', { class: 'legend-item' }, h('span', { class: 'conn-dot learning' }), 'Learnings'),
    lockNote);
  const hint = h('p', { class: 'map-hint', text: isTouch ? 'Drag to rotate · pinch to zoom · tap a node to open it' : 'Drag to rotate · scroll to zoom · click a node to open it' });
  const empty = h('div', { class: 'map-empty', hidden: true },
    h('p', { class: 'empty-title', text: 'Nothing to map yet' }),
    h('p', { text: 'Every idea and learning becomes a node here. Connect them from a card, or type [[ in its notes.' }));
  const labelsEl = h('div', { class: 'map-labels', 'aria-hidden': 'true' });
  const labels = [];
  for (let i = 0; i < MAX_LABELS; i++) {
    const l = h('span', { class: `map-label${i === 0 ? ' main' : ''}` });
    l._x = NaN; l._y = NaN; l._node = -1; l._on = false;
    labelsEl.append(l);
    labels.push(l);
  }
  const el = h('section', { id: 'map', class: 'map-ui', hidden: true, 'aria-label': 'Brain map' },
    h('header', { class: 'topbar' }, back, searchBox, count),
    labelsEl, empty,
    h('footer', { class: 'map-foot' }, legend, hint));

  back.addEventListener('click', () => onBack());

  // ---------------------------------------------------------------- data
  let dirty = true;
  let demo = 0;
  let hasVault = false;
  const markDirty = () => { if (!demo) dirty = true; };
  links.onChange(markDirty);
  onIdeasChange(markDirty);

  function demoData(n) {
    // synthetic graph for performance checks (?graph=1200): clusters + bridges
    let s = 12345;
    const rnd = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    const nodes = [];
    for (let i = 0; i < n; i++) nodes.push({ key: `${rnd() < 0.7 ? 'i' : 'v'}:demo${i}`, title: `Demo node ${i + 1}` });
    nodes.forEach((d) => { d.kind = d.key[0] === 'v' ? 'learning' : 'idea'; });
    const out = [];
    const clusters = Math.max(1, Math.round(n / 40));
    for (let i = 1; i < n; i++) {
      const c = i % clusters;
      const j = Math.floor(rnd() * i);
      out.push({ a: nodes[i].key, b: nodes[(j - (j % clusters) + c) % i].key });
      if (rnd() < 0.5) out.push({ a: nodes[i].key, b: nodes[Math.floor(rnd() * i)].key });
    }
    return { nodes, links: out };
  }

  function rebuild() {
    dirty = false;
    let nodes, ls;
    if (demo) ({ nodes, links: ls } = demoData(demo));
    else {
      nodes = links.allEntries().map((e) => ({ key: e.key, kind: e.kind, title: e.title }));
      ls = links.allLinks();
    }
    map.setData(nodes, ls);
    titles = nodes.map((d) => d.title);
    const ni = nodes.filter((d) => d.kind === 'idea').length;
    count.textContent = `${ni} idea${ni === 1 ? '' : 's'} · ${nodes.length - ni} learning${nodes.length - ni === 1 ? '' : 's'} · ${map.edgeCount} connection${map.edgeCount === 1 ? '' : 's'}`;
    empty.hidden = nodes.length > 0;
    lockNote.hidden = demo || !(hasVault && !vault.isUnlocked());
    // focus follows its key across rebuilds
    pinned = pinnedKey ? (map.index.get(pinnedKey) ?? -1) : -1;
    if (pinned < 0) pinnedKey = null;
    hover = -1;
    applyFocus(true);
    for (const l of labels) l._node = -2;
  }
  let titles = [];

  // ---------------------------------------------------------------- camera
  const orbit = { yaw: 0, pitch: 0.2, dist: 20, tx: 0, ty: 0, tz: 0 };
  const goal = { yaw: 0, pitch: 0.2, dist: 20, tx: 0, ty: 0, tz: 0 };
  let yawVel = 0, pitchVel = 0;
  let lastInput = 0;
  let follow = -1;                   // node the camera is flying to / following
  let fit = 20;
  const tmp = new THREE.Vector3();
  const tmp2 = new THREE.Vector3();

  function fitDistance() {
    const vh = THREE.MathUtils.degToRad(MAP_FOV) / 2;
    const hh = Math.atan(Math.tan(vh) * camera.aspect);
    return (map.targetRadius / Math.sin(Math.min(vh, hh))) * 1.08 + 1.5;
  }

  function placeCamera() {
    const cp = Math.cos(orbit.pitch);
    camera.position.set(
      orbit.tx + orbit.dist * cp * Math.sin(orbit.yaw),
      orbit.ty + orbit.dist * Math.sin(orbit.pitch),
      orbit.tz + orbit.dist * cp * Math.cos(orbit.yaw));
    camera.up.set(0, 1, 0);
    camera.lookAt(orbit.tx, orbit.ty, orbit.tz);
    camera.updateMatrixWorld();
  }

  // ---------------------------------------------------------------- focus
  let hover = -1;
  let pinned = -1;
  let pinnedKey = null;
  let focusNow = -2;
  function applyFocus(force = false) {
    const f = hover >= 0 ? hover : pinned;
    if (f === focusNow && !force) return;
    focusNow = f;
    map.setFocus(f);
    canvas.style.cursor = hover >= 0 ? 'pointer' : '';
  }
  function pin(i, fly) {
    pinned = i;
    pinnedKey = i >= 0 ? map.keys[i] : null;
    applyFocus();
    if (fly && i >= 0) {
      follow = i;
      goal.dist = Math.max(4, Math.min(fit * 0.45, orbit.dist));
    } else if (i >= 0) {
      follow = -1;
    } else {
      follow = -1;
      goal.tx = goal.ty = goal.tz = 0;
      goal.dist = Math.max(goal.dist, fit * 0.8);
    }
  }

  // ---------------------------------------------------------------- input
  const pointers = new Map();
  let drag = null;           // { x, y, moved, t }
  let pinch = 0;
  let active = false;        // map mode (not transitions)

  canvas.addEventListener('pointerdown', (e) => {
    if (!active) return;
    canvas.setPointerCapture?.(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    lastInput = performance.now();
    hint.classList.add('gone');
    if (pointers.size === 1) drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false, t: performance.now() };
    else { drag = null; pinch = spread(); }
    yawVel = pitchVel = 0;
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!active) return;
    if (!pointers.has(e.pointerId)) {
      if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; }
      return;
    }
    pointers.get(e.pointerId).x = e.clientX;
    pointers.get(e.pointerId).y = e.clientY;
    lastInput = performance.now();
    if (pointers.size >= 2) {
      const s = spread();
      if (pinch > 0 && s > 0) goal.dist = clampDist(goal.dist * (pinch / s));
      pinch = s;
      return;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > (e.pointerType === 'touch' ? 8 : 4)) drag.moved = true;
    if (drag.moved) {
      const k = 3.2 / Math.max(320, Math.min(innerWidth, innerHeight));
      goal.yaw -= dx * k;
      goal.pitch = clampPitch(goal.pitch + dy * k);
      orbit.yaw = goal.yaw; orbit.pitch = goal.pitch;
      const now = performance.now();
      const dtm = Math.max(8, now - drag.t) / 1000;
      yawVel = (-dx * k) / dtm; pitchVel = (dy * k) / dtm;
      drag.t = now;
      hover = -1; applyFocus();
    }
    drag.x = e.clientX; drag.y = e.clientY;
    if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; }
  });
  const up = (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (pointers.size === 1) {          // pinch -> drag with the remaining finger
      const [p] = pointers.values();
      drag = { x: p.x, y: p.y, sx: p.x, sy: p.y, moved: true, t: performance.now() };
      pinch = 0;
      return;
    }
    if (pointers.size === 0 && drag && !drag.moved && e.type === 'pointerup') click(e.clientX, e.clientY);
    if (drag?.moved && performance.now() - drag.t > 80) yawVel = pitchVel = 0;   // held still before release
    drag = null;
    pinch = 0;
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { mouse.on = false; hover = -1; applyFocus(); } });
  canvas.addEventListener('wheel', (e) => {
    if (!active) return;
    e.preventDefault();
    lastInput = performance.now();
    hint.classList.add('gone');
    const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    goal.dist = clampDist(goal.dist * Math.exp(d * 0.0014));
  }, { passive: false });

  const mouse = { x: 0, y: 0, on: false };
  const spread = () => {
    const [a, b] = pointers.values();
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  };
  const clampDist = (d) => Math.min(fit * 2.6, Math.max(1.6, d));
  const clampPitch = (p) => Math.min(1.35, Math.max(-1.35, p));

  function click(x, y) {
    const i = map.pick(x, y, camera, innerWidth, innerHeight, isTouch ? 14 : 8);
    if (i < 0) { pin(-1); return; }
    pin(i, false);
    sound.tap();
    if (!demo) openEntry(map.keys[i]);
  }

  // ---------------------------------------------------------------- search
  let found = [];
  let sel = 0;
  function renderResults() {
    const q = search.value.trim().toLowerCase();
    if (!q) { results.hidden = true; found = []; return; }
    found = [];
    for (let i = 0; i < titles.length && found.length < 8; i++) if (titles[i].toLowerCase().includes(q)) found.push(i);
    found.sort((a, b) => (titles[a].toLowerCase().startsWith(q) ? 0 : 1) - (titles[b].toLowerCase().startsWith(q) ? 0 : 1));
    sel = 0;
    results.replaceChildren(...found.map((i, k) => {
      const li = h('li', { class: `map-result${k === sel ? ' sel' : ''}`, role: 'option' },
        h('span', { class: `conn-dot ${map.nodes[i].kind}` }), h('span', { class: 'conn-name', text: titles[i] }),
        h('span', { class: 'conn-kind', text: `${map.adj[i].length} link${map.adj[i].length === 1 ? '' : 's'}` }));
      li.addEventListener('pointerdown', (e) => { e.preventDefault(); go(i); });
      return li;
    }));
    if (!found.length) results.append(h('li', { class: 'mention-empty', text: 'No node matches' }));
    results.hidden = false;
  }
  function go(i) {
    pin(i, true);
    results.hidden = true;
    search.blur();
    sound.tap();
  }
  search.addEventListener('input', renderResults);
  search.addEventListener('focus', renderResults);
  search.addEventListener('blur', () => setTimeout(() => { results.hidden = true; }, 120));
  search.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!found.length) return;
      sel = (sel + (e.key === 'ArrowDown' ? 1 : found.length - 1)) % found.length;
      results.querySelectorAll('.map-result').forEach((li, k) => li.classList.toggle('sel', k === sel));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (found.length) go(found[sel]);
    } else if (e.key === 'Escape') {
      e.stopPropagation();
      if (search.value) { search.value = ''; renderResults(); pin(-1); } else search.blur();
    }
  });

  // ---------------------------------------------------------------- labels
  function setLabel(l, i, x, y, main) {
    if (i < 0) { if (l._on) { l._on = false; l.classList.remove('on'); } return; }
    if (l._node !== i) { l._node = i; l.textContent = titles[i] || ''; l.classList.toggle('learning', map.nodes[i].kind === 'learning'); }
    if (!l._on) { l._on = true; l.classList.add('on'); }
    const rx = Math.round(x), ry = Math.round(y + (main ? 14 : 10));
    if (rx !== l._x || ry !== l._y) { l._x = rx; l._y = ry; l.style.transform = `translate(-50%, 0) translate(${rx}px, ${ry}px)`; }
  }
  // neighbour labels that would overlap one already placed are skipped
  const placedX = new Float32Array(MAX_LABELS), placedY = new Float32Array(MAX_LABELS);
  function free(x, y, used) {
    for (let k = 0; k < used; k++) if (Math.abs(placedX[k] - x) < 120 && Math.abs(placedY[k] - y) < 26) return false;
    return true;
  }
  function updateLabels() {
    const f = focusNow;
    let used = 0;
    if (f >= 0 && map.fade > 0.5) {
      map.screenOf(f, camera, innerWidth, innerHeight, tmp);
      if (tmp.z < 1) { placedX[used] = tmp.x; placedY[used] = tmp.y + 4; setLabel(labels[used++], f, tmp.x, tmp.y, true); }
      const nb = map.adj[f];
      for (let k = 0; k < nb.length && used < MAX_LABELS; k++) {
        map.screenOf(nb[k], camera, innerWidth, innerHeight, tmp2);
        if (tmp2.z >= 1 || !free(tmp2.x, tmp2.y, used)) continue;
        placedX[used] = tmp2.x; placedY[used] = tmp2.y;
        setLabel(labels[used++], nb[k], tmp2.x, tmp2.y, false);
      }
    }
    for (let k = used; k < MAX_LABELS; k++) setLabel(labels[k], -1);
  }

  // ---------------------------------------------------------------- lifecycle
  let flyFrom = 0;
  const api = {
    map,
    el,
    get group() { return map.group; },
    get active() { return active; },
    get demo() { return demo; },
    setDemo(n) { demo = n | 0; dirty = true; },

    /** Prepares the graph and the camera at the start of the fly-in. */
    async enter() {
      hasVault = await vault.hasVault().catch(() => false);
      if (dirty || !map.n) rebuild();
      lockNote.hidden = demo || !(hasVault && !vault.isUnlocked());
      fit = fitDistance();
      pin(-1);
      follow = -1;
      // start where the cards view camera is: looking down -z, far out
      flyFrom = fit * 3.4;
      Object.assign(orbit, { yaw: 0, pitch: 0, dist: flyFrom, tx: 0, ty: 0, tz: 0 });
      Object.assign(goal, { yaw: 0.55, pitch: 0.22, dist: fit, tx: 0, ty: 0, tz: 0 });
      yawVel = pitchVel = 0;
      map.group.visible = true;
      map.reveal = 0;
      map.fade = 1;
      search.value = '';
      results.hidden = true;
      hint.classList.remove('gone');
      el.hidden = false;
      el.classList.remove('show');
      placeCamera();
    },
    showUI() {
      active = true;
      lastInput = performance.now();
      requestAnimationFrame(() => el.classList.add('show'));
      setTimeout(() => hint.classList.add('gone'), 6000);
    },
    /** fly-in, k 0..1 */
    flyIn(k) {
      const e = easeOut(k);
      orbit.dist = THREE.MathUtils.lerp(flyFrom, goal.dist, e);
      orbit.yaw = goal.yaw * e;
      orbit.pitch = goal.pitch * e;
      map.reveal = Math.min(1, ease(k * 1.3 + 0.04));
      placeCamera();
    },
    beginExit() {
      active = false;
      el.classList.remove('show');
      pin(-1);
      hover = -1;
      applyFocus();
      for (const l of labels) setLabel(l, -1);
      canvas.style.cursor = '';
      exitFrom = { ...orbit, yaw: wrapPi(orbit.yaw) };
    },
    /** fly-out, k 0..1: pull back, turn to face -z again, fade */
    flyOut(k) {
      const e = ease(k);
      orbit.dist = THREE.MathUtils.lerp(exitFrom.dist, fit * 3.4, e * e);
      orbit.yaw = exitFrom.yaw * (1 - e);
      orbit.pitch = exitFrom.pitch * (1 - e);
      orbit.tx = exitFrom.tx * (1 - e); orbit.ty = exitFrom.ty * (1 - e); orbit.tz = exitFrom.tz * (1 - e);
      map.fade = 1 - smooth(k, 0.1, 0.85);
      placeCamera();
    },
    finishExit() {
      map.group.visible = false;
      el.hidden = true;
      pointers.clear();
      drag = null;
    },

    update(dt, time, pxPerUnit, budgetMs, pxRatio = 1) {
      if (dirty) rebuild();
      if (active) {
        // inertia, idle drift, fly-to
        if (!drag && pointers.size === 0) {
          goal.yaw += yawVel * dt;
          goal.pitch = clampPitch(goal.pitch + pitchVel * dt);
          const damp = Math.exp(-dt * 4);
          yawVel *= damp; pitchVel *= damp;
          if (performance.now() - lastInput > 3500 && focusNow < 0) goal.yaw += dt * 0.06;
        }
        if (follow >= 0 && follow < map.n) {
          map.nodeWorld(follow, tmp);
          goal.tx = tmp.x; goal.ty = tmp.y; goal.tz = tmp.z;
        }
        const k = 1 - Math.exp(-dt * 5);
        orbit.yaw += (goal.yaw - orbit.yaw) * Math.min(1, k * 2.4);
        orbit.pitch += (goal.pitch - orbit.pitch) * Math.min(1, k * 2.4);
        orbit.dist += (goal.dist - orbit.dist) * k;
        orbit.tx += (goal.tx - orbit.tx) * k;
        orbit.ty += (goal.ty - orbit.ty) * k;
        orbit.tz += (goal.tz - orbit.tz) * k;
        placeCamera();
        // hover (mouse only), once per frame
        if (mouse.on && !drag && pointers.size === 0 && !anyEditorOpen()) {
          const i = map.pick(mouse.x, mouse.y, camera, innerWidth, innerHeight, 6);
          if (i !== hover) { hover = i; applyFocus(); }
        }
      }
      map.update(dt, time, pxPerUnit, budgetMs, innerWidth, innerHeight, pxRatio);
      if (active) updateLabels();
    },
  };
  let exitFrom = orbit;

  // the vault locking/unlocking changes what is visible
  vault.onChange(() => { markDirty(); vault.hasVault().then((v) => { hasVault = v; }); });
  return api;
}
