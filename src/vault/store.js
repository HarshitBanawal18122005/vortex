import * as db from '../db.js';
import { deriveKey, encryptJSON, decryptJSON, randomBytes, toB64, fromB64, KDF_ITERATIONS } from './crypto.js';

/*
 * Learning Vault data layer.
 *
 * At rest (IndexedDB) there is only:
 *   vaultMeta: { id:'meta', version, kdf:{name,hash,iterations,salt}, verifier:{iv,ct} }
 *   vault:     { id, iv, ct }   <- everything about an entry lives inside ct
 *   vaultLinks:{ id, iv, ct }   <- connections that involve a vault entry
 *                                 (idea <-> learning, learning <-> learning):
 *                                 both endpoints and the label live inside ct
 *
 * The passcode and the derived key are never stored. While unlocked, the key
 * and decrypted entries are held in memory only, and are dropped on lock().
 *
 * Cloud sync (future): upload exactly what encryptedSnapshot() returns. It is
 * already encrypted on the device, so a server would only ever see ciphertext.
 */

// These keep the app's old name on purpose: existing vaults and .vault backups depend on them.
const VERIFIER_AAD = 'idea-vortex:verifier';
const VERIFIER_TEXT = 'idea-vortex-vault';
const FORMAT = 'idea-vortex-vault';
const linkAad = (id) => `link:${id}`;

let key = null;
let entries = new Map();
let links = new Map();          // decrypted vault links, memory only while unlocked
let failures = 0;
let lockedUntil = 0;
const listeners = new Set();

const emit = () => listeners.forEach((fn) => fn());
export const onChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

export const isUnlocked = () => !!key;
export const list = () => [...entries.values()];
export const getEntry = (id) => entries.get(id);
export const listLinks = () => [...links.values()];

export async function hasVault() {
  return !!(await db.get('vaultMeta', 'meta'));
}

/** Throttle guessing: after 3 misses, wait 2s, 4s, 8s … up to 60s. */
export function retryDelay() {
  return Math.max(0, lockedUntil - Date.now());
}

export async function create(passcode) {
  const salt = randomBytes(16);
  const k = await deriveKey(passcode, salt, KDF_ITERATIONS);
  const verifier = await encryptJSON(k, { check: VERIFIER_TEXT, createdAt: Date.now() }, VERIFIER_AAD);
  await db.put('vaultMeta', {
    id: 'meta',
    version: 1,
    kdf: { name: 'PBKDF2', hash: 'SHA-256', iterations: KDF_ITERATIONS, salt: toB64(salt) },
    verifier,
  });
  key = k;
  entries = new Map();
  links = new Map();
  failures = 0;
  emit();
}

async function keyFromMeta(meta, passcode) {
  const k = await deriveKey(passcode, fromB64(meta.kdf.salt), meta.kdf.iterations);
  try {
    const v = await decryptJSON(k, meta.verifier, VERIFIER_AAD);
    if (v.check !== VERIFIER_TEXT) throw new Error();
  } catch {
    const err = new Error('Wrong passcode');
    err.code = 'WRONG_PASSCODE';
    throw err;
  }
  return k;
}

export async function unlock(passcode) {
  const wait = retryDelay();
  if (wait > 0) {
    const err = new Error(`Too many attempts. Try again in ${Math.ceil(wait / 1000)}s.`);
    err.code = 'THROTTLED';
    throw err;
  }
  const meta = await db.get('vaultMeta', 'meta');
  if (!meta) throw new Error('No vault');
  let k;
  try {
    k = await keyFromMeta(meta, passcode);
  } catch (e) {
    failures++;
    if (failures >= 3) lockedUntil = Date.now() + Math.min(60_000, 2000 * 2 ** (failures - 3));
    throw e;
  }
  failures = 0;
  const records = await db.getAll('vault');
  const map = new Map();
  for (const r of records) {
    try {
      map.set(r.id, await decryptJSON(k, r, r.id));
    } catch {
      console.warn('Skipping unreadable vault record', r.id);
    }
  }
  const linkMap = new Map();
  for (const r of await db.getAll('vaultLinks')) {
    try {
      const l = await decryptJSON(k, r, linkAad(r.id));
      if (l && l.id === r.id) linkMap.set(r.id, l);
    } catch {
      console.warn('Skipping unreadable vault link', r.id);
    }
  }
  key = k;
  entries = map;
  links = linkMap;
  emit();
}

export function lock() {
  key = null;
  entries = new Map();
  links = new Map();
  emit();
}

export function newEntry() {
  const now = Date.now();
  const d = new Date();
  const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return { id: db.uid(), title: '', notes: '', tags: [], links: [], date, createdAt: now, updatedAt: now };
}

export async function save(entry) {
  if (!key) throw new Error('Vault is locked');
  const k = key;
  const map = entries;            // if the vault locks mid-save, don't repopulate memory
  entry.updatedAt = Date.now();
  const sealed = await encryptJSON(k, entry, entry.id);
  await db.put('vault', { id: entry.id, ...sealed });
  if (entries === map && key === k) {
    entries.set(entry.id, entry);
    emit();
  }
}

