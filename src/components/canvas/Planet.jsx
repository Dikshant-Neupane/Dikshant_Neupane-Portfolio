/** Planet — mesh + glow sprite + halo ring + HTML label. */
import React, { useRef, useMemo, useCallback, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Html } from '@react-three/drei';
import { HOVER } from '../../config/camera';
import { makeGeometry } from '../../utils/geometry';
import { createPlanetTexture, createGlowTexture } from '../../utils/textures';
import useStore from '../../store/useStore';
import PLANETS from '../../config/planets';

/* Shared glow sprite map — one canvas texture for all planets */
const GLOW_MAP = createGlowTexture(128);

/**
 * @param {{ def: import('../../config/planets').PlanetDef, index: number }} props
 */
function Planet({ def, index }) {
  const meshRef = useRef();
  const glowRef = useRef();
  const haloRef = useRef();
  const hitRef = useRef();
  const labelRef = useRef();
  const angleRef = useRef((index / PLANETS.length) * Math.PI * 2);
  const haloData = useRef({ scale: 1, active: false });
  const { camera } = useThree();

  /* ── Memoised geometry + texture + colour ── */
  const geometry = useMemo(() => makeGeometry(def.geo, def.radius), [def.geo, def.radius]);
  const texture = useMemo(() => createPlanetTexture(def.color, (index + 1) * 7919), [def.color, index]);
  const emissiveColor = useMemo(() => new THREE.Color(def.hex), [def.hex]);
  const _wp = useMemo(() => new THREE.Vector3(), []);

  /* ── Geometry disposal on unmount to prevent GPU leaks ── */
  useEffect(() => () => geometry.dispose(), [geometry]);

  /* ── Hover handlers (R3F pointer events) ── */
  const hoverPlanet = useStore((s) => s.hoverPlanet);
  const openPanel = useStore((s) => s.openPanel);
  const hoveredIdx = useStore((s) => s.hoveredPlanet);

  const onPointerOver = useCallback((e) => {
    e.stopPropagation();
    hoverPlanet(index);
  }, [hoverPlanet, index]);

  const onPointerOut = useCallback((e) => {
    e.stopPropagation();
    hoverPlanet(null);
  }, [hoverPlanet]);

  const onClick = useCallback((e) => {
    e.stopPropagation();
    if (meshRef.current) {
      meshRef.current.getWorldPosition(_wp);
      openPanel(index, _wp);
    }
  }, [openPanel, index, _wp]);

  /* ── Per-frame animation ── */
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const mesh = meshRef.current;
    const glow = glowRef.current;
    const halo = haloRef.current;
    if (!mesh) return;

    const isHovered = useStore.getState().hoveredPlanet === index;

    /* Self-rotation */
    const spin = def.selfSpin ?? def.speed * 2;
    mesh.rotation.y += spin;
    mesh.rotation.x += spin * 0.25;

    /* Orbit */
    angleRef.current += def.speed;
    mesh.position.x = Math.cos(angleRef.current) * def.dist;
    mesh.position.z = Math.sin(angleRef.current) * def.dist + (def.zOff || 0);
    mesh.position.y = def.yOff + Math.sin(t * 0.5 + index) * 0.15;

    /* Emissive lerp */
    const tgtE = isHovered ? HOVER.EMISSIVE_HOVER : HOVER.EMISSIVE_REST;
    mesh.material.emissiveIntensity += (tgtE - mesh.material.emissiveIntensity) * HOVER.LERP;

    /* Scale lerp */
    const tgtS = isHovered ? HOVER.SCALE_HOVER : HOVER.SCALE_REST;
    const cs = mesh.scale.x;
    mesh.scale.setScalar(cs + (tgtS - cs) * HOVER.LERP);

    /* Glow sprite */
    if (glow) {
      glow.position.copy(mesh.position);
      glow.material.opacity = HOVER.GLOW_BASE + (mesh.material.emissiveIntensity - HOVER.EMISSIVE_REST) * HOVER.GLOW_K;
    }

    /* Label group — track mesh position */
    if (labelRef.current) {
      labelRef.current.position.copy(mesh.position);
    }

    /* Hit sphere — track mesh position */
    if (hitRef.current) {
      hitRef.current.position.copy(mesh.position);
      hitRef.current.scale.setScalar(mesh.scale.x);
    }

    /* Halo ring */
    if (halo) {
      halo.position.copy(mesh.position);
      halo.lookAt(camera.position);
      const hd = haloData.current;
      hd.active = isHovered;
      if (hd.active) {
        hd.scale += 0.03;
        halo.material.opacity = Math.max(0, 0.35 - hd.scale * 0.08);
        if (halo.material.opacity <= 0) { hd.scale = 1; halo.material.opacity = 0.35; }
      } else {
        halo.material.opacity += (0 - halo.material.opacity) * 0.1;
        hd.scale += (1 - hd.scale) * 0.1;
      }
      halo.scale.setScalar(hd.scale);
    }
  });

  /* Invisible hitbox sphere for reliable raycasting on irregular geometries */
  const hitGeo = useMemo(() => new THREE.SphereGeometry(def.radius * 1.3, 8, 8), [def.radius]);

  const isHovered = hoveredIdx === index;

  return (
    <>
      {/* ── Invisible hit sphere for pointer events ── */}
      <mesh
        ref={hitRef}
        geometry={hitGeo}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
        onClick={onClick}
        visible={false}
      />

      {/* ── Main mesh ── */}
      <mesh
        ref={meshRef}
        geometry={geometry}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
        onClick={onClick}
      >
        <meshStandardMaterial
          map={texture}
          emissive={emissiveColor}
          emissiveIntensity={0.3}
          roughness={0.4}
          metalness={0.08}
        />
      </mesh>

      {/* ── HTML label (drei) — only mounts when hovered ── */}
      {isHovered && (
        <group ref={labelRef}>
          <Html
            center
            distanceFactor={22}
            style={{
              pointerEvents: 'auto',
              background: 'transparent',
            }}
          >
            <div
              className="planet-label"
              onClick={onClick}
            >
              <span className="dot" style={{ background: def.color }} />
              {def.name}
              <span className="idx">{def.idx}</span>
            </div>
          </Html>
        </group>
      )}

      {/* Glow sprite (additive billboard) */}
      <sprite ref={glowRef} scale={[def.radius * 3.2, def.radius * 3.2, 1]}>
        <spriteMaterial
          map={GLOW_MAP}
          color={emissiveColor}
          transparent
          opacity={HOVER.GLOW_BASE}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {/* ── Pulse halo ring ── */}
      <mesh ref={haloRef}>
        <ringGeometry args={[def.radius * 1.6, def.radius * 1.65, 64]} />
        <meshBasicMaterial
          color={def.hex}
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}

export default React.memo(Planet);
