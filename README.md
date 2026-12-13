# Idea Vortex

Drop ideas into a neon 3D tornado, dive through a wormhole, and land in your
**Ideas** space or your encrypted **Learning Vault**. Vite + vanilla JS + Three.js,
offline-first PWA, everything stored on-device in IndexedDB.

```bash
npm install
npm run dev        # http://localhost:5173 (also on your LAN via --host)
npm run build      # production build in dist/
npm run preview    # serve dist/ at http://localhost:4173 (service worker active)
```

Debug URL flags: `?fps` (frame counter), `?dpr=1` (fix resolution), `?n=8000`
(streak count), `?nobloom`.

## Screens

1. **Tornado (home)**: GPU streak tornado. Type an idea and press Enter: the text
   flies in as a glowing streak and becomes a comet orbiting inside the funnel.
   The tornado grows slightly brighter and larger as ideas accumulate.
2. **Wormhole**: *Enter* spins the vortex up, dives into the white-hot tip, then
   flashes into a twisting rainbow tunnel that forks into two portals:
   **Ideas** (cyan) and **Learning Vault** (amber). Tap a portal or label, or use
   ←/→ (or 1/2). Esc goes back.
3. **Ideas**: floating glowing cards, colour-matched to their orbit in the
   tornado. Search, pinned first, tap to edit title/notes, pin, delete.
4. **Learning Vault**: passcode lock with ring-unlock animation; entries with
   title, Markdown notes, tags, date and links; search, tag filter, list or
   weekly timeline; encrypted `.vault` backup export/import; change passcode.

Back (button, Esc, or the Android/browser back gesture) flies out through the
tunnel to the tornado.

## Rendering

- Every tornado particle is a tapered ribbon of 7 curved segments, computed
  entirely in the vertex shader (`src/tornado.js`). The CPU only updates a few
  uniforms per frame. Angular speed is ω ∝ 1/radius, so streaks wrap the narrow
  tip as rings and sweep slowly across the wide mouth.
- Kinds: funnel body, bright tilted mouth rim, red/orange base disk.
- `UnrealBloomPass` (strength 1.2, threshold 0.1) over the whole scene. Its
  `radius` is 0 with explicit per-mip weights, because a radius of 0.5 gives
  the widest blur levels full weight and fogs the background. A black-level
  pass then clamps the remaining haze so the background stays pure `#000`.
- Adaptive resolution: if the frame rate stays under ~52 fps the pixel ratio
  steps down. Bloom always runs at half resolution. Behind the Ideas/Vault
  screens the starfield renders at half rate.

## Learning Vault security

| What | How |
| --- | --- |
| Key derivation | PBKDF2-HMAC-SHA-256, **600,000** iterations, random 16-byte salt per vault |
| Encryption | **AES-256-GCM**, fresh random 96-bit IV for every write |
| Integrity | GCM auth tag; the record id is bound as additional authenticated data |
| Key handling | `CryptoKey` is created **non-extractable** and kept in memory only |
| Never stored | the passcode, the key, or any plaintext |
| At rest (IndexedDB) | `vault`: `{ id, iv, ct }` only (title, notes, tags, date, links, timestamps are all inside `ct`). `vaultMeta`: KDF params + salt + an encrypted verifier |
| Passcode check | decrypting the verifier; a wrong passcode fails GCM authentication |
| Guessing | PBKDF2 cost plus an increasing delay after 3 wrong attempts (2 s → 60 s) |
| Auto-lock | after **5 minutes** without interaction in the vault, and on demand. Locking drops the key and every decrypted entry from memory and the DOM |
| Backup | `.vault` file = the ciphertext records + KDF params + verifier. Importing asks for the backup's passcode, decrypts, re-encrypts under the current key, and merges (newer `updatedAt` wins) |
| Forgotten passcode | unrecoverable by design. "Erase vault" wipes it so you can start over |

Web Crypto requires a secure context: HTTPS or `localhost`.

### Cloud sync (future)

`encryptedSnapshot()` in `src/vault/store.js` returns exactly what a sync
backend should receive: ciphertext records plus KDF params and salt, already
encrypted on the device. Upload that, never the decrypted entries, and the
server only ever sees ciphertext. To merge on download, use the same path as
backup import.

## PWA

- `public/manifest.json`: name "Idea Vortex", standalone display, black theme
  and background, icons at 180/192/512 px plus a maskable 512 px icon.
- The service worker (`src/sw-template.js`) is generated at build time with
  every hashed asset precached, so the app works fully offline after the first
  load. Pages are network-first with a cached fallback; assets are cache-first.
- An **Install app** button appears when the browser offers installation
  (Chrome, Edge, Android). On iPhone/iPad Safari the button explains
  *Share → Add to Home Screen* instead.
- iOS: `apple-touch-icon` (180 px), `apple-mobile-web-app-capable`, title, and
  a `black-translucent` status bar for a fullscreen black look. All fixed UI
  uses `env(safe-area-inset-*)` padding for the notch and home indicator, and
  the input bar stays above the on-screen keyboard.

## Layout

```
src/
  main.js          renderer, post-processing, state machine, transitions
  tornado.js       GPU streak tornado
  comets.js        stored ideas orbiting inside the funnel
  flight.js        fly-in animation for a newly dropped idea
  funnel.js        shared funnel math + palette (GLSL and JS)
  wormhole.js      tunnel, speed lines, fork portals
  space.js         starfield behind the Ideas/Vault screens
  ideas.js         ideas store
  db.js            IndexedDB layer (with in-memory fallback)
  ui/              shared DOM helpers, Ideas screen
  vault/           crypto, encrypted store, markdown renderer, Vault screen
  sound.js         optional synthesized sound (off by default)
  pwa.js           service worker registration + install button
```
