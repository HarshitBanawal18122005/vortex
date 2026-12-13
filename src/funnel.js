// Shared funnel geometry & colours, in JS and GLSL, so CPU-side effects
// (flying ideas, comets, camera dive) line up exactly with the GPU streaks.

export const BOTTOM = -4.6;
export const HEIGHT = 9.5;
export const SWIRL = 1.7;        // tangential speed: omega = SWIRL / (r + R0)
export const R0 = 0.12;
export const TILT = 0.34;        // whole vortex leans its mouth toward the camera (radians)

export const glsl = /* glsl */ `
  const float SWIRL = ${SWIRL.toFixed(4)};
  const float R0 = ${R0.toFixed(4)};
  float funnelRadius(float t) { return 0.08 + 0.3 * t + 3.1 * pow(t, 2.4); }
  // angular speed ~ 1/radius: fast rings at the tip, slow sweep at the mouth
  float funnelOmega(float t) { return SWIRL / (funnelRadius(t) + R0); }
  vec3 funnelCenter(float t, float time) {
    float whip = pow(1.0 - t, 1.6);
    return vec3(
      sin(time * 0.7 + t * 2.6) * 0.42 * whip + sin(time * 0.23) * 0.35 * t + 0.3 * t,
      0.0,
      cos(time * 0.55 + t * 3.1) * 0.28 * whip + cos(time * 0.19) * 0.22 * t
    );
  }
  vec3 palette(float t) {
    vec3 c = vec3(1.0, 1.0, 1.0);                                    // white-hot core
    c = mix(c, vec3(1.0, 0.04, 0.0),  smoothstep(0.0, 0.06, t));     // red
    c = mix(c, vec3(1.0, 0.35, 0.0),  smoothstep(0.06, 0.16, t));    // orange
    c = mix(c, vec3(1.0, 0.85, 0.0),  smoothstep(0.16, 0.3, t));     // yellow
    c = mix(c, vec3(0.1, 1.0, 0.08),  smoothstep(0.3, 0.48, t));     // green
    c = mix(c, vec3(0.0, 0.9, 1.0),   smoothstep(0.48, 0.68, t));    // cyan
    c = mix(c, vec3(0.05, 0.2, 1.0),  smoothstep(0.68, 0.92, t));    // blue
    return c;
  }
`;

export function funnelRadius(t) { return 0.08 + 0.3 * t + 3.1 * Math.pow(t, 2.4); }
export function funnelOmega(t) { return SWIRL / (funnelRadius(t) + R0); }

export function funnelCenter(t, time, out) {
  const whip = Math.pow(1 - t, 1.6);
  out.x = Math.sin(time * 0.7 + t * 2.6) * 0.42 * whip + Math.sin(time * 0.23) * 0.35 * t + 0.3 * t;
  out.y = 0;
  out.z = Math.cos(time * 0.55 + t * 3.1) * 0.28 * whip + Math.cos(time * 0.19) * 0.22 * t;
  return out;
}

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

/** Same rainbow as the shader: returns [r,g,b] 0..1 */
export function palette(t) {
  let c = [1, 1, 1];
  c = mix3(c, [1, 0.04, 0], smooth(0, 0.06, t));
  c = mix3(c, [1, 0.35, 0], smooth(0.06, 0.16, t));
  c = mix3(c, [1, 0.85, 0], smooth(0.16, 0.3, t));
  c = mix3(c, [0.1, 1, 0.08], smooth(0.3, 0.48, t));
  c = mix3(c, [0, 0.9, 1], smooth(0.48, 0.68, t));
  c = mix3(c, [0.05, 0.2, 1], smooth(0.68, 0.92, t));
  return c;
}

/** CSS colour string for an idea's orbit height (lifted a little for UI legibility) */
export function ideaCss(t, alpha = 1) {
  const [r, g, b] = palette(t);
  const lift = (v) => Math.round(Math.min(255, (0.2 + 0.8 * v) * 255));
  return `rgba(${lift(r)}, ${lift(g)}, ${lift(b)}, ${alpha})`;
}
