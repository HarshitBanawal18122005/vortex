// Shared funnel geometry & colours, in JS and GLSL, so CPU-side effects
// (flying ideas, comets, camera dive) line up exactly with the GPU streaks.
//
// Motion model: particles stream DOWN a curved horn on a steep helix, like
// fibres in a twisted rope.
//   t(P)     = fract(t0 - RISE * P)             height 1 (mouth) -> 0 (tip)
//   angle(P) = a0 + OMEGA * P + TWIST * F(t)    F' grows toward the tip, so the
//                                               rope twists tighter near the tip
// Both are explicit functions of the phase P, so trail samples are exact.

export const BOTTOM = -5.2;
export const HEIGHT = 12.5;
export const RISE = 0.16;        // fraction of the height travelled per phase-second
export const OMEGA = 0.45;       // slow rotation of the whole rope
export const TWIST = 4.6;        // winding along the length (~1.3 turns tip to mouth)
export const K = 3.0;
export const TILT = 0.0;
export const ZQ = 0.6;           // depth squash: keeps the huge mouth from ballooning in perspective
export const BEND = 0.42;         // horizontal bend of the horn, as a fraction of the mouth radius

// Mouth size is set per screen (wide on desktop, overflowing on phones).
// Shared uniform object: every shader that includes the funnel GLSL uses it.
export const mouth = { value: 8.0 };

export const glsl = /* glsl */ `
  const float RISE = ${RISE.toFixed(4)};
  const float OMEGA = ${OMEGA.toFixed(4)};
  const float TWIST = ${TWIST.toFixed(4)};
  const float KK = ${K.toFixed(4)};
  const float ZQ = ${ZQ.toFixed(4)};
  uniform float uMouth;
  float funnelF(float t) { float a = 1.0 - t; return t + KK * (1.0 - a * a * a * a) / 4.0; }
  float funnelRadius(float t) { return 0.04 + 0.3 * t + uMouth * pow(t, 1.6); }
  // orbit speed for idea comets (faster near the tip)
  float funnelOmega(float t) { float a = 1.0 - t; return 0.7 + 2.2 * a * a; }
  vec3 funnelCenter(float t, float time) {
    // a curved horn: the upper body bends and flares out to the right, swaying slowly
    float m = uMouth / 8.0;
    float sway = (sin(time * 0.32 + t * 2.2) * 0.45 * t * m + sin(time * 0.85 + t * 5.0) * 0.1 * (1.0 - t));
    return vec3(
      ${BEND.toFixed(3)} * uMouth * pow(t, 2.2) + sway,
      0.0,
      (0.6 * t * t + cos(time * 0.27 + t * 2.0) * 0.3 * t) * m
    );
  }
  vec3 palette(float t) {
    vec3 c = vec3(1.0);                                                // white-hot tip
    c = mix(c, vec3(1.0, 0.2, 0.55),  smoothstep(0.0, 0.035, t));     // pink
    c = mix(c, vec3(1.0, 0.06, 0.05), smoothstep(0.035, 0.08, t));    // red
    c = mix(c, vec3(1.0, 0.42, 0.0),  smoothstep(0.08, 0.14, t));     // orange
    c = mix(c, vec3(1.0, 0.9, 0.0),   smoothstep(0.14, 0.24, t));     // yellow
    c = mix(c, vec3(0.55, 1.0, 0.0),  smoothstep(0.24, 0.36, t));     // yellow-green
    c = mix(c, vec3(0.05, 1.0, 0.12), smoothstep(0.36, 0.48, t));     // green
    c = mix(c, vec3(0.0, 1.0, 0.6),   smoothstep(0.62, 0.74, t));     // green-cyan
    c = mix(c, vec3(0.0, 0.85, 1.0),  smoothstep(0.74, 0.86, t));     // cyan
    c = mix(c, vec3(0.1, 0.3, 1.0),   smoothstep(0.86, 1.0, t));      // blue
    return c;
  }
`;

export function funnelRadius(t) { return 0.04 + 0.3 * t + mouth.value * Math.pow(t, 1.6); }
export function funnelOmega(t) { const a = 1 - t; return 0.7 + 2.2 * a * a; }

export function funnelCenter(t, time, out) {
  const m = mouth.value / 8;
  const sway = Math.sin(time * 0.32 + t * 2.2) * 0.45 * t * m + Math.sin(time * 0.85 + t * 5.0) * 0.1 * (1 - t);
  out.x = BEND * mouth.value * Math.pow(t, 2.2) + sway;
  out.y = 0;
  out.z = (0.6 * t * t + Math.cos(time * 0.27 + t * 2.0) * 0.3 * t) * m;
  return out;
}

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

/** Same rainbow as the shader: returns [r,g,b] 0..1 */
export function palette(t) {
  let c = [1, 1, 1];
  c = mix3(c, [1, 0.2, 0.55], smooth(0, 0.035, t));
  c = mix3(c, [1, 0.06, 0.05], smooth(0.035, 0.08, t));
  c = mix3(c, [1, 0.42, 0], smooth(0.08, 0.14, t));
  c = mix3(c, [1, 0.9, 0], smooth(0.14, 0.24, t));
  c = mix3(c, [0.55, 1, 0], smooth(0.24, 0.36, t));
  c = mix3(c, [0.05, 1, 0.12], smooth(0.36, 0.48, t));
  c = mix3(c, [0, 1, 0.6], smooth(0.62, 0.74, t));
  c = mix3(c, [0, 0.85, 1], smooth(0.74, 0.86, t));
  c = mix3(c, [0.1, 0.3, 1], smooth(0.86, 1, t));
  return c;
}

/** CSS colour string for an idea's orbit height (lifted a little for UI legibility) */
export function ideaCss(t, alpha = 1) {
  const [r, g, b] = palette(t);
  const lift = (v) => Math.round(Math.min(255, (0.2 + 0.8 * v) * 255));
  return `rgba(${lift(r)}, ${lift(g)}, ${lift(b)}, ${alpha})`;
}
