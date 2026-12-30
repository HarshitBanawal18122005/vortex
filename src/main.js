import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { Tornado } from './tornado.js';
import { Comets } from './comets.js';
import { Flight } from './flight.js';
import { Wormhole, PORTALS, PORTAL_Z } from './wormhole.js';
import { Space } from './space.js';
import { Dust } from './dust.js';
import { Sparkles } from './sparkles.js';
import { BOTTOM, HEIGHT, T_BALL, funnelCenter, mouth } from './funnel.js';
import { Interaction } from './interact.js';
import { loadIdeas, addIdea, allIdeas, onIdeasChange } from './ideas.js';
import { createIdeasScreen } from './ui/ideas.js';
import { createVaultScreen } from './vault/ui.js';
import { createWordsScreen } from './ui/words.js';
import { loadWords, onWordsChange, todaysWords } from './words.js';
import { createMapView, MAP_FOV } from './map/view.js';
import { loadLinks } from './links.js';
import { anyEditorOpen, closeEditors } from './nav.js';
import { isPickerOpen, closePicker } from './ui/connect.js';
import { icon, toast } from './ui/common.js';
import { sound } from './sound.js';
import { setupPWA } from './pwa.js';
import { updateColors, setPhase } from './colors.js';
import './style.css';

const params = new URLSearchParams(location.search);
const isMobile = matchMedia('(pointer: coarse)').matches || Math.min(screen.width, screen.height) < 700;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s) => document.querySelector(s);
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const easeIn = (x) => Math.min(1, Math.max(0, x)) ** 2.2;
const easeOut = (x) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = THREE.MathUtils.smoothstep;
const lerp = THREE.MathUtils.lerp;

// ============================================================ renderer
const canvas = $('#scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false });
renderer.setClearColor(0x000000, 1);
renderer.toneMapping = THREE.NoToneMapping;

const maxDpr = isMobile ? 1.5 : 2;
const baseDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
let dpr = Number(params.get('dpr')) || baseDpr;
const fixedDpr = params.has('dpr');

// two cameras: one flies around the tornado, one sits in the wormhole / space.
// During transitions both scenes are rendered, each with its own camera.
const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 200);
const vcam = new THREE.PerspectiveCamera(78, 1, 0.05, 200);
const labelCam = new THREE.PerspectiveCamera(62, 1, 0.05, 200);   // the fork's resting view, for labels

// ---- scenes: the vortex, and the "void" (wormhole + idea space share it)
const vortexScene = new THREE.Scene();
const voidScene = new THREE.Scene();

const tornado = new Tornado({ count: Number(params.get('n')) || (isMobile ? 12000 : 24000) });
const comets = new Comets();
vortexScene.add(tornado.group);
// Small point sprites (idea comets, fly-ins, dust) are drawn AFTER the bloom:
// bloom turns tiny bright points into square blocks (one texel in its
// low-res mips, upscaled). Their own soft-glow texture gives them the glow.
const overlayScene = new THREE.Scene();
const overlayGroup = new THREE.Group();      // mirrors tornado.group's transform
const sparkles = new Sparkles({ count: isMobile ? 190 : 320 });
overlayGroup.add(comets.points, sparkles.points);
overlayScene.add(overlayGroup);
const dust = new Dust({ count: isMobile ? 350 : 600 });
overlayScene.add(dust.points);

const wormhole = new Wormhole({ count: isMobile ? 6000 : 11000 });
const space = new Space({ count: isMobile ? 1500 : 2500 });
voidScene.add(space.group, wormhole.group);

// ---- post: both scenes (cross-fades render both), bloom, overlay sprites, black level
const composer = new EffectComposer(renderer);
const vortexPass = new RenderPass(vortexScene, camera);
const voidPass = new RenderPass(voidScene, vcam);
voidPass.clear = false;
voidPass.enabled = false;
composer.addPass(vortexPass);
composer.addPass(voidPass);
// radius 0 + explicit per-mip weights: a tight glow on every streak without
// the wide-mip haze that would grey out the black background
// threshold 0.35: hair-thin fibres stay crisp, only dense/hot areas (edges, tip, rim) glow
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 1.1, 0, 0.35);
bloom.compositeMaterial.uniforms.bloomFactors.value = [1.0, 0.5, 0.2, 0.06, 0.0];
// bloom resolution is a quality knob (UnrealBloomPass always uses half the frame)
let bloomQ = 0.5;
const bloomSetSize = bloom.setSize.bind(bloom);
bloom.setSize = (w, h) => bloomSetSize(Math.max(4, Math.round(w * bloomQ * 2)), Math.max(4, Math.round(h * bloomQ * 2)));
// three's blur kernels stop at one sigma, which is nearly a box: at low resolution every
// small light turned into a square. Kernels that really fall to zero stay round.
[7, 9, 11, 13, 15].forEach((size, i) => {
  const m = bloom.getSeperableBlurMaterial(size);
  const sigma = size / 2.6;
  m.uniforms.gaussianCoefficients.value = Array.from({ length: size }, (_, j) => Math.exp(-0.5 * (j / sigma) ** 2));
  bloom.separableBlurMaterials[i].dispose();
  bloom.separableBlurMaterials[i] = m;
});
const BLOOM = 1.1;
if (!params.has('nobloom')) composer.addPass(bloom);
const overlayPass = new RenderPass(overlayScene, camera);
overlayPass.clear = false;
composer.addPass(overlayPass);
// the brain map also draws after the bloom, with its own soft glow
const mapScene = new THREE.Scene();
const mapPass = new RenderPass(mapScene, vcam);
mapPass.clear = false;
mapPass.enabled = false;
composer.addPass(mapPass);
composer.addPass(new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uFloor: { value: 0.03 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; uniform float uFloor; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(max(c.rgb - uFloor, 0.0) / (1.0 - uFloor), 1.0); }',
}));
composer.addPass(new OutputPass());

