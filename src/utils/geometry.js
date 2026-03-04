/** Geometry factory — maps string keys to BufferGeometry. */
import * as THREE from 'three';

export function makeGeometry(type, radius) {
  const r = radius;
  switch (type) {
    case 'Sphere':       return new THREE.SphereGeometry(r, 48, 48);
    case 'Icosahedron':  return new THREE.IcosahedronGeometry(r, 1);
    case 'Octahedron':   return new THREE.OctahedronGeometry(r, 1);
    case 'Torus':        return new THREE.TorusGeometry(r, r * 0.38, 24, 48);
    case 'Dodecahedron': return new THREE.DodecahedronGeometry(r, 1);
    case 'TorusKnot':    return new THREE.TorusKnotGeometry(r * 0.7, r * 0.22, 100, 16);
    default:
      console.warn(`[makeGeometry] Unknown type "${type}", falling back to Sphere.`);
      return new THREE.SphereGeometry(r, 48, 48);
  }
}
