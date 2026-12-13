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
import { BOTTOM, funnelCenter, mouth } from './funnel.js';
import { loadIdeas, addIdea, allIdeas, onIdeasChange } from './ideas.js';
import { createIdeasScreen } from './ui/ideas.js';
import { createVaultScreen } from './vault/ui.js';
import { icon, toast } from './ui/common.js';
import { sound } from './sound.js';
import { setupPWA } from './pwa.js';
import './style.css';

const params = new URLSearchParams(location.search);
const isMobile = matchMedia('(pointer: coarse)').matches || Math.min(screen.width, screen.height) < 700;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s) => document.querySelector(s);
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const easeIn = (x) => Math.min(1, Math.max(0, x)) ** 2.2;
const easeOut = (x) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;
const smooth = THREE.MathUtils.smoothstep;
const lerp = THREE.MathUtils.lerp;

// ============================================================ renderer
const canvas = $('#scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false });
renderer.setClearColor(0x000000, 1);
renderer.toneMapping = THREE.NoToneMapping;

const maxDpr = isMobile ? 1.5 : 2;
let dpr = Number(params.get('dpr')) || Math.min(window.devicePixelRatio || 1, maxDpr);
const fixedDpr = params.has('dpr');

const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 200);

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
overlayGroup.add(comets.points);
overlayScene.add(overlayGroup);
const dust = new Dust({ count: isMobile ? 350 : 600 });
overlayScene.add(dust.points);

const wormhole = new Wormhole({ lines: isMobile ? 300 : 500 });
const space = new Space({ count: isMobile ? 1500 : 2500 });
voidScene.add(space.group, wormhole.group);

// ---- post: bloom over the whole scene, then a black-level clamp
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(vortexScene, camera);
composer.addPass(renderPass);
// radius 0 + explicit per-mip weights: a tight glow on every streak without
// the wide-mip haze that would grey out the black background
// threshold 0.35: hair-thin fibres stay crisp, only dense/hot areas (edges, tip, rim) glow
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 1.1, 0, 0.35);
bloom.compositeMaterial.uniforms.bloomFactors.value = [1.0, 0.5, 0.2, 0.06, 0.0];
if (!params.has('nobloom')) composer.addPass(bloom);
const overlayPass = new RenderPass(overlayScene, camera);
overlayPass.clear = false;
composer.addPass(overlayPass);
composer.addPass(new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uFloor: { value: 0.03 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; uniform float uFloor; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(max(c.rgb - uFloor, 0.0) / (1.0 - uFloor), 1.0); }',
}));
composer.addPass(new OutputPass());

// ============================================================ sizing
let baseDist = 14;
let pxPerUnit = 800;
const HOME_FOV = 36;   // narrow lens: less perspective ballooning of the wide mouth
let fov = HOME_FOV;
function setFov(f) {
  fov = f;
  camera.fov = f;
  camera.updateProjectionMatrix();
  const h = window.innerHeight * dpr;
  pxPerUnit = h / (2 * Math.tan(THREE.MathUtils.degToRad(f) / 2));
  tornado.setViewport(pxPerUnit, window.innerWidth * dpr, h, dpr);
}
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);
  composer.setPixelRatio(dpr);
  composer.setSize(w, h);
  bloom.resolution.set(Math.round(w * dpr * 0.5), Math.round(h * dpr * 0.5));
  camera.aspect = w / h;
  const vFov = THREE.MathUtils.degToRad(HOME_FOV);
  // the whole funnel fills the height: tip just above the input, mouth at the top edge
  const visH = 19;
  baseDist = visH / 2 / Math.tan(vFov / 2);
  // mouth width follows the screen: ~75% of the width on desktop, overflowing on phones
  const visW = visH * camera.aspect;
  const k = THREE.MathUtils.smoothstep(camera.aspect, 0.6, 1.3);
  const R = THREE.MathUtils.clamp(visW * THREE.MathUtils.lerp(0.62, 0.38, k), 3.6, 10);
  mouth.value = R - 0.34;
  // the tip burst was tuned at the old, closer framing: keep its on-screen size
  const t25 = Math.tan(THREE.MathUtils.degToRad(25));
  const oldVisH = 2 * t25 * Math.max(8.8 / 2 / t25, 5.4 / 2 / (t25 * camera.aspect));
  tornado.setTipScale(visH / oldVisH);
  setFov(fov);
  wormhole.layout(camera);
}
window.addEventListener('resize', resize);
resize();

