import * as THREE from 'three';

// One shared round, soft-glow texture for every point sprite / sprite.
let tex = null;
export function glowTexture() {
  if (tex) return tex;
  const s = 64;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.18, 'rgba(255,255,255,0.85)');
  grd.addColorStop(0.45, 'rgba(255,255,255,0.28)');
  grd.addColorStop(0.75, 'rgba(255,255,255,0.06)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, s, s);
  tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  return tex;
}

// GLSL helper: soft round sprite + clamp (half-float targets overflow to Inf,
// and an Inf/NaN pixel turns into a square block once bloom blurs it).
export const spriteGlsl = /* glsl */ `
  uniform sampler2D uSprite;
  float spriteMask() { return texture2D(uSprite, gl_PointCoord).a; }
  vec3 safeColor(vec3 c) { return clamp(c, 0.0, 32.0); }
`;
