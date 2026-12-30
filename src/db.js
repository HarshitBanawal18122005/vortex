// Tiny IndexedDB layer with an in-memory fallback
// (private mode / sandboxed frames can refuse IndexedDB).
//
// Stores:
//   ideas      – plain idea records
//   vault      – Learning Vault entries, ciphertext only: { id, iv, ct }
//   vaultMeta  – KDF salt/params + an encrypted verifier (never the passcode or key)
//   links      – connections between two ideas (plain, like the ideas themselves)
//   vaultLinks – connections that involve a vault entry, ciphertext only: { id, iv, ct }
//   words      – Vocabulary Vault words (plain), in a database of their own

// Storage name from before the app was renamed to Vortex. Changing it would
// orphan everyone's saved ideas and vault, so it stays.
const DB_NAME = 'idea-vortex';
const VERSION = 3;
// Added later as a separate database: raising the version of the first one could lock
// people out of their ideas while an older copy of the app is still open.
const WORDS_DB = 'vortex-words';
let dbPromise = null;
let wordsPromise = null;
let useMemory = false;
const memory = { ideas: new Map(), vault: new Map(), vaultMeta: new Map(), links: new Map(), vaultLinks: new Map(), words: new Map() };

function openWords() {
  wordsPromise ||= new Promise((resolve, reject) => {
    const req = indexedDB.open(WORDS_DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore('words', { keyPath: 'id' });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }).catch((err) => { console.warn('Words will not persist', err); useMemory = true; return null; });
  return wordsPromise;
}

function open(store) {
  if (store === 'words') return openWords();
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    let req;
    try { req = indexedDB.open(DB_NAME, VERSION); } catch (e) { reject(e); return; }
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('ideas')) db.createObjectStore('ideas', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('vault')) db.createObjectStore('vault', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('vaultMeta')) db.createObjectStore('vaultMeta', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('links')) db.createObjectStore('links', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('vaultLinks')) db.createObjectStore('vaultLinks', { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('IndexedDB blocked'));
  }).catch((err) => {
    console.warn('IndexedDB unavailable, data will not persist', err);
    useMemory = true;
    return null;
  });
  return dbPromise;
}

function run(db, store, mode, fn) {
  return new Promise((resolve, reject) => {
    const t = db.transaction(store, mode);
    const req = fn(t.objectStore(store));
    t.oncomplete = () => resolve(req ? req.result : undefined);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  });
}

// Asks the browser to keep our data when the device runs low on space. Asked once
// per launch, after something is saved: by then there is data worth protecting.
let askedToPersist = false;
function protectStorage() {
  if (askedToPersist) return;
  askedToPersist = true;
  try { navigator.storage?.persist?.().catch(() => {}); } catch { /* not supported */ }
}

export async function getAll(store) {
  const db = await open(store);
  if (useMemory) return [...memory[store].values()].map((v) => structuredClone(v));
  return (await run(db, store, 'readonly', (s) => s.getAll())) || [];
}

export async function get(store, id) {
  const db = await open(store);
  if (useMemory) return structuredClone(memory[store].get(id));
  return run(db, store, 'readonly', (s) => s.get(id));
}

export async function put(store, value) {
  const db = await open(store);
  if (useMemory) { memory[store].set(value.id, structuredClone(value)); return; }
  await run(db, store, 'readwrite', (s) => s.put(value));
  protectStorage();
}

export async function putMany(store, values) {
  const db = await open(store);
  if (useMemory) { values.forEach((v) => memory[store].set(v.id, structuredClone(v))); return; }
  await run(db, store, 'readwrite', (s) => { values.forEach((v) => s.put(v)); return null; });
  protectStorage();
}

export async function removeMany(store, ids) {
  if (!ids.length) return;
  const db = await open(store);
  if (useMemory) { ids.forEach((id) => memory[store].delete(id)); return; }
  await run(db, store, 'readwrite', (s) => { ids.forEach((id) => s.delete(id)); return null; });
}

export async function remove(store, id) {
  const db = await open(store);
  if (useMemory) { memory[store].delete(id); return; }
  await run(db, store, 'readwrite', (s) => s.delete(id));
}

export async function clear(store) {
  const db = await open(store);
  if (useMemory) { memory[store].clear(); return; }
  await run(db, store, 'readwrite', (s) => s.clear());
}

export function isPersistent() { return !useMemory; }

export function uid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
}

// ---- ideas ----
export const getAllIdeas = () => getAll('ideas');
export const putIdea = (idea) => put('ideas', idea);
export const deleteIdea = (id) => remove('ideas', id);

/** Creates a new idea with a random orbit slot inside the funnel. */
export function makeIdea(title) {
  const now = Date.now();
  return {
    id: uid(),
    title: title.trim().slice(0, 200),
    notes: '',
    pinned: false,
    createdAt: now,
    updatedAt: now,
    // orbit slot: height in the funnel (also decides its colour) and start angle
    orbitT: 0.12 + Math.random() * 0.8,
    orbitA: Math.random() * Math.PI * 2,
  };
}