// ============================================================ sizing
const labelX = PORTALS.map(() => NaN), labelY = PORTALS.map(() => NaN);   // fork label positions last written
let baseDist = 14;
let pxPerUnit = 800;
const HOME_FOV = 36;   // narrow lens: less perspective ballooning of the wide mouth
let fov = HOME_FOV;
let vFovNow = 78;
let vPxPerUnit = 500;
function setFov(f) {
  if (Math.abs(f - camera.fov) < 1e-4 && fov === f) return;
  fov = f;
  camera.fov = f;
  camera.updateProjectionMatrix();
  const h = window.innerHeight * dpr;
  pxPerUnit = h / (2 * Math.tan(THREE.MathUtils.degToRad(f) / 2));
  tornado.setViewport(window.innerWidth * dpr, h, dpr);
}
function setVoidFov(f) {
  if (Math.abs(f - vcam.fov) < 1e-4) return;
  vFovNow = f;
  vcam.fov = f;
  vcam.updateProjectionMatrix();
  vPxPerUnit = (window.innerHeight * dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(f) / 2));
}
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);
  composer.setPixelRatio(dpr);
  composer.setSize(w, h);
  bloom.resolution.set(Math.round(w * dpr * 0.5), Math.round(h * dpr * 0.5));
  camera.aspect = w / h;
  vcam.aspect = w / h;
  vcam.updateProjectionMatrix();
  labelCam.aspect = w / h;
  labelCam.updateProjectionMatrix();
  labelX.fill(NaN);
  vPxPerUnit = (h * dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(vcam.fov) / 2));
  const vFov = THREE.MathUtils.degToRad(HOME_FOV);
  // the whole funnel fills the height: tip just above the input, mouth at the top edge
  const visH = 19;
  baseDist = visH / 2 / Math.tan(vFov / 2);
  // mouth width follows the screen: ~75% of the width on desktop, overflowing on phones
  const visW = visH * camera.aspect;
  const k = THREE.MathUtils.smoothstep(camera.aspect, 0.6, 1.3);
  const R = THREE.MathUtils.clamp(visW * THREE.MathUtils.lerp(0.62, 0.38, k), 3.6, 10);
  mouth.value = R - 0.34;
  const f0 = fov;
  fov = -1;            // force the viewport refresh
  setFov(f0);
  wormhole.layout(vcam);
  wormhole.setViewport(w * dpr, h * dpr, dpr);
}
window.addEventListener('resize', resize);
resize();

// ============================================================ pointer
const pointer = { x: 0, y: 0, tx: 0, ty: 0, ndc: new THREE.Vector2() };
const interaction = new Interaction(tornado.uniforms);
window.addEventListener('pointermove', (e) => {
  pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  pointer.ndc.set(pointer.tx, -pointer.ty);
  if (e.pointerType !== 'touch' || interaction.touching) {
    interaction.move(e.clientX, e.clientY);
    interaction.enter();
  }
}, { passive: true });
window.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch') { interaction.touching = true; interaction.leave(); }
  interaction.move(e.clientX, e.clientY);
  interaction.enter();
  // tap / click on the tornado itself (not on the UI) sends a shockwave
  if (e.target === canvas && mode === 'home') {
    interaction.shock(e.clientX, e.clientY);
    tornado.flash(0.25);
    sound.tap();
  }
}, { passive: true });
const endTouch = (e) => { if (e.pointerType === 'touch') { interaction.touching = false; interaction.leave(); } };
window.addEventListener('pointerup', endTouch, { passive: true });
window.addEventListener('pointercancel', endTouch, { passive: true });
document.documentElement.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') interaction.leave(); });
window.addEventListener('blur', () => { interaction.touching = false; interaction.leave(); });

// ============================================================ UI
const homeEl = $('#home');
const dropForm = $('#drop');
const dropInput = $('#drop-input');
const enterBtn = $('#enter');
const enterCount = $('#enter-count');
const forkEl = $('#fork');
const forkBtns = PORTALS.map((p) => {
  const b = document.createElement('button');
  b.className = `fork-btn ${p.key}`;
  b.type = 'button';
  b.textContent = p.label;
  b.addEventListener('click', () => choose(p.key));
  b.addEventListener('pointerenter', () => { portalHover = p.key; });
  b.addEventListener('pointerleave', () => { portalHover = null; });
  forkEl.append(b);
  return b;
});

const ideasScreen = createIdeasScreen({ onBack: () => goHome(), onMap: () => enterMap() });
const vaultScreen = createVaultScreen({ onBack: () => goHome(), onMap: () => enterMap() });
const mapView = createMapView({ canvas, camera: vcam, onBack: () => exitMap() });
const wordsScreen = createWordsScreen({ onBack: () => goHome() });
const screens = { ideas: ideasScreen, vault: vaultScreen, words: wordsScreen };
mapScene.add(mapView.group);
document.body.append(ideasScreen.el, vaultScreen.el, wordsScreen.el, mapView.el);
// the Vocabulary Vault's label counts the words waiting for practice today
const dueBadge = document.createElement('span');
dueBadge.className = 'badge';
forkBtns[PORTALS.findIndex((p) => p.key === 'words')].append(dueBadge);
function showDue() {
  const n = todaysWords().length;
  dueBadge.textContent = n ? String(n) : '';
  dueBadge.hidden = !n;
}
onWordsChange(showDue);
if (params.has('graph')) mapView.setDemo(Math.min(20000, Number(params.get('graph')) || 1200));