// ============================================================ pointer
const pointer = { x: 0, y: 0, tx: 0, ty: 0, ndc: new THREE.Vector2() };
window.addEventListener('pointermove', (e) => {
  pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  pointer.ndc.set(pointer.tx, -pointer.ty);
});

// ============================================================ UI
const homeEl = $('#home');
const dropForm = $('#drop');
const dropInput = $('#drop-input');
const enterBtn = $('#enter');
const enterCount = $('#enter-count');
const flashEl = $('#flash');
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

const ideasScreen = createIdeasScreen({ onBack: () => goHome() });
const vaultScreen = createVaultScreen({ onBack: () => goHome() });
document.body.append(ideasScreen.el, vaultScreen.el);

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
//  home -> dive -> tunnel -> fork -> steer -> ideas|vault -> back -> emerge -> home
let mode = 'home';
let mt = 0;                 // time in current mode
let flash = 0;              // 0..1 white flash level (DOM overlay)
let flashDriven = false;
let chosen = null;
let portalHover = null;
const steerFrom = new THREE.Vector3();
const DIVE = 1.15, TUNNEL = 1.4, STEER = 0.95, BACK = 1.05, EMERGE = 1.7;

const homePos = new THREE.Vector3();
const homeLook = new THREE.Vector3(0.45, -2.6, 0);
const tipWorld = new THREE.Vector3();
const lookTmp = new THREE.Vector3();

function setMode(m) {
  mode = m;
  mt = 0;
  document.body.dataset.mode = m;
}

function tipPosition(out) {
  funnelCenter(0, time, out);
  out.y = BOTTOM;
  return tornado.group.localToWorld(out);
}

function homePose() {
  const bob = Math.sin(time * 0.3) * 0.15;
  const lookY = -0.6;
  homeLook.set(0.08 * mouth.value, lookY, 0);
  homePos.set(homeLook.x + pointer.x * 1.2, lookY + 1.4 + bob - pointer.y * 0.8, baseDist);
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
  steerFrom.copy(camera.position);
  flashEl.style.setProperty('--flash', key === 'vault' ? '255, 170, 60' : '90, 220, 255');
  setMode('steer');
  sound.portal();
}

function goHome() {
  if (mode === 'ideas') ideasScreen.hide();
  else if (mode === 'vault') vaultScreen.hide();
  else if (mode !== 'fork' && mode !== 'tunnel') return;
  flashEl.style.setProperty('--flash', '255, 255, 255');
  setMode('back');
  sound.dive();
  if (history.state?.iv) history.back();
}

// Android back button / browser back: leave the space instead of the app
window.addEventListener('popstate', () => {
  if (mode === 'ideas' || mode === 'vault') goHome();
});

window.addEventListener('keydown', (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
  if (e.key === 'Escape') {
    if (mode === 'ideas' && ideasScreen.editing) ideasScreen.closeEditor();
    else if (mode === 'vault' && vaultScreen.editing) vaultScreen.closeEditor();
    else if (['ideas', 'vault', 'fork', 'tunnel'].includes(mode)) goHome();
    else if (mode === 'home' && typing) dropInput.blur();
    return;
  }
  if (mode === 'fork' || mode === 'tunnel') {
    if (e.key === 'ArrowLeft' || e.key === '1') choose('ideas');
    if (e.key === 'ArrowRight' || e.key === '2') choose('vault');
  }
});

canvas.addEventListener('click', (e) => {
  if (mode !== 'fork') return;
  const ndc = new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  const key = wormhole.pick(ndc, camera);
  if (key) choose(key);
});

function enterVoid() {
  renderPass.scene = voidScene;
  camera.position.set(0, 0, 0);
  camera.rotation.set(0, 0, 0);
  setFov(78);
}

function enterVortex() {
  renderPass.scene = vortexScene;
}

function arrive(key) {
  setMode(key);
  history.pushState({ iv: key }, '');
  if (key === 'ideas') ideasScreen.show(); else vaultScreen.show();
}

