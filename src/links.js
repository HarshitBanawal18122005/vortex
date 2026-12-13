import * as db from './db.js';
import * as vault from './vault/store.js';
import { allIdeas, onIdeasChange } from './ideas.js';

/*
 * Connections between entries. A node is addressed by a key:
 *   'i:<ideaId>'   an idea
 *   'v:<entryId>'  a Learning Vault entry
 *
 * A link is { id, a, b, label, createdAt, updatedAt } and is two-way: it
 * shows up on both of its ends. Where it is stored depends on its ends:
 *   idea <-> idea              plain IndexedDB store 'links' (like ideas)
 *   anything with a learning   encrypted inside the vault (vault/store.js),
 *                              in memory only while the vault is unlocked
 * So while the vault is locked, learnings and every link that touches one
 * simply do not exist for the rest of the app.
 */

export const ideaKey = (id) => `i:${id}`;
export const learnKey = (id) => `v:${id}`;
export const isLearnKey = (key) => key.charCodeAt(0) === 118;   // 'v'
export const idOf = (key) => key.slice(2);
export const LABELS = ['related', 'inspired by', 'uses', 'builds on', 'part of'];

let plain = new Map();
let ideasLoaded = false;
const listeners = new Set();
const emit = () => { cacheLinks = null; listeners.forEach((fn) => fn()); };
export const onChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

// idea lookup by id, rebuilt only when the ideas array is replaced
let ideaIndexSrc = null;
let ideaIndex = new Map();
function ideaById(id) {
  const list = allIdeas();
  if (list !== ideaIndexSrc) {
    ideaIndexSrc = list;
    ideaIndex = new Map(list.map((i) => [i.id, i]));
  }
  return ideaIndex.get(id);
}

/** { key, kind: 'idea'|'learning', id, title, item } or null if not available. */
export function entryOf(key) {
  if (!key || key.length < 3) return null;
  const id = idOf(key);
  if (isLearnKey(key)) {
    const e = vault.isUnlocked() ? vault.getEntry(id) : null;
    return e ? { key, kind: 'learning', id, title: e.title || 'Untitled', item: e } : null;
  }
  const i = ideaById(id);
  return i ? { key, kind: 'idea', id, title: i.title || 'Untitled', item: i } : null;
}

/** Every entry that can currently be shown (learnings only while unlocked). */
export function allEntries() {
  const out = allIdeas().map((i) => ({ key: ideaKey(i.id), kind: 'idea', id: i.id, title: i.title || 'Untitled', item: i }));
  if (vault.isUnlocked()) {
    for (const e of vault.list()) out.push({ key: learnKey(e.id), kind: 'learning', id: e.id, title: e.title || 'Untitled', item: e });
  }
  return out;
}

let cacheLinks = null;
let cacheIdeas = null;
/** Every link whose two ends are both available right now. */
export function allLinks() {
  if (cacheLinks && cacheIdeas === allIdeas()) return cacheLinks;
  const out = [];
  for (const l of plain.values()) if (entryOf(l.a) && entryOf(l.b)) out.push(l);
  if (vault.isUnlocked()) for (const l of vault.listLinks()) if (entryOf(l.a) && entryOf(l.b)) out.push(l);
  cacheIdeas = allIdeas();
  cacheLinks = out;
  return out;
}

/** Links touching `key`, each with the entry at the other end. */
export function linksOf(key) {
  const out = [];
  for (const l of allLinks()) {
    if (l.a !== key && l.b !== key) continue;
    const other = l.a === key ? l.b : l.a;
    out.push({ link: l, other, entry: entryOf(other), outgoing: l.a === key });
  }
  return out.sort((x, y) => y.link.createdAt - x.link.createdAt);
}

export function countOf(key) {
  let n = 0;
  for (const l of allLinks()) if (l.a === key || l.b === key) n++;
  return n;
}

export function findLink(a, b) {
  for (const l of allLinks()) if ((l.a === a && l.b === b) || (l.a === b && l.b === a)) return l;
  return null;
}

const cleanLabel = (s) => String(s || '').trim().replace(/\s+/g, ' ').slice(0, 40);

async function store(link) {
  if (isLearnKey(link.a) || isLearnKey(link.b)) {
    await vault.saveLink(link);            // encrypted; throws if the vault is locked
  } else {
    plain.set(link.id, link);
    await db.put('links', link);
    emit();
  }
}

export async function connect(a, b, label = '') {
  if (!a || !b || a === b) return null;
  if (!entryOf(a) || !entryOf(b)) throw new Error('That entry is not available');
  const existing = findLink(a, b);
  if (existing) {
    if (label && cleanLabel(label) !== existing.label) await setLabel(existing, label);
    return existing;
  }
  const now = Date.now();
  const link = { id: db.uid(), a, b, label: cleanLabel(label), createdAt: now, updatedAt: now };
  await store(link);
  return link;
}

export async function setLabel(link, label) {
  const next = { ...link, label: cleanLabel(label), updatedAt: Date.now() };
  await store(next);
  return next;
}

export async function disconnect(link) {
  if (isLearnKey(link.a) || isLearnKey(link.b)) {
    await vault.removeLinks([link.id]);
  } else {
    plain.delete(link.id);
    await db.remove('links', link.id);
    emit();
  }
}

/** Call after an idea is deleted: drops its links (vault ones once unlocked). */
export async function forgetIdea(id) {
  const key = ideaKey(id);
  const gone = [...plain.values()].filter((l) => l.a === key || l.b === key).map((l) => l.id);
  gone.forEach((g) => plain.delete(g));
  await db.removeMany('links', gone);
  if (vault.isUnlocked()) {
    const vgone = vault.listLinks().filter((l) => l.a === key || l.b === key).map((l) => l.id);
    if (vgone.length) await vault.removeLinks(vgone);
  }
  emit();
}

export async function loadLinks() {
  plain = new Map((await db.getAll('links')).map((l) => [l.id, l]));
  emit();
}

// Vault links to ideas deleted while the vault was locked are pruned on unlock.
async function pruneVaultLinks() {
  if (!ideasLoaded || !vault.isUnlocked()) return;
  const dead = vault.listLinks().filter((l) =>
    [l.a, l.b].some((k) => (isLearnKey(k) ? !vault.getEntry(idOf(k)) : !ideaById(idOf(k))))).map((l) => l.id);
  if (dead.length) await vault.removeLinks(dead);
}

let wasUnlocked = false;
vault.onChange(() => {
  const u = vault.isUnlocked();
  if (u && !wasUnlocked) pruneVaultLinks().catch((e) => console.warn(e));
  wasUnlocked = u;
  emit();
});
onIdeasChange(() => { ideasLoaded = true; cacheLinks = null; });
