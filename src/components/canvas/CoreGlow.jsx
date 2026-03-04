/** CoreGlow — central pulsing sun with sphere + glow sprites + corona ring. */
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { HEX } from '../../config/colors';
import { createGlowTexture } from '../../utils/textures';

/* Shared circular glow maps for the sun sprites */
const GLOW_MAP_CLOSE = createGlowTexture(128);
const GLOW_MAP_CORONA = createGlowTexture(64);

function CoreGlow() {
  const meshRef = useRef();
  const glowRef = useRef();
  const coronaRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    /* Inner sphere pulse */
    if (meshRef.current) {
      meshRef.current.material.opacity = 0.55 + Math.sin(t * 1.6) * 0.12;
    }

    /* Close glow sprite */
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.15 + Math.sin(t * 1.3) * 0.05;
      glowRef.current.scale.setScalar(6.5 + Math.sin(t * 0.9) * 0.6);
    }

    /* Wide corona sprite — breathes slowly */
    if (coronaRef.current) {
      coronaRef.current.material.opacity = 0.05 + Math.sin(t * 0.5) * 0.02;
      coronaRef.current.scale.setScalar(14 + Math.sin(t * 0.4) * 1.5);
    }

    /* Corona ring — slow Y rotation */
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.003;
      ringRef.current.material.opacity = 0.06 + Math.sin(t * 0.7) * 0.02;
    }
  });

  return (
    <>
      {/* Inner solid sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.38, 16, 16]} />
        <meshBasicMaterial
          color={HEX.PRIMARY}
          transparent
          opacity={0.65}
          depthWrite={false}
        />
      </mesh>

      {/* Close glow */}
      <sprite ref={glowRef} scale={[7, 7, 1]}>
        <spriteMaterial
          map={GLOW_MAP_CLOSE}
          color={HEX.PRIMARY}
          transparent
          opacity={0.18}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {/* Wide corona */}
      <sprite ref={coronaRef} scale={[14, 14, 1]}>
        <spriteMaterial
          map={GLOW_MAP_CORONA}
          color={HEX.QUATERNARY}
          transparent
          opacity={0.06}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {/* Flat ring halo */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 2.6, 64]} />
        <meshBasicMaterial
          color={HEX.PRIMARY}
          transparent
          opacity={0.07}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  );
}

export default React.memo(CoreGlow);
