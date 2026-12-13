// Optional synthesized sound (Web Audio, no files). Off by default.
let ctx = null;
let master = null;
let enabled = false;
try { enabled = localStorage.getItem('iv-sound') === '1'; } catch { /* storage blocked */ }

function ac() {
  if (!enabled) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function noise(c, dur) {
  const buf = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  return src;
}

function sweep({ dur = 1, from = 300, to = 3000, q = 4, gain = 0.3, attack = 0.1 }) {
  const c = ac(); if (!c) return;
  const t = c.currentTime;
  const n = noise(c, dur);
  const f = c.createBiquadFilter();
  f.type = 'bandpass'; f.Q.value = q;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  n.connect(f).connect(g).connect(master);
  n.start(t); n.stop(t + dur);
}

function tone({ freq = 440, to, dur = 0.3, type = 'sine', gain = 0.15, delay = 0 }) {
  const c = ac(); if (!c) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t); o.stop(t + dur + 0.05);
}

export const sound = {
  get enabled() { return enabled; },
  set enabled(v) {
    enabled = !!v;
    try { localStorage.setItem('iv-sound', enabled ? '1' : '0'); } catch { /* ignore */ }
    if (enabled) ac();
  },
  tap() { tone({ freq: 880, to: 660, dur: 0.08, gain: 0.05, type: 'triangle' }); },
  whoosh() { sweep({ dur: 1.3, from: 400, to: 2400, q: 2.5, gain: 0.25, attack: 0.25 }); },
  land() {
    tone({ freq: 1046, dur: 0.6, gain: 0.07 });
    tone({ freq: 1568, dur: 0.8, gain: 0.04, delay: 0.06 });
  },
  dive() {
    sweep({ dur: 2.2, from: 150, to: 4000, q: 1.5, gain: 0.35, attack: 0.9 });
    tone({ freq: 55, to: 220, dur: 1.6, type: 'sawtooth', gain: 0.05 });
  },
  portal() { sweep({ dur: 1.1, from: 2500, to: 200, q: 3, gain: 0.25, attack: 0.1 }); tone({ freq: 392, to: 784, dur: 0.6, gain: 0.05 }); },
  unlock() { [523, 659, 784].forEach((f, i) => tone({ freq: f, dur: 0.5, gain: 0.06, delay: i * 0.07 })); },
  error() { tone({ freq: 196, to: 150, dur: 0.25, type: 'square', gain: 0.04 }); },
};
