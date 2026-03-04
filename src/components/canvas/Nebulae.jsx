/** Nebulae — 5 additive-blended atmospheric clouds with sinusoidal drift. */
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { HEX } from '../../config/colors';

const NEBULA_DATA = [
  { color: HEX.PRIMARY, i: 0 },
  { color: HEX.TERTIARY, i: 1 },
  { color: HEX.QUATERNARY, i: 2 },
  { color: HEX.SECONDARY, i: 3 },
  { color: HEX.QUINARY, i: 4 },
];

function Nebulae() {
  const refs = useRef([]);

  const items = useMemo(
    () =>
      NEBULA_DATA.map(({ color, i }) => {
        const a = (i / NEBULA_DATA.length) * Math.PI * 2;
        return {
          key: i,
          color,
          radius: 14 + i * 5,
          position: [Math.cos(a) * 38, (i - 2) * 5, -42 - i * 9],
          scale: [2.4 + i * 0.4, 1.6 + i * 0.2, 2.4 + i * 0.4],
          driftAmp: 0.5 + i * 0.2,
          driftSpd: 0.08 + i * 0.03,
          driftPhs: i * 1.3,
        };
      }),
    [],
  );

  /* Slow sinusoidal drift per nebula */
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const item = items[i];
      mesh.position.y = item.position[1] + Math.sin(t * item.driftSpd + item.driftPhs) * item.driftAmp;
      mesh.position.x = item.position[0] + Math.cos(t * item.driftSpd * 0.7 + item.driftPhs) * item.driftAmp * 0.5;
    });
  });

  return (
    <>
      {items.map((n, i) => (
        <mesh
          key={n.key}
          ref={(el) => (refs.current[i] = el)}
          position={n.position}
          scale={n.scale}
        >
          <sphereGeometry args={[n.radius, 12, 12]} />
          <meshBasicMaterial
            color={n.color}
            transparent
            opacity={0.02}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </>
  );
}

export default React.memo(Nebulae);