export async function remove(id) {
  if (!key) throw new Error('Vault is locked');
  await db.remove('vault', id);
  entries.delete(id);
  const node = `v:${id}`;
  const gone = [...links.values()].filter((l) => l.a === node || l.b === node).map((l) => l.id);
  await db.removeMany('vaultLinks', gone);
  gone.forEach((g) => links.delete(g));
  emit();
}

// ---- connections involving vault entries (encrypted like entries) ----
export async function saveLink(link) {
  if (!key) throw new Error('Vault is locked');
  const k = key;
  const map = links;
  const sealed = await encryptJSON(k, link, linkAad(link.id));
  await db.put('vaultLinks', { id: link.id, ...sealed });
  if (links === map && key === k) {
    links.set(link.id, link);
    emit();
  }
}

export async function removeLinks(ids) {
  if (!key) throw new Error('Vault is locked');
  await db.removeMany('vaultLinks', ids);
  ids.forEach((id) => links.delete(id));
  emit();
}

export async function changePasscode(current, next) {
  if (!key) throw new Error('Vault is locked');
  const meta = await db.get('vaultMeta', 'meta');
  await keyFromMeta(meta, current);
  const salt = randomBytes(16);
  const k = await deriveKey(next, salt, KDF_ITERATIONS);
  const verifier = await encryptJSON(k, { check: VERIFIER_TEXT, createdAt: Date.now() }, VERIFIER_AAD);
  const sealed = [];
  for (const e of entries.values()) sealed.push({ id: e.id, ...(await encryptJSON(k, e, e.id)) });
  const sealedLinks = [];
  for (const l of links.values()) sealedLinks.push({ id: l.id, ...(await encryptJSON(k, l, linkAad(l.id))) });
  await db.clear('vault');
  await db.putMany('vault', sealed);
  await db.clear('vaultLinks');
  await db.putMany('vaultLinks', sealedLinks);
  await db.put('vaultMeta', {
    id: 'meta', version: 1,
    kdf: { name: 'PBKDF2', hash: 'SHA-256', iterations: KDF_ITERATIONS, salt: toB64(salt) },
    verifier,
  });
  key = k;
  emit();
}

/** Ciphertext-only snapshot: what a backup file (or future cloud sync) contains. */
export async function encryptedSnapshot() {
  const meta = await db.get('vaultMeta', 'meta');
  const records = await db.getAll('vault');
  const linkRecords = await db.getAll('vaultLinks');
  return {
    format: FORMAT,
    version: 2,
    exportedAt: new Date().toISOString(),
    kdf: meta.kdf,
    verifier: meta.verifier,
    entries: records.map(({ id, iv, ct }) => ({ id, iv, ct })),
    links: linkRecords.map(({ id, iv, ct }) => ({ id, iv, ct })),
  };
}

export function parseBackup(text) {
  let data;
  try { data = JSON.parse(text); } catch { throw new Error('This is not a valid .vault file.'); }
  if (data?.format !== FORMAT || !data.kdf?.salt || !data.verifier || !Array.isArray(data.entries)) {
    throw new Error('This is not a valid .vault file.');
  }
  if (data.links !== undefined && !Array.isArray(data.links)) throw new Error('This is not a valid .vault file.');
  if (data.kdf.name !== 'PBKDF2' || data.kdf.hash !== 'SHA-256' || !(data.kdf.iterations >= 100_000)) {
    throw new Error('Unsupported backup encryption settings.');
  }
  return data;
}

/**
 * Decrypts a backup with ITS passcode, re-encrypts every entry under the
 * current vault key and merges (newer updatedAt wins). Returns counts.
 */
export async function importBackup(backup, backupPasscode) {
  if (!key) throw new Error('Vault is locked');
  const bk = await keyFromMeta(backup, backupPasscode);
  let added = 0, updated = 0, skipped = 0;
  const sealed = [];
  for (const r of backup.entries) {
    let e;
    try { e = await decryptJSON(bk, r, r.id); } catch { skipped++; continue; }
    if (!e || e.id !== r.id) { skipped++; continue; }
    const existing = entries.get(e.id);
    if (existing && existing.updatedAt >= e.updatedAt) { skipped++; continue; }
    existing ? updated++ : added++;
    entries.set(e.id, e);
    sealed.push({ id: e.id, ...(await encryptJSON(key, e, e.id)) });
  }
  await db.putMany('vault', sealed);
  const sealedLinks = [];
  for (const r of backup.links || []) {
    let l;
    try { l = await decryptJSON(bk, r, linkAad(r.id)); } catch { continue; }
    if (!l || l.id !== r.id) continue;
    const existing = links.get(l.id);
    if (existing && (existing.updatedAt || 0) >= (l.updatedAt || 0)) continue;
    links.set(l.id, l);
    sealedLinks.push({ id: l.id, ...(await encryptJSON(key, l, linkAad(l.id))) });
  }
  await db.putMany('vaultLinks', sealedLinks);
  emit();
  return { added, updated, skipped, links: sealedLinks.length };
}

/** Erases the vault completely (used when the passcode is forgotten). */
export async function reset() {
  await db.clear('vault');
  await db.clear('vaultLinks');
  await db.clear('vaultMeta');
  key = null;
  entries = new Map();
  links = new Map();
  failures = 0;
  lockedUntil = 0;
  emit();
}
