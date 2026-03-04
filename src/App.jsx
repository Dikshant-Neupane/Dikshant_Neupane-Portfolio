/**
 * @fileoverview  App — root component composing the R3F Canvas with
 *               all HTML overlay layers.
 *
 * ┌────────────────────────────────┐
 * │  Atmosphere (grain + vignette) │  z: 900-901
 * │  CustomCursor (dot/ring/trail) │  z: 9997-9999
 * │  Loader                        │  z: 2000
 * │  Navbar                        │  z: 800
 * │  Hero                          │  z: 700
 * │  HintBox                       │  z: 700
 * │  SidePanel                     │  z: 1100
 * │  ┌──────────────────────────┐  │
 * │  │  R3F Canvas              │  │  z: 1
 * │  │   └ Experience           │  │
 * │  └──────────────────────────┘  │
 * └────────────────────────────────┘
 *
 * @module App
 */
import React from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMERA } from './config/camera';
import Experience from './components/canvas/Experience';
import Loader from './components/ui/Loader';
import Navbar from './components/ui/Navbar';
import Hero from './components/ui/Hero';
import HintBox from './components/ui/HintBox';
import SidePanel from './components/ui/SidePanel';
import CustomCursor from './components/ui/CustomCursor';
import Atmosphere from './components/ui/Atmosphere';

export default function App() {
  return (
    <>
      {/* ── R3F Canvas (Full-screen, z-index: 1) ── */}
      <Canvas
        style={{ position: 'fixed', inset: 0, zIndex: 1 }}
        gl={{
          antialias: true,
          alpha: true,          // transparent canvas background
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        camera={{
          fov: 48,
          near: 0.1,
          far: 500,
          position: [0, 4, CAMERA.INIT_Z],
        }}
        dpr={[1, 2]}
        raycaster={{ params: { Points: { threshold: 0.5 } } }}
      >
        <Experience />
      </Canvas>

      {/* ── HTML Overlay Layers ── */}
      <Atmosphere />
      <CustomCursor />
      <Loader />
      <Navbar />
      <Hero />
      <HintBox />
      <SidePanel />
    </>
  );
}
