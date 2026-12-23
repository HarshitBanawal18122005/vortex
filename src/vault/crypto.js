// Web Crypto helpers for the Learning Vault.
//
// - Key: PBKDF2-SHA-256 (600k iterations, 16-byte random salt) -> AES-256-GCM.
//   The CryptoKey is created non-extractable and only ever lives in memory.
// - Every record is encrypted with a fresh random 96-bit IV. The record id is
//   bound as additional authenticated data, so ciphertexts can't be swapped
//   between records without detection.

export const KDF_ITERATIONS = 600_000;
const enc = new TextEncoder();
const dec = new TextDecoder();

export function toB64(buf) {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

export function fromB64(str) {
  const s = atob(str);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

export function randomBytes(n) {
  return crypto.getRandomValues(new Uint8Array(n));
}

export function cryptoAvailable() {
  return !!(globalThis.crypto && crypto.subtle);
}

export async function deriveKey(passcode, salt, iterations = KDF_ITERATIONS) {
  const material = await crypto.subtle.importKey('raw', enc.encode(passcode.normalize('NFKC')), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    material,
    { name: 'AES-GCM', length: 256 },
    false,                       // non-extractable: the raw key can never be read out
    ['encrypt', 'decrypt']
  );
}

export async function encryptJSON(key, value, aad) {
  const iv = randomBytes(12);
  const ct = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv, additionalData: enc.encode(aad) },
    key,
    enc.encode(JSON.stringify(value))
  );
  return { iv: toB64(iv), ct: toB64(ct) };
}

/** Throws if the key is wrong or the data was tampered with (GCM auth failure). */
export async function decryptJSON(key, { iv, ct }, aad) {
  const pt = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: fromB64(iv), additionalData: enc.encode(aad) },
    key,
    fromB64(ct)
  );
  return JSON.parse(dec.decode(pt));
}