function update(dt) {
  mt += dt;
  flashDriven = false;
  pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 2);
  pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 2);

  switch (mode) {
    case 'home': {
      homePose();
      camera.position.copy(homePos);
      camera.lookAt(homeLook);
      break;
    }
    case 'dive': {
      // spin up, fly into the white-hot tip, flash
      const k = mt / DIVE;
      tornado.targetSpin = 1 + 9 * easeIn(k);
      homePose();
      tipPosition(tipWorld);
      const d = easeIn(k);
      lookTmp.lerpVectors(homeLook, tipWorld, ease(Math.min(1, k * 1.6)));
      camera.position.set(
        lerp(homePos.x, tipWorld.x, d),
        lerp(homePos.y, tipWorld.y + 0.25, d),
        lerp(homePos.z, tipWorld.z + 0.4, d)
      );
      camera.lookAt(lookTmp);
      setFov(lerp(HOME_FOV, 100, easeIn(k)));
      flash = smooth(k, 0.55, 1.0); flashDriven = true;
      if (k >= 1) {
        enterVoid();
        wormhole.group.visible = true;
        wormhole.fade = 1; wormhole.fork = 0;
        wormhole.speed = wormhole.targetSpeed = 48;
        space.fade = 0;
        flash = 1;
        setMode('tunnel');
      }
      break;
    }
    case 'tunnel': {
      const k = mt / TUNNEL;
      if (mt > 0.55) wormhole.targetSpeed = 5;
      wormhole.fork = smooth(k, 0.45, 1.0);
      camera.position.set(Math.sin(time * 1.3) * 0.05, Math.cos(time * 1.1) * 0.05, 0);
      camera.rotation.set(0, 0, Math.sin(mt * 0.8) * 0.08);
      setFov(lerp(78, 62, ease(k)));
      if (k >= 1) setMode('fork');
      break;
    }
    case 'fork': {
      // drift gently, highlight the portal under the pointer
      camera.position.set(pointer.x * 0.25, -pointer.y * 0.18, 0);
      camera.rotation.set(0, 0, Math.sin(time * 0.4) * 0.03);
      const hoverKey = portalHover || (isMobile ? null : wormhole.pick(pointer.ndc, camera));
      canvas.style.cursor = hoverKey ? 'pointer' : '';
      wormhole.portals.forEach((p) => { p.targetHover = p.key === hoverKey ? 1 : 0; });
      break;
    }
    case 'steer': {
      const k = mt / STEER;
      const s = ease(Math.min(1, k * 1.3));
      camera.position.set(lerp(steerFrom.x, chosen.mesh.position.x, s), lerp(steerFrom.y, 0, s), lerp(0, PORTAL_Z + 0.6, easeIn(k)));
      camera.rotation.set(0, 0, 0);
      setFov(lerp(62, 85, easeIn(k)));
      wormhole.targetSpeed = 30;
      wormhole.portals.forEach((p) => { p.targetHover = p.key === chosen.key ? 1 : 0; });
      flash = smooth(k, 0.6, 1.0); flashDriven = true;
      if (k >= 1) {
        wormhole.group.visible = false;
        wormhole.fade = 0;
        camera.position.set(0, 0, 0);
        setFov(60);
        flash = 1;
        canvas.style.cursor = '';
        arrive(chosen.key);
      }
      break;
    }
    case 'ideas':
    case 'vault': {
      space.fade = Math.min(mode === 'vault' ? 0.55 : 1, space.fade + dt * 1.2);
      camera.position.set(0, 0, 0);
      camera.rotation.set(-pointer.y * 0.04, -pointer.x * 0.06, 0);
      break;
    }
    case 'back': {
      // tunnel fades back in around you, rushing toward the vortex
      const k = mt / BACK;
      wormhole.group.visible = true;
      wormhole.fork = 0;
      wormhole.fade = ease(Math.min(1, k * 2.5));
      wormhole.targetSpeed = 50;
      space.fade = Math.max(0, space.fade - dt * 3);
      camera.position.set(0, 0, 0);
      camera.rotation.set(0, 0, -mt * 0.6);
      setFov(lerp(60, 90, easeIn(k)));
      flash = smooth(k, 0.65, 1.0); flashDriven = true;
      if (k >= 1) {
        enterVortex();
        wormhole.group.visible = false;
        tornado.spin = 10; tornado.targetSpin = 1;
        flash = 1;
        setMode('emerge');
      }
      break;
    }
    case 'emerge': {
      // pull back out of the tip to the home view
      const k = mt / EMERGE;
      homePose();
      tipPosition(tipWorld);
      const d = 1 - easeOut(k);
      lookTmp.lerpVectors(homeLook, tipWorld, d);
      camera.position.set(
        lerp(homePos.x, tipWorld.x, d),
        lerp(homePos.y, tipWorld.y + 0.25, d),
        lerp(homePos.z, tipWorld.z + 0.4, d)
      );
      camera.lookAt(lookTmp);
      setFov(lerp(HOME_FOV, 100, d * d));
      if (k >= 1) { setFov(HOME_FOV); setMode('home'); }
      break;
    }
  }

  if (!flashDriven) flash = Math.max(0, flash - dt / 0.45);
  flashEl.style.opacity = flash.toFixed(3);

  // fork labels follow their portals on screen
  const showFork = mode === 'fork' || (mode === 'tunnel' && wormhole.fork > 0.6);
  forkEl.classList.toggle('show', showFork);
  if (showFork || mode === 'steer') {
    wormhole.portals.forEach((p, i) => {
      tmpV.copy(p.mesh.position).add(tmpTarget.set(0, -1.3 * p.baseScale, 0)).project(camera);
      const bw = forkBtns[i].offsetWidth / 2 + 10;
      const x = Math.min(innerWidth - bw, Math.max(bw, ((tmpV.x + 1) / 2) * innerWidth));
      forkBtns[i].style.transform = `translate(-50%, 0) translate(${x}px, ${((1 - tmpV.y) / 2) * innerHeight}px)`;
      forkBtns[i].classList.toggle('hover', p.targetHover > 0);
    });
  }
}

