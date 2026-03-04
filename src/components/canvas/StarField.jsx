/** StarField — 8 000 vertex-coloured points with slow drift. */
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { STARS } from '../../config/camera';
import { HEX } from '../../config/colors';

function StarField() {
  const ref = useRef();

  /** Palette sampled randomly per-star. */
  const palette = useMemo(() => [
    new THREE.Color(HEX.WHITE),
    new THREE.Color(HEX.PRIMARY),
    new THREE.Color(HEX.QUATERNARY),
    new THREE.Color(HEX.TERTIARY),
  ], []);

  /** Precompute attribute arrays once. */
  const { positions, colors, sizes } = useMemo(() => {
    const N   = STARS.COUNT;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const siz = new Float32Array(N);

    for (let i = 0; i < N; i++) {
      const r     = STARS.R_MIN + Math.random() * (STARS.R_MAX - STARS.R_MIN);
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);

      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[(Math.random() * palette.length) | 0];
      col[i * 3] = c.r;  col[i * 3 + 1] = c.g;  col[i * 3 + 2] = c.b;

      const giant = Math.random() < STARS.GIANT_P;
      siz[i] = giant
        ? STARS.GIANT_MIN + Math.random() * (STARS.GIANT_MAX - STARS.GIANT_MIN)
        : STARS.NORM_MIN  + Math.random() * (STARS.NORM_MAX  - STARS.NORM_MIN);
    }
    return { positions: pos, colors: col, sizes: siz };
  }, [palette]);

  /** Slow drift rotation. */
  useFrame(() => {
    if (ref.current) ref.current.rotation.y += STARS.DRIFT;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={STARS.COUNT} itemSize={3} />
        <bufferAttribute attach="attributes-color"    array={colors}    count={STARS.COUNT} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={STARS.PT_SIZE}
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

export default React.memo(StarField);
