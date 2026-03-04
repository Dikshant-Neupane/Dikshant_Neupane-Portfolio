/** Atmosphere — SVG film-grain overlay + vignette. */
import React, { useRef, useEffect } from 'react';

export default function Atmosphere() {
  const turbRef  = useRef(null);

  /* Cycle grain seed via interval (~7 frames at 60 fps ≈ 116 ms) */
  useEffect(() => {
    const id = setInterval(() => {
      if (turbRef.current) {
        turbRef.current.setAttribute('seed', (Math.random() * 100) | 0);
      }
    }, 116);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* Film grain — SVG feTurbulence noise */}
      <svg id="grain" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <filter id="noise-filter">
          <feTurbulence
            ref={turbRef}
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="4"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-filter)" />
      </svg>

      {/* Vignette */}
      <div id="vignette" aria-hidden="true" />
    </>
  );
}