// sound toggle
const soundBtn = $('#sound');
function renderSoundBtn() {
  soundBtn.replaceChildren(icon(sound.enabled ? 'sound' : 'mute'));
  soundBtn.setAttribute('aria-pressed', String(sound.enabled));
  soundBtn.setAttribute('aria-label', sound.enabled ? 'Sound on' : 'Sound off');
}
soundBtn.addEventListener('click', () => { sound.enabled = !sound.enabled; renderSoundBtn(); sound.tap(); });
renderSoundBtn();

// keep the input bar above the on-screen keyboard (iOS overlays it)
if (window.visualViewport) {
  const vv = window.visualViewport;
  const kb = () => {
    const off = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
    document.documentElement.style.setProperty('--kb', `${off}px`);
  };
  vv.addEventListener('resize', kb);
  vv.addEventListener('scroll', kb);
}

// ============================================================ ideas -> comets
const births = new Map();       // idea id -> birth time (1e8 while flying in)
let cometIds = '';
const flights = [];
let time = 0;

function syncComets(force = false) {
  const list = allIdeas();
  const ids = list.map((i) => i.id).join(',');
  if (ids !== cometIds || force) {
    cometIds = ids;
    comets.setIdeas(list, births);
  }
  const n = list.length;
  tornado.setGrow(Math.min(1, Math.log1p(n) / Math.log1p(60)));
  enterCount.textContent = n ? String(n) : '';
  enterCount.hidden = !n;
}
onIdeasChange(() => syncComets());

const tmpV = new THREE.Vector3();
const tmpTarget = new THREE.Vector3();
const raycaster = new THREE.Raycaster();

dropForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = dropInput.value.trim();
  if (!text || mode !== 'home') return;
  dropInput.value = '';
  let idea;
  try {
    idea = await addIdea(text);
  } catch (err) {
    console.error(err);
    toast('Could not save that idea', 'error');
    return;
  }
  births.set(idea.id, 1e8);          // hidden until the fly-in lands (finite: Infinity -> NaN on the GPU)
  syncComets(true);

  // start point: just above the input, a few units in front of the camera
  const r = dropInput.getBoundingClientRect();
  const ndc = new THREE.Vector2(((r.left + r.width / 2) / innerWidth) * 2 - 1, -(((r.top - 110) / innerHeight) * 2 - 1));
  raycaster.setFromCamera(ndc, camera);
  const start = raycaster.ray.at(6.5, tmpV.clone());
  overlayGroup.worldToLocal(start);

  const f = new Flight({
    idea,
    start,
    onLand: (i) => {
      births.delete(i.id);
      comets.setBirth(i.id, time);
      tornado.flash(0.45);
      sound.land();
    },
  });
  overlayGroup.add(f.group);
  flights.push(f);
  sound.whoosh();
  dropInput.focus({ preventScroll: true });
});

function finishFlights() {
  for (const f of flights) { f.finish(); f.dispose(); }
  flights.length = 0;
}

// ============================================================ state machine
//  home -> dive -> tunnel -> fork -> steer -> ideas|words|vault -> back -> emerge -> home
//  ideas|vault -> mapIn -> map -> mapOut -> ideas|vault
let mode = 'home';
let mt = 0;                 // time in current mode
let chosen = null;
let portalHover = null;
const steerFrom = new THREE.Vector3();
const TUNNEL = 1.3, STEER = 1.1, BACK = 0.9, EMERGE = 2.3, MAP_IN = 1.6, MAP_OUT = 1.0;
let mapFrom = 'ideas';
let mapPending = false;

const homePos = new THREE.Vector3();
const homeLook = new THREE.Vector3(0.45, -2.6, 0);
const tipWorld = new THREE.Vector3();
const lookTmp = new THREE.Vector3();
const tmpDir = new THREE.Vector3();
const pathA = new THREE.Vector3();
const pathCtrl = new THREE.Vector3();
const camPrev = new THREE.Vector3();
const camVel = new THREE.Vector3();
const camInst = new THREE.Vector3();
const tipNdc = new THREE.Vector3();
const STABLE_MODES = new Set(['home', 'tunnel', 'fork', 'ideas', 'vault', 'words', 'map']);
let settleTimer = 1;        // adaptive quality ignores the first moments of a mode
let tipHover = 0;
let rollEnd = 0;

function setMode(m) {
  mode = m;
  mt = 0;
  settleTimer = 0.8;
  document.body.dataset.mode = m;
}

/** The middle of the black ball at the base. */
function tipPosition(out) {
  funnelCenter(T_BALL, time, out);
  out.y = BOTTOM + HEIGHT * T_BALL;
  return tornado.group.localToWorld(out);
}

function homePose() {
  const bob = Math.sin(time * 0.3) * 0.15;
  const lookY = -0.6;
  homeLook.set(0.08 * mouth.value, lookY, 0);
  homePos.set(homeLook.x + pointer.x * 1.2, lookY + 1.4 + bob - pointer.y * 0.8, baseDist);
}

// ============================================================ the dive
// One camera path, flown forwards by the dive and backwards by the emerge:
//   0.12-1.05 s  swoop up and over the mouth, tipping the view down the funnel
//   1.05-2.5  s  plunge down the curved axis, accelerating toward the tip;
//                the walls stream past and motion blur stretches them into speed lines
// The last ~0.7 s render both scenes: the tornado fades while the wormhole opens
// from its far end (screen centre) outward, so the tip's light becomes the tunnel.
const DIVE = 2.5;
const SEG1_START = 0.12, SEG1_END = 1.05;
const T_ENTRY = 1.22, T_END = 0.33;     // axis heights: above the mouth -> just above the black ball
const CREST_V = 0.12;                   // slow crest over the mouth before the plunge
const pose = { fov: HOME_FOV, shake: 0, roll: 0, blur: 0, gain: 1 };

