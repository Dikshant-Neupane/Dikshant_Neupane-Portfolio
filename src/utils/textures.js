/** Procedural planet texture generator (Canvas 2D) + radial glow map. */
import * as THREE from 'three';
import mulberry32 from './prng';

/**
 * Generate a soft circular radial gradient sprite texture.
 * Used as the `map` on SpriteMaterial to eliminate the visible
 * square boundary that appears when no map is provided.
 *
 * @param   {number} [size=128]   Canvas resolution (power of 2)
 * @returns {THREE.CanvasTexture}
 */
export function createGlowTexture(size = 128) {
  const cvs = document.createElement('canvas');
  cvs.width = size;
  cvs.height = size;
  const ctx = cvs.getContext('2d');

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2;

  /* Radial gradient: opaque white at centre → fully transparent at edge */
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.25, 'rgba(255, 255, 255, 0.6)');
  grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.15)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(cvs);
  return tex;
}

/**
 * Lighten or darken a CSS hex colour by a factor (>1 = lighter, <1 = darker).
 * @param {string} hex  e.g. '#E8C46C'
 * @param {number} f
 * @returns {string}
 */
function shiftColor(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, ((n >> 16) & 0xff) * f) | 0;
  const g = Math.min(255, ((n >> 8) & 0xff) * f) | 0;
  const b = Math.min(255, (n & 0xff) * f) | 0;
  return `rgb(${r},${g},${b})`;
}

/**
 * Generate a 512×512 canvas texture.
 *
 * @param   {string} baseColor  CSS colour string (e.g. '#E8C46C')
 * @param   {number} seed       Integer seed for PRNG
 * @returns {THREE.CanvasTexture}
 */
export function createPlanetTexture(baseColor, seed) {
  const S = 512;
  const cvs = document.createElement('canvas');
  cvs.width = S; cvs.height = S;
  const ctx = cvs.getContext('2d');
  const rng = mulberry32(seed);

  /* 1. Two-tone gradient base (top=lighter, bottom=darker) */
  const baseGrad = ctx.createLinearGradient(0, 0, 0, S);
  baseGrad.addColorStop(0, shiftColor(baseColor, 1.25));
  baseGrad.addColorStop(0.5, baseColor);
  baseGrad.addColorStop(1, shiftColor(baseColor, 0.60));
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, S, S);

  /* 2. Horizontal surface bands */
  for (let i = 0; i < 4; i++) {
    const y = rng() * S;
    const h = 8 + rng() * 24;
    const band = ctx.createLinearGradient(0, y, 0, y + h);
    band.addColorStop(0, 'rgba(0,0,0,0)');
    band.addColorStop(0.5, `rgba(0,0,0,${0.05 + rng() * 0.12})`);
    band.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = band;
    ctx.fillRect(0, y, S, h);
  }

  /* 3. Dark crater patches */
  for (let i = 0; i < 20; i++) {
    const cx = rng() * S;
    const cy = rng() * S;
    const r = 12 + rng() * 70;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(0,0,0,${0.18 + rng() * 0.25})`);
    g.addColorStop(0.6, `rgba(0,0,0,${0.06 + rng() * 0.08})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  }

  /* 4. Lighter highlight patches (surface variation) */
  for (let i = 0; i < 6; i++) {
    const cx = rng() * S;
    const cy = rng() * S;
    const r = 20 + rng() * 60;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(255,255,255,${0.06 + rng() * 0.08})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  }

  /* 5. Specular highlight (upper-left, key light) */
  const sx = S * 0.3, sy = S * 0.28, sr = S * 0.42;
  const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr);
  sg.addColorStop(0, 'rgba(255,255,255,0.22)');
  sg.addColorStop(0.5, 'rgba(255,255,255,0.06)');
  sg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, S, S);

  /* 6. Terminator — dark limb on opposite side */
  const tg = ctx.createRadialGradient(S * 0.75, S * 0.75, S * 0.1, S * 0.75, S * 0.75, S * 0.7);
  tg.addColorStop(0, 'rgba(0,0,0,0)');
  tg.addColorStop(0.7, 'rgba(0,0,0,0)');
  tg.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = tg;
  ctx.fillRect(0, 0, S, S);

  const tex = new THREE.CanvasTexture(cvs);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
