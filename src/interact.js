/*
 * Pointer / touch interaction with the tornado.
 *
 * Everything that moves particles happens in the tornado's vertex shader
 * (tornado.js, disturb()). This class only keeps a handful of uniforms up to
 * date: O(1) work per frame and no allocations.
 *
 *   repulsion  a field around the cursor (radius ~120 CSS px) whose strength
 *              follows a damped spring, so streaks spring back with a slight
 *              overshoot when the pointer leaves or the finger lifts
 *   wake       the last few pointer positions with their (decaying) velocity:
 *              fast moves drag a swirl through the funnel
 *   shocks     tap / click: a ring that ripples outward, particles scatter
 *              behind it and reform
 *
 * Coordinates are CSS pixels with the origin at the screen centre, y up
 * (the shader converts its own screen positions the same way).
 */

const WAKE = 4;
const SHOCKS = 2;
const SHOCK_LIFE = 2.6;

export class Interaction {
  constructor(uniforms) {
    this.u = uniforms;
    this.present = false;   // mouse over the page, or a finger down
    this.touching = false;
    this.enabled = false;   // only on the home screen
    this.x = 1e5; this.y = 1e5;     // latest pointer position
    this.sx = 1e5; this.sy = 1e5;   // smoothed (what the shader sees)
    this.px = 0; this.py = 0;       // previous smoothed position, for velocity
    this.vx = 0; this.vy = 0;
    this.fresh = true;              // next move starts a new stroke (no velocity spike)
    this.push = 0; this.pushVel = 0;
    this.level = 0;                 // eased on/off for the whole effect
    this.wakeClock = 0;
    this.calm = 0;                  // 0..1: suppress the push (pointer resting on the tip)
  }

  /** Pointer position in client (CSS) pixels. */
  move(clientX, clientY) {
    this.x = clientX - innerWidth / 2;
    this.y = innerHeight / 2 - clientY;
    if (this.fresh) {
      this.sx = this.px = this.x;
      this.sy = this.py = this.y;
      this.vx = this.vy = 0;
      this.fresh = false;
    }
  }

  enter() { this.present = true; }

  leave() {
    this.present = false;
    this.fresh = true;
  }

  /** Tap / click shockwave at a client position. */
  shock(clientX, clientY) {
    const s = this.u.uShock.value;
    let slot = 0;
    for (let i = 1; i < SHOCKS; i++) {
      if (s[i].w <= 0 || s[i].z > s[slot].z) slot = i;
      if (s[slot].w <= 0) break;
    }
    s[slot].set(clientX - innerWidth / 2, innerHeight / 2 - clientY, 0, 1);
  }

  update(dt) {
    const u = this.u;
    this.level += ((this.enabled ? 1 : 0) - this.level) * Math.min(1, dt * 3);

    // smoothed pointer and its velocity (CSS px / s)
    const a = Math.min(1, dt * 30);
    this.sx += (this.x - this.sx) * a;
    this.sy += (this.y - this.sy) * a;
    if (dt > 0) {
      const ivx = (this.sx - this.px) / dt;
      const ivy = (this.sy - this.py) / dt;
      const b = Math.min(1, dt * 14);
      this.vx += (ivx - this.vx) * b;
      this.vy += (ivy - this.vy) * b;
    }
    this.px = this.sx; this.py = this.sy;
    if (!this.present) { this.vx *= Math.exp(-dt * 10); this.vy *= Math.exp(-dt * 10); }
    u.uPointer.value.set(this.sx, this.sy);

    // repulsion strength: under-damped spring -> springs back with a small overshoot
    const target = this.present && this.enabled ? 1 : 0;
    const k = 70, c = 2 * Math.sqrt(k) * 0.42;
    this.pushVel += (k * (target - this.push) - c * this.pushVel) * Math.min(dt, 1 / 30);
    this.push += this.pushVel * Math.min(dt, 1 / 30);
    u.uPush.value = this.push * (1 - this.calm);

    // wake: every ~1/30 s while moving fast, push the current point into the ring
    const w = u.uWake.value;
    const decay = Math.exp(-dt * 3.5);
    let wakeMax = 0;
    for (let i = 0; i < WAKE; i++) {
      w[i].z *= decay; w[i].w *= decay;
      wakeMax = Math.max(wakeMax, Math.abs(w[i].z) + Math.abs(w[i].w));
    }
    this.wakeClock += dt;
    const speed = Math.hypot(this.vx, this.vy);
    if (this.present && this.wakeClock > 1 / 30 && speed > 120) {
      this.wakeClock = 0;
      for (let i = WAKE - 1; i > 0; i--) w[i].copy(w[i - 1]);
      const cap = Math.min(1, 2600 / speed);    // a flick can't tear the funnel apart
      w[0].set(this.sx, this.sy, this.vx * cap, this.vy * cap);
      wakeMax = Math.max(wakeMax, speed);
    }

    // shockwaves age and expire
    const s = u.uShock.value;
    let shockOn = false;
    for (let i = 0; i < SHOCKS; i++) {
      if (s[i].w <= 0) continue;
      s[i].z += dt;
      if (s[i].z > SHOCK_LIFE) s[i].w = 0; else shockOn = true;
    }

    // skip the shader work entirely when nothing is happening
    const active = Math.abs(this.push) > 0.002 || wakeMax > 4 || shockOn;
    u.uInteract.value = active ? this.level : 0;
  }
}