function axisPoint(t, out) {
  funnelCenter(Math.max(0, t), time, out);
  out.y = BOTTOM + HEIGHT * t;
  return tornado.group.localToWorld(out);
}

/** Puts the vortex camera at time tau (0..DIVE) of the dive; look target in lookTmp. */
function divePose(tau) {
  homePose();
  axisPoint(T_ENTRY, pathA);
  const T1 = SEG1_END - SEG1_START, T2 = DIVE - SEG1_END;
  if (tau < SEG1_END) {
    const x = clamp01((tau - SEG1_START) / T1);
    // hermite: starts at rest, arrives with a small velocity (the crest)
    const s = x * x * (3 - 2 * x) + CREST_V * (x * x * x - x * x);
    pathCtrl.set(lerp(homePos.x, pathA.x, 0.5), pathA.y + 3.5, lerp(homePos.z, pathA.z, 0.7));
    const a = (1 - s) * (1 - s), b = 2 * (1 - s) * s, c = s * s;
    camera.position.set(
      a * homePos.x + b * pathCtrl.x + c * pathA.x,
      a * homePos.y + b * pathCtrl.y + c * pathA.y,
      a * homePos.z + b * pathCtrl.z + c * pathA.z
    );
    axisPoint(T_ENTRY - 0.3, lookTmp);
    lookTmp.lerpVectors(homeLook, lookTmp, ease(x));
    pose.fov = lerp(HOME_FOV, 52, ease(x));
    pose.shake = 0.0015 * Math.sin(Math.PI * x);
    pose.roll = 0;
    pose.blur = 0;
  } else {
    const x = clamp01((tau - SEG1_END) / T2);
    // leave the crest at its speed, then accelerate
    const L1 = homePos.distanceTo(pathA) * 1.15;
    const L2 = (T_ENTRY - T_END) * HEIGHT * 1.08;
    const v0 = clamp01(((CREST_V * L1) / T1) * (T2 / L2));
    const s = v0 * x + (1 - v0) * x * x * (0.6 + 0.4 * x);
    const t = lerp(T_ENTRY, T_END, s);
    axisPoint(t, camera.position);
    axisPoint(t - 0.28, lookTmp);
    lookTmp.lerp(tipPosition(pathCtrl), smooth(x, 0.05, 0.5));      // the black ball moves to the centre of the view
    pose.fov = lerp(52, 88, x * x);                 // widens with speed
    pose.shake = 0.0015 + 0.009 * x * x;            // and shakes a little
    pose.roll = 1.1 * x ** 2.5;                     // caught by the spin
    pose.blur = 0.1 * smooth(x, 0.1, 0.6);          // speed lines
    // inside the wide upper funnel the walls are seen edge-on and sparse: lift
    // them; near the dense tip they need no help
    pose.gain = 1 + 2.2 * smooth(tau, SEG1_END - 0.2, SEG1_END + 0.5) * smooth(t, 0.12, 0.55);
  }
  if (tau < SEG1_END) pose.gain = 1 + 2.2 * smooth(tau, SEG1_END - 0.2, SEG1_END + 0.5);
}

function applyCameraPose() {
  // pitch smoothly from looking ahead to looking straight down the funnel
  tmpDir.subVectors(lookTmp, camera.position).normalize();
  const w = smooth(-tmpDir.y, 0.35, 0.97);
  camera.up.set(0, 1 - w, -w).normalize();
  camera.lookAt(lookTmp);
  if (pose.roll) camera.rotateZ(pose.roll);
  if (pose.shake) {
    camera.rotateX(pose.shake * (Math.sin(time * 37.1) * 0.6 + Math.sin(time * 23.7 + 1.3) * 0.4));
    camera.rotateY(pose.shake * (Math.sin(time * 31.3 + 2.1) * 0.6 + Math.sin(time * 19.9) * 0.4));
  }
  setFov(pose.fov);
}

function showVoid() {
  if (wormhole.group.visible) return;
  wormhole.group.visible = true;
  wormhole.fork = 0;
  wormhole.speed = wormhole.targetSpeed = 48;
  space.fade = 0;
  vcam.position.set(0, 0, 0);
}

enterBtn.addEventListener('click', () => startDive());
function startDive() {
  if (mode !== 'home') return;
  finishFlights();
  dropInput.blur();
  setMode('dive');
  sound.dive();
}

function choose(key) {
  if (mode !== 'fork' && mode !== 'tunnel') return;
  chosen = wormhole.portals.find((p) => p.key === key);
  steerFrom.copy(vcam.position);
  setMode('steer');
  sound.portal();
}

function goHome() {
  if (screens[mode]) screens[mode].hide();
  else if (mode !== 'fork' && mode !== 'tunnel') return;
  setMode('back');
  sound.dive();
  if (history.state?.iv) history.back();
}

// ---- brain map: a fly-in from the cards view, and back out to it
async function enterMap() {
  if ((mode !== 'ideas' && mode !== 'vault') || mapPending) return;
  mapPending = true;
  mapFrom = mode;
  closePicker();
  closeEditors();
  if (mode === 'ideas') ideasScreen.hide(); else vaultScreen.hide();
  history.pushState({ iv: 'map' }, '');
  sound.portal();
  setMode('mapIn');
  await mapView.enter();
  mapPending = false;
  mt = 0;
}