// ============================================================ adaptive quality
const fpsEl = $('#fps');
if (params.has('fps')) fpsEl.hidden = false;
let frames = 0, acc = 0, lowStreak = 0;
function adaptQuality(dt) {
  frames++; acc += dt;
  if (acc < 1) return;
  const fps = frames / acc;
  frames = 0; acc = 0;
  if (!fpsEl.hidden) fpsEl.textContent = `${fps.toFixed(0)} fps · dpr ${dpr.toFixed(2)}`;
  if (!fixedDpr && fps < 52 && dpr > 0.75 && (mode === 'home' || mode === 'fork')) {
    if (++lowStreak >= 2) { dpr = Math.max(0.75, dpr - 0.25); resize(); lowStreak = 0; }
  } else lowStreak = 0;
}

// ============================================================ loop
const clock = new THREE.Clock();
let frameNo = 0;
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 1 / 20);
  time += dt;
  frameNo++;

  update(dt);

  overlayPass.enabled = renderPass.scene === vortexScene;
  if (renderPass.scene === vortexScene) {
    overlayGroup.position.copy(tornado.group.position);
    overlayGroup.quaternion.copy(tornado.group.quaternion);
    tornado.update(dt, time);
    dust.update(time, pxPerUnit);
    comets.update(tornado.phase, time, tornado.grow, pxPerUnit);
    for (let i = flights.length - 1; i >= 0; i--) {
      const f = flights[i];
      comets.positionAt(f.idea, tornado.phase, time, tornado.grow, tmpTarget);
      f.update(dt, tmpTarget, pxPerUnit);
      if (f.done) { f.dispose(); flights.splice(i, 1); }
    }
  } else {
    wormhole.update(dt, time, camera);
    space.update(dt, time, pxPerUnit);
  }

  // behind the DOM screens only slow-drifting stars are visible: render at
  // half rate there to save battery (invisible difference)
  const calm = (mode === 'ideas' || mode === 'vault') && mt > 1.5;
  if (calm && frameNo % 2) return;
  composer.render(dt);
  adaptQuality(calm ? dt * 2 : dt);
}

document.addEventListener('visibilitychange', () => { if (!document.hidden) clock.getDelta(); });

// ============================================================ boot
setMode('home');
loadIdeas().then(() => syncComets(true)).catch((e) => console.error(e));
requestAnimationFrame(frame);
setupPWA();
if (reducedMotion) document.documentElement.classList.add('reduce-motion');

window.__vortex = { tornado, bloom, renderer, wormhole, get mode() { return mode; }, startDive, choose, goHome };
