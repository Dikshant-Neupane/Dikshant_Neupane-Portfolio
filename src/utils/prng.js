/**
 * @fileoverview  Mulberry32 — fast 32-bit seeded PRNG.
 * @module utils/prng
 */

/**
 * Create a deterministic PRNG suitable for procedural texture generation.
 *
 * @param   {number} seed  Integer seed value
 * @returns {() => number} Returns [0, 1) on each call
 */
export default function mulberry32(seed) {
  return function next() {
    seed |= 0;
    seed  = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t     = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
