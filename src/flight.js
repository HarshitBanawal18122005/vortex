import * as THREE from 'three';
import { palette } from './funnel.js';
import { glowTexture, spriteGlsl } from './glow.js';

/*
 * A freshly submitted idea: its text appears as a glowing label at the input,
 * then swoops into the tornado as a streak and hands over to its comet.
 */

const DURATION = 1.45;
const TRAIL = 70;

function textTexture(text, rgb) {
  const label = text.length > 48 ? text.slice(0, 47) + '…' : text;
  const font = '600 56px ui-sans-serif, -apple-system, "Segoe UI", Roboto, sans-serif';
  const c = document.createElement('canvas');
  const g = c.getContext('2d');
  g.font = font;
  const w = Math.ceil(g.measureText(label).width) + 80;
  c.width = Math.min(2048, w);
  c.height = 120;
  g.font = font;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const col = `rgb(${rgb.map((v) => Math.round(80 + v * 175)).join(',')})`;
  g.shadowColor = col;
  g.shadowBlur = 24;
  g.fillStyle = col;
  g.fillText(label, c.width / 2, 60);
  g.shadowBlur = 0;
  g.fillStyle = '#fff';
  g.fillText(label, c.width / 2, 60);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { tex, aspect: c.width / c.height };
}

const trailVert = /* glsl */ `
  attribute float aAge;
  uniform float uScale;
  uniform float uSize;
  varying float vAge;
  void main() {
    vAge = aAge;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (1.0 - 0.8 * aAge) * uScale / -mv.z;
  }
`;
const trailFrag = /* glsl */ `
  ${spriteGlsl}
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAge;
  void main() {
    float a = spriteMask() * pow(1.0 - vAge, 1.5) * uOpacity;
    vec3 c = mix(uColor, vec3(1.0), 0.5 * (1.0 - vAge));
    gl_FragColor = vec4(safeColor(c * a * 1.6), 1.0);
  }
`;

export class Flight {
  constructor({ idea, start, onLand }) {
    this.idea = idea;
    this.start = start.clone();
    this.onLand = onLand;
    this.age = 0;
    this.done = false;
    this.side = Math.random() < 0.5 ? -1 : 1;

    const rgb = palette(idea.orbitT);
    this.color = new THREE.Color(rgb[0], rgb[1], rgb[2]);

    const { tex, aspect } = textTexture(idea.title, rgb);
    this.aspect = aspect;
    this.sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, color: new THREE.Color(0.55, 0.55, 0.55), transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.sprite.renderOrder = 3;

    this.history = new Float32Array(TRAIL * 3);
    for (let i = 0; i < TRAIL; i++) this.history.set([start.x, start.y, start.z], i * 3);
    const age = new Float32Array(TRAIL);
    for (let i = 0; i < TRAIL; i++) age[i] = i / (TRAIL - 1);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.history, 3));
    geo.setAttribute('aAge', new THREE.BufferAttribute(age, 1));
    this.trail = new THREE.Points(geo, new THREE.ShaderMaterial({
      uniforms: {
        uScale: { value: 500 }, uSize: { value: 0.12 },
        uColor: { value: this.color }, uOpacity: { value: 0 }, uSprite: { value: glowTexture() },
      },
      vertexShader: trailVert, fragmentShader: trailFrag,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.trail.frustumCulled = false;
    this.trail.renderOrder = 3;

    this.group = new THREE.Group();
    this.group.add(this.trail, this.sprite);
    this.pos = new THREE.Vector3();
    this.ctrl = new THREE.Vector3();
  }

  /** target: current comet head position (it moves every frame) */
  update(dt, target, scale) {
    if (this.done) return;
    this.age += dt;
    const x = Math.min(1, this.age / DURATION);
    // short float at the input, then accelerate into the vortex
    const u = x < 0.12 ? 0 : (() => { const k = (x - 0.12) / 0.88; return k * k * (3 - 2 * k) * 0.35 + k * k * 0.65; })();

    // quadratic bezier: start -> swoop to the side & up -> moving target
    this.ctrl.set(
      (this.start.x + target.x) / 2 + this.side * 3.2,
      Math.max(this.start.y, target.y) + 1.5,
      (this.start.z + target.z) / 2 + 1.5
    );
    const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u;
    this.pos.set(
      a * this.start.x + b * this.ctrl.x + c * target.x,
      a * this.start.y + b * this.ctrl.y + c * target.y,
      a * this.start.z + b * this.ctrl.z + c * target.z
    );

    // label: pops in, shrinks and fades as it becomes a streak
    const pop = Math.min(1, this.age / 0.18);
    const h = (0.22 - 0.17 * u) * (0.7 + 0.3 * pop);
    this.sprite.position.copy(this.pos);
    this.sprite.scale.set(h * this.aspect, h, 1);
    this.sprite.material.opacity = pop * (1 - THREE.MathUtils.smoothstep(x, 0.35, 0.8));

    // streak trail follows the head
    this.history.copyWithin(3, 0, (TRAIL - 1) * 3);
    this.history[0] = this.pos.x; this.history[1] = this.pos.y; this.history[2] = this.pos.z;
    this.trail.geometry.attributes.position.needsUpdate = true;
    const tu = this.trail.material.uniforms;
    tu.uScale.value = scale;
    tu.uOpacity.value = THREE.MathUtils.smoothstep(x, 0.1, 0.3) * (1 - THREE.MathUtils.smoothstep(x, 0.9, 1.0));

    if (x >= 1) this.finish();
  }

  finish() {
    if (this.done) return;
    this.done = true;
    this.onLand?.(this.idea);
  }

  dispose() {
    this.group.removeFromParent();
    this.sprite.material.map.dispose();
    this.sprite.material.dispose();
    this.trail.geometry.dispose();
    this.trail.material.dispose();
  }
}
