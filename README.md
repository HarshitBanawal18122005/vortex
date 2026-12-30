# Vortex

Drop ideas into a neon 3D tornado whose colours never stop changing, dive through a wormhole, and land in your
**Ideas** space, your **Vocabulary Vault** or your encrypted **Learning Vault**. Vite + vanilla JS + Three.js,
offline-first PWA, everything stored on-device in IndexedDB.

```bash
npm install
npm run dev        # http://localhost:5173 (also on your LAN via --host)
npm run build      # production build in dist/
npm run preview    # serve dist/ at http://localhost:4173 (service worker active)
npm run build:pages # build into app/, which GitHub Pages serves at /vortex/app/
```

Frame counter: press **F** (desktop) or tap the VORTEX logo three times
(phone). Debug URL flags: `?fps` (counter on at start), `?q=0..5` (fix the
quality level), `?dpr=1` (fix resolution), `?n=8000` (streak count), `?nobloom`.

## Screens

1. **Tornado (home)**: GPU streak tornado. Type an idea and press Enter: the text
   flies in as a glowing streak and becomes a comet orbiting inside the funnel.
   The tornado grows slightly brighter and larger as ideas accumulate.
   Cursor / finger: streaks are pushed away around it (~120 px) and spring back;
   fast moves drag a swirl through the funnel; a click / tap sends a shockwave
   (a bright ring ripples out, streaks scatter and reform); resting on the base
   spins the tornado a little faster and brightens it.
   The base is thick and turns around an invisible black ball, with a tilted
   ring of streaks and twinkling sparkles beside it.