function exitMap(fromHistory = false) {
  if (mode !== 'map' && mode !== 'mapIn') return;
  closePicker();
  closeEditors();
  mapView.beginExit();
  setMode('mapOut');
  sound.dive();
  if (!fromHistory && history.state?.iv === 'map') history.back();
}

// Android back button / browser back: leave the map / the space instead of the app
window.addEventListener('popstate', () => {
  if (mode === 'map' || mode === 'mapIn') exitMap(true);
  else if (screens[mode]) goHome();
});

window.addEventListener('keydown', (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
  if (e.key === 'Escape') {
    if (isPickerOpen()) return;                       // the picker closes itself
    if (anyEditorOpen()) { closeEditors(); return; }
    if (mode === 'map' || mode === 'mapIn') { if (!typing) exitMap(); else document.activeElement.blur(); return; }
    if (mode === 'ideas' && ideasScreen.editing) ideasScreen.closeEditor();
    else if (mode === 'vault' && vaultScreen.editing) vaultScreen.closeEditor();
    else if (screens[mode] || mode === 'fork' || mode === 'tunnel') goHome();
    else if (mode === 'home' && typing) dropInput.blur();
    return;
  }
  if (!typing && (e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey) {
    toggleFps();
    return;
  }
  if (!typing && (e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey && !e.altKey && !anyEditorOpen() && !isPickerOpen() && !document.querySelector('.dialog-wrap')) {
    if (mode === 'ideas' || mode === 'vault') enterMap();
    else if (mode === 'map') exitMap();
    return;
  }
  if (mode === 'fork' || mode === 'tunnel') {
    if (e.key === 'ArrowLeft' || e.key === '1') choose('ideas');
    if (e.key === 'ArrowRight' || e.key === '2') choose('vault');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === '3') choose('words');
  }
});

const clickNdc = new THREE.Vector2();
canvas.addEventListener('click', (e) => {
  if (mode !== 'fork') return;
  clickNdc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  const key = wormhole.pick(clickNdc, vcam);
  if (key) choose(key);
});

function arrive(key) {
  history.pushState({ iv: key }, '');
  showScreen(key);
}
function showScreen(key) {
  setMode(key);
  screens[key].show();
}

let showVortex = true;
let showVoidScene = false;
const labelHalfW = PORTALS.map(() => 0);
let forkShown = false;

function update(dt) {
  mt += dt;
  settleTimer -= dt;
  pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 2);
  pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 2);
  interaction.enabled = mode === 'home';
  let hoverTarget = 0;

  switch (mode) {
    case 'home': {
      homePose();
      camera.up.set(0, 1, 0);
      camera.position.copy(homePos);
      camera.lookAt(homeLook);
      setFov(HOME_FOV);
      pose.blur = 0;
      pose.gain = 1;
      tornado.fade = 1;
      bloom.strength = BLOOM;
      showVortex = true; showVoidScene = false;
      // pointer near the tip: spin a little faster, core glows brighter
      tipPosition(tipWorld);
      tipNdc.copy(tipWorld).project(camera);
      const d = Math.hypot(interaction.sx - (tipNdc.x * innerWidth) / 2, interaction.sy - (tipNdc.y * innerHeight) / 2);
      hoverTarget = interaction.present ? 1 - smooth(d, 60, 220) : 0;
      tornado.targetSpin = 1 + 0.6 * tipHover;
      break;
    }
    case 'dive': {
      tornado.targetSpin = 1 + 5 * smooth(mt, 0, 1.3);
      divePose(mt);
      applyCameraPose();
      // cross-fade: both scenes render, the wormhole opens out of the tip's light
      showVortex = true;
      if (mt > DIVE - 0.8) { showVoid(); showVoidScene = true; }
      tornado.fade = 1 - smooth(mt, DIVE - 0.32, DIVE);
      wormhole.fade = smooth(mt, DIVE - 0.62, DIVE - 0.12);        // the tunnel opens inside the black
      wormhole.open = 0.9 * smooth(mt, DIVE - 0.62, DIVE);
      wormhole.range = 0.34;                                       // the hot colours around the tip
      vcam.position.set(0, 0, 0);
      vcam.rotation.set(0, 0, pose.roll);
      setVoidFov(pose.fov);
      bloom.strength = BLOOM * (1 - 0.3 * smooth(mt, 1.4, 2.3));   // capped as the frame fills
      if (mt >= DIVE) {
        rollEnd = pose.roll;
        tornado.fade = 0;
        showVortex = false;
        setMode('tunnel');
      }
      break;
    }
    case 'tunnel': {
      const k = mt / TUNNEL;
      const settle = ease(k);
      showVortex = false; showVoidScene = true;
      wormhole.fade = 1;
      wormhole.open = Math.min(1, wormhole.open + dt * 1.3);
      wormhole.range = lerp(0.34, 1, smooth(mt, 0, 0.9));          // then the whole palette opens up
      if (mt > 0.5) wormhole.targetSpeed = 5;
      wormhole.fork = smooth(k, 0.45, 1.0);
      bloom.strength = BLOOM * (0.7 + 0.3 * settle);
      // shake fades out, the roll unwinds, the FOV eases back
      const sh = 0.009 * (1 - settle);
      vcam.position.set(Math.sin(time * 1.3) * 0.05, Math.cos(time * 1.1) * 0.05, 0);
      vcam.rotation.set(sh * Math.sin(time * 37.1), sh * Math.sin(time * 31.3 + 2.1), rollEnd * (1 - settle) + Math.sin(mt * 0.8) * 0.08 * settle);
      setVoidFov(lerp(88, 62, settle));
      if (k >= 1) setMode('fork');
      break;
    }
    case 'fork': {
      // drift gently, highlight the portal under the pointer
      showVortex = false; showVoidScene = true;
      bloom.strength = BLOOM;
      // (no idle camera roll: the labels then only move when the pointer does)
      vcam.position.set(pointer.x * 0.25, -pointer.y * 0.18, 0);
      vcam.rotation.set(0, 0, 0);
      setVoidFov(62);
      const hoverKey = portalHover || (isMobile ? null : wormhole.pick(pointer.ndc, vcam));
      canvas.style.cursor = hoverKey ? 'pointer' : '';
      for (let i = 0; i < wormhole.portals.length; i++) {
        const p = wormhole.portals[i];
        p.targetHover = p.key === hoverKey ? 1 : 0;
      }
      break;
    }
    case 'steer': {
      // fly into the chosen portal; its glow gives way to open space (no flash)
      const k = mt / STEER;
      const s = ease(Math.min(1, k * 1.3));
      vcam.position.set(lerp(steerFrom.x, chosen.mesh.position.x, s), lerp(steerFrom.y, chosen.mesh.position.y, s), lerp(0, PORTAL_Z + 0.6, easeIn(k)));
      vcam.rotation.set(0, 0, 0);
      space.group.position.copy(vcam.position);
      setVoidFov(62 + 18 * Math.sin(Math.PI * Math.min(1, k)));
      wormhole.targetSpeed = 30;
      for (let i = 0; i < wormhole.portals.length; i++) {
        const p = wormhole.portals[i];
        p.targetHover = p === chosen ? 1 : 0;
        p.alpha = p === chosen ? 1 - smooth(k, 0.72, 1.0) : 1 - smooth(k, 0, 0.45);
      }
      wormhole.fade = 1 - smooth(k, 0.45, 1.0);
      space.fade = smooth(k, 0.35, 1.0) * (chosen.key === 'ideas' ? 1 : 0.55);
      if (k >= 1) {
        wormhole.group.visible = false;
        wormhole.fade = 0;
        for (let i = 0; i < wormhole.portals.length; i++) wormhole.portals[i].alpha = 1;
        vcam.position.set(0, 0, 0);
        space.group.position.set(0, 0, 0);
        setVoidFov(62);
        canvas.style.cursor = '';
        arrive(chosen.key);
      }
      break;
    }
    case 'ideas':
    case 'words':
    case 'vault': {
      showVortex = false; showVoidScene = true;
      { const target = mode === 'ideas' ? 1 : 0.55; space.fade += Math.sign(target - space.fade) * Math.min(Math.abs(target - space.fade), dt * 1.2); }
      vcam.position.set(0, 0, 0);
      vcam.rotation.set(-pointer.y * 0.04, -pointer.x * 0.06, 0);
      break;
    }
    case 'mapIn': {
      // the cards recede while the camera flies in to the map; nodes ignite
      // from the centre out and threads grow between them
      const k = mapPending ? 0 : Math.min(1, mt / MAP_IN);
      showVortex = false; showVoidScene = true;
      if (!mapPending) {
        setVoidFov(lerp(62, MAP_FOV, easeOut(k)) + 9 * Math.sin(Math.PI * k));
        mapView.flyIn(k);
      }
      space.group.position.copy(vcam.position);      // stars as a far backdrop: only rotation shows
      space.fade += (0.75 - space.fade) * Math.min(1, dt * 3);
      if (k >= 1) { setMode('map'); mapView.showUI(); }
      break;
    }
    case 'map': {
      showVortex = false; showVoidScene = true;
      setVoidFov(MAP_FOV);
      space.group.position.copy(vcam.position);
      space.fade += (0.75 - space.fade) * Math.min(1, dt * 3);
      break;
    }
    case 'mapOut': {
      const k = Math.min(1, mt / MAP_OUT);
      showVortex = false; showVoidScene = true;
      mapView.flyOut(k);
      setVoidFov(lerp(MAP_FOV, 62, ease(k)) + 6 * Math.sin(Math.PI * k));
      space.group.position.copy(vcam.position);
      if (k >= 1) {
        mapView.finishExit();
        vcam.position.set(0, 0, 0);
        vcam.rotation.set(0, 0, 0);
        space.group.position.set(0, 0, 0);
        setVoidFov(62);
        showScreen(mapFrom);
      }
      break;
    }
    case 'back': {
      // the tunnel opens around you and rushes toward the vortex
      const k = mt / BACK;
      showVortex = false; showVoidScene = true;
      wormhole.group.visible = true;
      wormhole.fork = 0;
      wormhole.fade = ease(Math.min(1, k * 3));
      wormhole.open = easeOut(k);
      wormhole.range = lerp(1, 0.34, smooth(k, 0.3, 1));
      wormhole.targetSpeed = 50;
      space.fade = Math.max(0, space.fade - dt * 2.5);
      vcam.position.set(0, 0, 0);
      vcam.rotation.set(0, 0, 1.1 * easeIn(k));     // meets the emerge's starting roll
      setVoidFov(lerp(62, 88, easeIn(k)));
      bloom.strength = BLOOM * 0.7;
      if (k >= 1) {
        tornado.spin = 6; tornado.targetSpin = 1;
        setMode('emerge');
      }
      break;
    }
    case 'emerge': {
      // the dive played backwards: out of the tip, up the funnel, back to the view
      const k = Math.min(1, mt / EMERGE);
      tornado.targetSpin = 1;
      divePose(DIVE * (1 - k));
      applyCameraPose();
      showVortex = true;
      tornado.fade = smooth(mt, 0, 0.5);
      wormhole.fade = 1 - smooth(mt, 0, 0.5);
      wormhole.open = 1 - smooth(mt, 0, 0.5);
      vcam.rotation.set(0, 0, pose.roll);
      setVoidFov(pose.fov);
      showVoidScene = wormhole.fade > 0.001;
      if (!showVoidScene) wormhole.group.visible = false;
      bloom.strength = BLOOM * (0.7 + 0.3 * smooth(mt, 0.3, 1.0));
      if (k >= 1) setMode('home');
      break;
    }
  }

  tipHover += (hoverTarget - tipHover) * Math.min(1, dt * 4);
  interaction.calm = 0.95 * tipHover;     // resting on the tip brightens it instead of clearing it
  interaction.update(dt);
  tornado.hover = tipHover;

  // camera velocity -> motion blur (speed lines) in the tornado shader
  if (dt > 0) {
    camInst.subVectors(camera.position, camPrev).divideScalar(dt);
    if (camInst.lengthSq() > 120 * 120) camInst.set(0, 0, 0);     // a jump, not motion
    camVel.lerp(camInst, Math.min(1, dt * 15));
  }
  camPrev.copy(camera.position);
  tornado.uniforms.uCamVel.value.copy(camVel);
  tornado.uniforms.uBlur.value = pose.blur;
  tornado.uniforms.uGain.value = pose.gain;
  dust.uniforms.uFade.value = tornado.fade;
  comets.uniforms.uFade.value = tornado.fade;
  sparkles.uniforms.uFade.value = tornado.fade;

  // passes: render only what is visible; both during cross-fades
  vortexPass.enabled = showVortex;
  overlayPass.enabled = showVortex;
  voidPass.enabled = showVoidScene;
  voidPass.clear = !showVortex;
  mapPass.enabled = showVoidScene && mapView.group.visible;

  // fork labels follow their portals on screen
  const showFork = mode === 'fork' || (mode === 'tunnel' && wormhole.fork > 0.6);
  if (showFork !== forkShown) {
    forkShown = showFork;
    forkEl.classList.toggle('show', showFork);
    // measure once (reading layout every frame would force a reflow per frame)
    if (showFork) for (let i = 0; i < forkBtns.length; i++) labelHalfW[i] = forkBtns[i].offsetWidth / 2 + 10;
  }
  if (showFork) {
    // in the tunnel the labels sit at the fork's resting view (no per-frame
    // restyling while the camera wobbles); at the fork they follow the parallax
    const lc = mode === 'fork' ? vcam : labelCam;
    lc.updateMatrixWorld();
    for (let i = 0; i < wormhole.portals.length; i++) {
      const p = wormhole.portals[i];
      tmpV.copy(p.mesh.position).add(tmpTarget.set(0, -1.3 * p.baseScale, 0)).project(lc);
      const bw = labelHalfW[i];
      const x = Math.round(Math.min(innerWidth - bw, Math.max(bw, ((tmpV.x + 1) / 2) * innerWidth)));
      const y = Math.round(((1 - tmpV.y) / 2) * innerHeight);
      if (x !== labelX[i] || y !== labelY[i]) {
        labelX[i] = x; labelY[i] = y;
        forkBtns[i].style.transform = `translate(-50%, 0) translate(${x}px, ${y}px)`;
      }
      const hov = p.targetHover > 0;
      if (hov !== forkBtns[i]._hov) { forkBtns[i]._hov = hov; forkBtns[i].classList.toggle('hover', hov); }
    }
  }
}

