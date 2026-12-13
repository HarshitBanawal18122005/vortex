// Shared funnel geometry & colours, in JS and GLSL, so CPU-side effects
// (flying ideas, comets, camera dive) line up exactly with the GPU streaks.
//
// Motion model: every particle rides a helix up the funnel.
//   t(P)     = fract(t0 + RISE * P)               height 0 (tip) .. 1 (top)
//   angle(P) = a0 + OMEGA * P + TWIST * F(t)      F' is large near the tip,
//                                                 so the tip spins much faster
// Both are explicit functions of the phase P, so trail samples are exact.

export const BOTTOM = -5.2;
export const HEIGHT = 12.5;
export const RISE = 0.11;        // fraction of the height climbed per phase-second
export const OMEGA = 0.85;       // base spin (rad / phase-second)
export const TWIST = 2.6;        // extra winding, concentrated near the tip
export const K = 10.0;
export const TILT = 0.0;

export const glsl = /* glsl */ `
  const float RISE = ${RISE.toFixed(4)};
  const float OMEGA = ${OMEGA.toFixed(4)};
  const float TWIST = ${TWIST.toFixed(4)};
  const float KK = ${K.toFixed(4)};
  float funnelF(float t) { float a = 1.0 - t; return t + KK * (1.0 - a * a * a * a) / 4.0; }
  float funnelRadius(float t) { return 0.06 + 1.1 * t + 3.6 * pow(t, 2.4); }
  // angular speed at height t for a particle riding the helix
  float funnelOmega(float t) { float a = 1.0 - t; return OMEGA + TWIST * RISE * (1.0 + KK * a * a * a); }
  vec3 funnelCenter(float t, float time) {
    // a bent, living funnel: the body arcs sideways and sways, the tip whips
    float whip = pow(1.0 - t, 2.0);
    return vec3(
      1.5 * t - 2.7 * t * t + sin(time * 0.35 + t * 2.5) * 0.35 * t + sin(time * 0.9 + t * 5.0) * 0.14 * whip,
      0.0,
      0.6 * t * t + cos(time * 0.3 + t * 2.0) * 0.35 * t + cos(time * 0.8 + t * 4.0) * 0.1 * whip
    );
  }
  vec3 palette(float t) {
    vec3 c = vec3(1.0);                                                // white-hot tip
    c = mix(c, vec3(1.0, 0.05, 0.35), smoothstep(0.0, 0.03, t));      // magenta-red
    c = mix(c, vec3(1.0, 0.08, 0.02), smoothstep(0.03, 0.08, t));     // red
    c = mix(c, vec3(1.0, 0.45, 0.0),  smoothstep(0.08, 0.15, t));     // orange
    c = mix(c, vec3(1.0, 0.92, 0.0),  smoothstep(0.15, 0.25, t));     // yellow
    c = mix(c, vec3(0.6, 1.0, 0.0),   smoothstep(0.25, 0.38, t));     // yellow-green
    c = mix(c, vec3(0.05, 1.0, 0.15), smoothstep(0.38, 0.5, t));      // green
    c = mix(c, vec3(0.0, 1.0, 0.55),  smoothstep(0.6, 0.74, t));      // green-cyan
    c = mix(c, vec3(0.0, 0.85, 1.0),  smoothstep(0.74, 0.88, t));     // cyan
    c = mix(c, vec3(0.1, 0.35, 1.0),  smoothstep(0.88, 1.0, t));      // blue
    return c;
  }
`;

export function funnelRadius(t) { return 0.06 + 1.1 * t + 3.6 * Math.pow(t, 2.4); }
export function funnelOmega(t) { const a = 1 - t; return OMEGA + TWIST * RISE * (1 + K * a * a * a); }

export function funnelCenter(t, time, out) {
  const whip = (1 - t) ** 2;
  out.x = 1.5 * t - 2.7 * t * t + Math.sin(time * 0.35 + t * 2.5) * 0.35 * t + Math.sin(time * 0.9 + t * 5.0) * 0.14 * whip;
  out.y = 0;
  out.z = 0.6 * t * t + Math.cos(time * 0.3 + t * 2.0) * 0.35 * t + Math.cos(time * 0.8 + t * 4.0) * 0.1 * whip;
  return out;
}

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

/** Same rainbow as the shader: returns [r,g,b] 0..1 */
export function palette(t) {
  let c = [1, 1, 1];
  c = mix3(c, [1, 0.05, 0.35], smooth(0, 0.03, t));
  c = mix3(c, [1, 0.08, 0.02], smooth(0.03, 0.08, t));
  c = mix3(c, [1, 0.45, 0], smooth(0.08, 0.15, t));
  c = mix3(c, [1, 0.92, 0], smooth(0.15, 0.25, t));
  c = mix3(c, [0.6, 1, 0], smooth(0.25, 0.38, t));
  c = mix3(c, [0.05, 1, 0.15], smooth(0.38, 0.5, t));
  c = mix3(c, [0, 1, 0.55], smooth(0.6, 0.74, t));
  c = mix3(c, [0, 0.85, 1], smooth(0.74, 0.88, t));
  c = mix3(c, [0.1, 0.35, 1], smooth(0.88, 1, t));
  return c;
}

/** CSS colour string for an idea's orbit height (lifted a little for UI legibility) */
export function ideaCss(t, alpha = 1) {
  const [r, g, b] = palette(t);
  const lift = (v) => Math.round(Math.min(255, (0.2 + 0.8 * v) * 255));
  return `rgba(${lift(r)}, ${lift(g)}, ${lift(b)}, ${alpha})`;
}