2. **Wormhole**: *Enter* (~2.5 s, no flash or blank frame): the vortex spins up,
   the camera swoops over the mouth and plunges down the funnel, the walls
   stream past as speed lines (motion blur from the camera's velocity), with a
   little shake and a widening FOV; the black ball fills the view like a black
   hole and a tunnel of fine streaks, in the tornado's current colours, opens
   inside it (both scenes render during the cross-fade). It forks into three portals:
   **Ideas** (cyan), **Vocabulary Vault** (green) and **Learning Vault** (amber), in a
   row or, on a portrait phone, a triangle. Tap a portal or label, or use ←/↓/→
   (or 1/3/2). Esc goes back.
3. **Ideas**: floating glowing cards, colour-matched to their orbit in the
   tornado. Search, pinned first, tap to edit title/notes, pin, delete.
4. **Learning Vault**: passcode lock with ring-unlock animation; entries with
   title, Markdown notes, tags, date and links; search, tag filter, list or
   weekly timeline; encrypted `.vault` backup export/import; change passcode.

5. **Brain map** (graph button in the Ideas or Vault top bar, or **M**): the
   cards recede while the camera flies in; every entry is a glowing node (ideas
   cyan, learnings amber, size grows with its number of connections) and every
   connection a glowing thread with light pulses travelling along it. Nodes
   float gently and the force-directed layout settles in a Web Worker.
   Hover a node: its connections light up and everything else dims. Click / tap
   a node to open its card over the map. Drag to rotate, scroll or pinch to
   zoom, *Find in map* flies the camera to a node. Esc / back returns to the cards.

Back (button, Esc, or the Android/browser back gesture) flies out through the
tunnel to the tornado.

6. **Vocabulary Vault**: English and Russian words with meaning, example, your own
   sentence and how to say it. Typing a word looks it up (typing Cyrillic switches to
   Russian); everything it fills in can be edited. Search, filter by language or
   *Still learning*, tap a card to flip it, *Listen* to hear it.
   **Practice**: up to 10 words a day. *Knew it* brings a word back after 1, 3, 7, 14
   and 30 days; *Forgot* shows it once more and starts it over tomorrow. The portal's
   label shows how many words are waiting.
   Words are plain records in their own IndexedDB database (`vortex-words`). Meanings
   come from Wiktionary (CC BY-SA 4.0) via [FreeDictionaryAPI.com](https://freedictionaryapi.com);
   only the word itself is sent. Everything else works offline.

## Connections

- Every idea and learning card has a **Connected to** section: *Connect* opens a
  search / select list (tap entries to link or unlink) with an optional label
  (*related, inspired by, uses, builds on, part of* or your own).
- Typing `[[` in notes opens an autocomplete; picking an entry inserts
  `[[Title]]` and links it. In vault notes the preview renders `[[Title]]` as a
  link that opens that entry.
- Links are two-way: both cards list each other (a label shows `←` on the far
  end); click a row to jump to it, click the label to edit it, × to unlink.
- **Security**: idea ↔ idea links are stored like ideas (plain IndexedDB store
  `links`). Any link that touches a learning is stored **inside the vault**,
  encrypted like an entry (`vaultLinks`: `{ id, iv, ct }`, both endpoints and
  the label inside `ct`), and exists in memory only while the vault is
  unlocked. Locked, learnings and their threads vanish from the cards and the
  map. Idea notes are plain text, so their `[[` autocomplete offers ideas
  only: a learning's title is never written outside the vault (link learnings
  from an idea with *Connect*, which is encrypted). Encrypted links are
  included in `.vault` backups and re-encrypted on passcode change.
- Performance: one InstancedMesh for all nodes, one geometry for all threads,
  one Points draw for the pulses; node positions live in a float texture, so
  layout updates never rewrite the thread buffers. The Barnes-Hut layout runs
  in a worker and stops when it has settled. `?graph=1500` shows a synthetic
  1,500-node map (not saved) to check the frame rate.

## Rendering

- Every tornado particle is a tapered, hair-thin ribbon of 12 segments,
  computed entirely in the vertex shader (`src/tornado.js`); 24k streaks on a
  laptop, 12k on a phone. Kinds: fibres (with subtle bundles), mouth rim, base ring.
- Living colours (`src/colors.js`): six looks of five hues, 8 seconds each, in a
  48-second loop. A change starts at the mouth and flows down to the base; hues
  only move forward round the colour wheel, so blends never turn muddy.
- Interaction is also done in the vertex shader: the pointer position, the
  repulsion spring, the last 4 wake points (position + decaying velocity) and
  2 shockwaves (centre, age) are uniforms (`src/interact.js` keeps them up to
  date in O(1) per frame). When nothing is happening the shader skips it.
- `UnrealBloomPass` (strength 1.1, threshold 0.35, radius 0 with explicit
  per-mip weights) keeps single fibres crisp while dense areas glow; a
  black-level pass keeps the background pure `#000`. Bloom strength is eased
  down during the dive so the frame never blows out.
- No frame cap: `requestAnimationFrame` runs at the display's refresh rate
  (120/144 Hz included). No per-particle JS and no allocations in the frame loop.
- Adaptive quality (6 levels: streak count, pixel ratio, bloom resolution):
  under ~57 fps (60 Hz screen) for a second, step down; with visible headroom
  on a fast screen, or after a long stable spell at full refresh, step back up.
  A step up that fails is not retried for a while (the wait doubles each time).
  Particles are shuffled in the buffer, so drawing fewer keeps the same mix,
  and brightness is compensated.

## Learning Vault security

| What | How |
| --- | --- |
| Key derivation | PBKDF2-HMAC-SHA-256, **600,000** iterations, random 16-byte salt per vault |
| Encryption | **AES-256-GCM**, fresh random 96-bit IV for every write |
| Integrity | GCM auth tag; the record id is bound as additional authenticated data |
| Key handling | `CryptoKey` is created **non-extractable** and kept in memory only |
| Never stored | the passcode, the key, or any plaintext |
| At rest (IndexedDB) | `vault`: `{ id, iv, ct }` only (title, notes, tags, date, links, timestamps are all inside `ct`). `vaultLinks`: `{ id, iv, ct }` connections involving a learning. `vaultMeta`: KDF params + salt + an encrypted verifier |
| Passcode check | decrypting the verifier; a wrong passcode fails GCM authentication |
| Guessing | PBKDF2 cost plus an increasing delay after 3 wrong attempts (2 s → 60 s) |
| Auto-lock | after **5 minutes** without any interaction in the app (learnings can also be open over the Ideas space or the brain map), and on demand. Locking drops the key and every decrypted entry from memory and the DOM |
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

- `public/manifest.json`: name "Vortex", standalone display, black theme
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
  tornado.js       GPU streak tornado (incl. pointer field, motion blur)
  interact.js      pointer / touch state -> tornado uniforms
  comets.js        stored ideas orbiting inside the funnel
  flight.js        fly-in animation for a newly dropped idea
  funnel.js        shared funnel math + palette (GLSL and JS)
  colors.js        the colour loop
  sparkles.js      twinkling stars around the base
  wormhole.js      streak tunnel, fork portals
  space.js         starfield behind the Ideas/Vault screens
  ideas.js         ideas store
  words.js         vocabulary store and practice schedule
  dictionary.js    online word lookup
  links.js         connections (plain idea links + encrypted vault links)
  nav.js           open any entry's card from anywhere
  map/             brain map: renderer, force layout (+ worker), view / controls
  db.js            IndexedDB layer (with in-memory fallback)
  ui/              shared DOM helpers, Ideas and Vocabulary screens, linking UI (connect.js)
  vault/           crypto, encrypted store, markdown renderer, Vault screen
  sound.js         optional synthesized sound (off by default)
  pwa.js           service worker registration + install button
```