// ============================================================ adaptive quality
// Levels trade particle count, pixel ratio and bloom resolution. Below ~57 fps
// (on a 60 Hz screen) for a second: step down. With visible headroom on a fast
// screen, or after a long stable spell at full refresh on a 60 Hz one, step up
// again; a step up that fails is not retried for a while (backoff doubles).
const QUALITY = [
  { n: 0.35, dpr: 0.55, bloom: 0.25 },
  { n: 0.45, dpr: 0.65, bloom: 0.3 },
  { n: 0.6, dpr: 0.75, bloom: 0.35 },
  { n: 0.75, dpr: 0.85, bloom: 0.4 },
  { n: 1.0, dpr: 0.92, bloom: 0.5 },
  { n: 1.0, dpr: 1.0, bloom: 0.5 },
];
const TOP = QUALITY.length - 1;
const fixedQuality = params.has('q');
let qLevel = fixedQuality ? Math.max(0, Math.min(TOP, Number(params.get('q')) | 0)) : TOP;
const failUntil = new Float64Array(QUALITY.length);
const failBackoff = new Float64Array(QUALITY.length).fill(10);
let probeLevel = -1, probeAt = 0, upBlockedUntil = 0;
let winFrames = 0, winTime = 0, lowWins = 0, highWins = 0;
let refreshHz = 60, lastFps = 0;
const HZ = [60, 75, 90, 100, 120, 144, 165, 240];

