/**
 * @fileoverview  Experience — root 3D composition.
 *
 * Adds lighting, then mounts every scene sub-component inside a
 * rotatable group that the CameraController drives.
 *
 * @module components/canvas/Experience
 */
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { HEX } from '../../config/colors';
import PLANETS from '../../config/planets';
import CameraController from './CameraController';
import Planet from './Planet';
import StarField from './StarField';
import Nebulae from './Nebulae';
import CoreGlow from './CoreGlow';
import ShootingStars from './ShootingStars';
import OrbitRings from './OrbitRings';

export default function Experience() {
  /** Ref shared with CameraController so it can mutate rotation */
  const groupRef = useRef();

  return (
    <>
      {/* ── Lighting: 3-point cinematic rig ── */}
      <ambientLight intensity={0.25} color={HEX.WHITE} />
      <directionalLight position={[10, 15, 20]} intensity={0.9} color={0xfff5e0} />
      <directionalLight position={[-15, -5, 10]} intensity={0.4} color={HEX.QUATERNARY} />
      <directionalLight position={[0, -10, -15]} intensity={0.35} color={HEX.TERTIARY} />
      <pointLight position={[6, 0, 0]} intensity={0.8} color={HEX.PRIMARY} distance={45} decay={2} />

      {/* ── Camera spring + drag + auto-spin ── */}
      <CameraController groupRef={groupRef} />

      {/* ── Rotatable scene group — offset right for composition ── */}
      <group ref={groupRef} position={[6, 0, 0]}>
        {PLANETS.map((def, i) => (
          <Planet key={def.name} def={def} index={i} />
        ))}
        <OrbitRings />
        <CoreGlow />
      </group>

      {/* ── Background layers (static, outside group) ── */}
      <StarField />
      <Nebulae />
      <ShootingStars />

      {/* ── Fog ── */}
      <fogExp2 attach="fog" args={[HEX.BG, 0.003]} />
    </>
  );
}
