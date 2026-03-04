/** OrbitRings — faint circular path lines for each planet's orbit. */
import React, { useMemo } from 'react';
import * as THREE from 'three';
import PLANETS from '../../config/planets';

function OrbitRings() {
  const rings = useMemo(
    () =>
      PLANETS.map((def) => {
        const SEG = 192;
        const pts = [];
        const arc = [];                         // leading-arc highlight
        const ARC_FRAC = 0.18;                   // 18 % of ring is bright

        for (let j = 0; j <= SEG; j++) {
          const a = (j / SEG) * Math.PI * 2;
          const v = new THREE.Vector3(Math.cos(a) * def.dist, 0, Math.sin(a) * def.dist);
          pts.push(v);
          if (j / SEG < ARC_FRAC) arc.push(v.clone());
        }

        return {
          name: def.name,
          hex: def.hex,
          basGeo: new THREE.BufferGeometry().setFromPoints(pts),
          arcGeo: new THREE.BufferGeometry().setFromPoints(arc),
        };
      }),
    [],
  );

  return (
    <>
      {rings.map((r) => (
        <React.Fragment key={r.name}>
          {/* Base faint ring */}
          <lineLoop geometry={r.basGeo}>
            <lineBasicMaterial color={0xffffff} transparent opacity={0.12} depthWrite={false} />
          </lineLoop>
          {/* Bright leading arc for planet color identity */}
          <line geometry={r.arcGeo}>
            <lineBasicMaterial color={r.hex} transparent opacity={0.45} depthWrite={false} />
          </line>
        </React.Fragment>
      ))}
    </>
  );
}

export default React.memo(OrbitRings);
