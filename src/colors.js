/*
 * Living colours. A look is five hues, from the tip (first) to the mouth (last).
 * Hues only ever move forward around the colour wheel, so two looks blend through
 * clean in-between colours and never through grey. The mouth changes first and the
 * change flows down to the tip, together with the streaks.
 */
const STOPS = [0.06, 0.19, 0.4, 0.68, 1.0];
export const LOOKS = [
  [25, 52, 112, 165, 212],      // orange, yellow, green, aqua, blue
  [58, 128, 172, 200, 250],     // lime, green, teal, sky, indigo
  [168, 198, 232, 272, 302],    // teal, sky, blue, violet, magenta
  [212, 262, 298, 326, 350],    // blue, violet, magenta, pink, rose
  [288, 324, 350, 374, 398],    // purple, pink, red, orange, amber
  [334, 360, 380, 404, 470],    // rose, red, orange, gold, green
];
export const SECONDS_PER_LOOK = 8;
const LAG = 0.45;               // how far the tip runs behind the mouth, in looks

/** Shared uniform: every shader that includes the funnel GLSL uses it. */
export const hues = { value: new Float32Array(LOOKS[0]) };

function hueOf(stop, phase) {
  const n = LOOKS.length, i = Math.floor(phase), k = phase - i;
  const at = (j) => LOOKS[((j % n) + n) % n][stop] + 360 * Math.floor(j / n);
  const e = k * 0.5 + 0.5 * k * k * (3 - 2 * k);      // lingers a little on each look, never stops
  return at(i) + (at(i + 1) - at(i)) * e;
}

/** phase: 0 = first look, 1 = second look, ... */
export function setPhase(phase) {
  for (let s = 0; s < 5; s++) {
    const h = hueOf(s, phase - LAG * (1 - STOPS[s]));
    hues.value[s] = h;
  }
  // keep the numbers small for phone GPUs: shift all five by the same full turns
  const turns = 360 * Math.floor(hues.value[0] / 360);
  if (turns) for (let s = 0; s < 5; s++) hues.value[s] -= turns;
}
export function updateColors(time) { setPhase(time / SECONDS_PER_LOOK); }

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** Same colour as the shader's hueColor(): writes r, g, b (0..1) into out. */
export function hueColor(h, out = [0, 0, 0]) {
  for (let i = 0; i < 3; i++) {
    const m = (((h / 60 + [0, 4, 2][i]) % 6) + 6) % 6;
    const c = clamp01(Math.abs(m - 3) - 1);
    out[i] = c * c * (3 - 2 * c);
  }
  const w = 0.04 + 0.16 * out[2] * (1 - out[1]);
  for (let i = 0; i < 3; i++) out[i] += (1 - out[i]) * w;
  return out;
}
/** The colour the tornado has right now at height t (0 tip, 1 mouth). */
export function colorAt(t, out = [0, 0, 0]) {
  const u = hues.value;
  let h = u[0] + (u[1] - u[0]) * smooth(0.05, 0.19, t);
  h += (u[2] - h) * smooth(0.17, 0.40, t);
  h += (u[3] - h) * smooth(0.38, 0.68, t);
  h += (u[4] - h) * smooth(0.66, 1.0, t);
  return hueColor(h, out);
}