function applyQuality(level) {
  qLevel = level;
  const q = QUALITY[level];
  tornado.setActiveFraction(q.n);
  wormhole.setActiveFraction(q.n);
  bloomQ = q.bloom;
  if (!fixedDpr) dpr = Math.max(0.6, baseDpr * q.dpr);
  resize();
  settleTimer = 0.6;
}

const fpsEl = $('#fps');
fpsEl.hidden = !params.has('fps');
function toggleFps() {
  fpsEl.hidden = !fpsEl.hidden;
  if (!fpsEl.hidden) renderFps();
}
function renderFps() {
  fpsEl.textContent = `${lastFps.toFixed(0)} fps · ${refreshHz} Hz · Q${qLevel}/${TOP} · ${(tornado.activeCount / 1000).toFixed(1)}k · dpr ${dpr.toFixed(2)}`;
}
// phones have no F key: three quick taps on the logo toggle the counter
{
  const brand = $('.brand');
  let taps = 0, last = 0;
  brand?.addEventListener('pointerdown', () => {
    const now = performance.now();
    taps = now - last < 450 ? taps + 1 : 1;
    last = now;
    if (taps >= 3) { taps = 0; toggleFps(); }
  });
}

function adaptQuality(raw) {
  winFrames++; winTime += raw;
  if (winTime < 0.5) return;
  const fps = winFrames / winTime;
  winFrames = 0; winTime = 0;
  lastFps = fps;
  // the display's refresh rate = the best rate we have sustained (rAF is never capped)
  for (let i = HZ.length - 1; i >= 0; i--) {
    if (fps > HZ[i] * 0.94) { if (HZ[i] > refreshHz) refreshHz = HZ[i]; break; }
  }
  if (!fpsEl.hidden) renderFps();
  if (fixedQuality || settleTimer > 0 || !STABLE_MODES.has(mode) || document.hidden) { lowWins = highWins = 0; return; }

  const now = performance.now() / 1000;
  const target = Math.min(60, refreshHz) * 0.95;
  if (fps < target) {
    highWins = 0;
    if (++lowWins >= 2 && qLevel > 0) {
      if (probeLevel === qLevel) {           // a step up that did not hold
        failBackoff[qLevel] *= 2;
        failUntil[qLevel] = now + failBackoff[qLevel];
      }
      probeLevel = -1;
      lowWins = 0;
      upBlockedUntil = now + 3;
      applyQuality(Math.max(0, qLevel - (fps < 40 ? 2 : 1)));
    }
    return;
  }
  lowWins = 0;
  if (probeLevel >= 0 && now - probeAt > 4) probeLevel = -1;   // the step up held
  if (qLevel >= TOP || now < upBlockedUntil || now < failUntil[qLevel + 1]) { highWins = 0; return; }
  highWins++;
  const headroom = refreshHz > 70 && fps > Math.max(72, refreshHz * 0.8);
  if ((headroom && highWins >= 2) || highWins >= 12) {
    highWins = 0;
    probeLevel = qLevel + 1;
    probeAt = now;
    applyQuality(qLevel + 1);
  }
}

