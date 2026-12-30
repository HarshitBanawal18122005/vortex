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
// The base is not a point: the storm turns around an invisible black ball. Above
// T_BALL it is the funnel, below it the streaks wrap around and under the ball.
export const T_BALL = 0.118;       // height (0..1) of the ball's middle
export const BALL_R = 1.72;
export const BASE_R = BALL_R * 1.05;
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
  const float T_BALL = ${T_BALL.toFixed(4)};
  const float BALL_R = ${BALL_R.toFixed(4)};
  const float BASE_R = ${BASE_R.toFixed(4)};
  const float RING_TILT = -0.24;       // the ring leans toward the viewer
  uniform float uMouth;
  float funnelF(float t) { float a = 1.0 - t; return t + KK * (1.0 - a * a * a * a) / 4.0; }
  float funnelRadius(float t) {
    float k = max(t - T_BALL, 0.0) / (1.0 - T_BALL);
    return BASE_R + (uMouth + 0.34 - BASE_R) * (0.16 * k + 0.84 * pow(k, 1.75));
  }
  float funnelZ(float t) { return mix(1.0, ZQ, smoothstep(T_BALL, 0.55, t)); }      // round at the ball, squashed at the mouth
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
  // living colours: one hue (degrees) per height stop, moved every frame by colors.js
  uniform float uHue[5];
  vec3 hueColor(float h) {
    vec3 c = clamp(abs(mod(h / 60.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
    c = c * c * (3.0 - 2.0 * c);
    return mix(c, vec3(1.0), 0.04 + 0.16 * c.b * (1.0 - c.g));       // pure blue looks too dark on black
  }
  float hueAt(float t) {
    float h = mix(uHue[0], uHue[1], smoothstep(0.05, 0.19, t));
    h = mix(h, uHue[2], smoothstep(0.17, 0.40, t));
    h = mix(h, uHue[3], smoothstep(0.38, 0.68, t));
    return mix(h, uHue[4], smoothstep(0.66, 1.0, t));
  }
  vec3 palette(float t) { return hueColor(hueAt(t)); }

  vec3 ballCenter(float time) { return funnelCenter(T_BALL, time) + vec3(0.0, ${(BOTTOM + HEIGHT * T_BALL).toFixed(4)}, 0.0); }
  // dims what passes in front of the ball, so its round black face stays readable
  float overBall(vec3 v, vec3 ball) {
    vec3 d = normalize(v);
    float off = length(ball - d * dot(ball, d));
    return mix(0.2, 1.0, smoothstep(BALL_R * 0.62, BALL_R * 0.98, off));
  }
  // 1 = visible, 0 = behind the black ball (both points in view space)
  float pastBall(vec3 v, vec3 ball) {
    vec3 d = normalize(v);
    float s = dot(ball, d);
    float off = length(ball - d * s);
    return 1.0 - smoothstep(0.0, 0.35, length(v) - s) * (1.0 - smoothstep(BALL_R * 0.93, BALL_R, off));
  }
`;

export function funnelRadius(t) {
  const k = Math.max(t - T_BALL, 0) / (1 - T_BALL);
  return BASE_R + (mouth.value + 0.34 - BASE_R) * (0.16 * k + 0.84 * Math.pow(k, 1.75));
}
export function funnelZ(t) { return 1 + (ZQ - 1) * smooth(T_BALL, 0.55, t); }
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
