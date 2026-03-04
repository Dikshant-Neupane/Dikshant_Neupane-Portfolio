/** ShootingStars — imperative THREE.Line pool with spawn/fly/fade lifecycle. */
import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SHOOTING } from '../../config/camera';
import { HEX } from '../../config/colors';

/**
 * @typedef  {Object} Star
 * @property {THREE.Line}    line
 * @property {number}        age
 * @property {number}        maxAge
 * @property {THREE.Vector3} vel
 */

export default function ShootingStars() {
  const { scene } = useThree();
  /** @type {React.MutableRefObject<Star[]>} */
  const pool  = useRef([]);
  const timer = useRef(0);

  /** Spawn a new shooting star. */
  function spawn() {
    const x  = (Math.random() - 0.5) * 120;
    const y  = 30 + Math.random() * 40;
    const z  = (Math.random() - 0.5) * 80;
    const dx = (Math.random() - 0.5) * 2;
    const dy = -1.2 - Math.random() * 0.8;
    const dz = (Math.random() - 0.5) * 0.5;

    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(x, y, z),
      new THREE.Vector3(x + dx * 4, y + dy * 4, z + dz * 4),
    ]);
    const mat = new THREE.LineBasicMaterial({
      color: HEX.WHITE, transparent: true, opacity: 0, depthWrite: false,
    });
    const line = new THREE.Line(geo, mat);
    scene.add(line);
    pool.current.push({ line, age: 0, maxAge: SHOOTING.MAX_AGE, vel: new THREE.Vector3(dx, dy, dz) });
  }

  useFrame(() => {
    /* Spawn timer */
    if (++timer.current > SHOOTING.INTERVAL) { spawn(); timer.current = 0; }

    /* Tick each star */
    const arr = pool.current;
    for (let i = arr.length - 1; i >= 0; i--) {
      const s = arr[i];
      s.age++;
      const t  = s.age / s.maxAge;
      const fi = SHOOTING.FADE_IN;
      s.line.material.opacity = Math.max(0, t < fi ? t / fi : (1 - t) / (1 - fi));

      const p = s.line.geometry.attributes.position.array;
      p[0] += s.vel.x; p[1] += s.vel.y; p[2] += s.vel.z;
      p[3] += s.vel.x; p[4] += s.vel.y; p[5] += s.vel.z;
      s.line.geometry.attributes.position.needsUpdate = true;

      if (s.age >= s.maxAge) {
        scene.remove(s.line);
        s.line.geometry.dispose();
        s.line.material.dispose();
        arr.splice(i, 1);
      }
    }
  });

  return null;
}