// ============================================================ loop
// requestAnimationFrame runs at the display's refresh rate (120/144 Hz screens
// included); there is no other frame cap. No per-particle JS, no allocations.
const clock = new THREE.Clock();
let fixedColors = null;      // debug: window.__vortex.colors(1.5) holds one moment of the colour cycle
let paused = false;          // debug: window.__vortex.step() drives time instead
function tick(dt) {
  time += dt;
  if (fixedColors === null) updateColors(time); else setPhase(fixedColors);
  update(dt);

  if (showVortex) {
    overlayGroup.position.copy(tornado.group.position);
    overlayGroup.quaternion.copy(tornado.group.quaternion);
    tornado.update(dt, time);
    dust.update(time, pxPerUnit);
    sparkles.update(time, tornado.phase, pxPerUnit, dpr, tipHover);
    comets.update(tornado.phase, time, tornado.grow, pxPerUnit);
    for (let i = flights.length - 1; i >= 0; i--) {
      const f = flights[i];
      comets.positionAt(f.idea, tornado.phase, time, tornado.grow, tmpTarget);
      f.update(dt, tmpTarget, pxPerUnit);
      if (f.done) { f.dispose(); flights.splice(i, 1); }
    }
  }
  if (showVoidScene) {
    wormhole.update(dt, time, vcam);
    space.update(dt, time, vPxPerUnit);
    if (mapView.group.visible) mapView.update(dt, time, vPxPerUnit / dpr, isMobile ? 2.5 : 4, dpr);
  }
}

function frame() {
  requestAnimationFrame(frame);
  const raw = clock.getDelta();
  if (paused) return;
  tick(Math.min(raw, 1 / 20));
  composer.render();
  adaptQuality(raw);
}

document.addEventListener('visibilitychange', () => { if (!document.hidden) { clock.getDelta(); winFrames = 0; winTime = 0; } });

// ============================================================ boot
setMode('home');
settleTimer = 1.5;          // let shaders compile before judging the frame rate
if (qLevel !== TOP) applyQuality(qLevel);
loadIdeas().then(() => syncComets(true)).catch((e) => console.error(e));
loadLinks().catch((e) => console.error(e));
loadWords().catch((e) => console.error(e));
requestAnimationFrame(frame);
setupPWA();
if (reducedMotion) document.documentElement.classList.add('reduce-motion');

window.__vortex = {
  tornado, bloom, renderer, wormhole, interaction, camera, vcam,
  get mode() { return mode; }, get mt() { return mt; }, get quality() { return qLevel; }, get fps() { return lastFps; },
  setQuality: (l) => applyQuality(Math.max(0, Math.min(TOP, l))),
  // debug: pause the loop and advance in fixed steps (deterministic captures)
  pause(v = true) { paused = v; },
  step(seconds, fps = 60) {
    const n = Math.max(1, Math.round(seconds * fps));
    for (let i = 0; i < n; i++) tick(1 / fps);
    composer.render();
  },
  colors(phase = null) { fixedColors = phase; },
  startDive, choose, goHome, enterMap, exitMap, mapView,
  mapDemo(n) { mapView.setDemo(n); },
};
