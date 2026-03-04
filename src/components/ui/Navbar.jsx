/** Navbar — fixed top bar with logo, GPS ticker, status. */
import React, { useEffect, useRef } from 'react';
import useStore from '../../store/useStore';
import StarBorder from './StarBorder';

export default function Navbar() {
  const loaded = useStore((s) => s.loaded);
  const coordsRef = useRef(null);

  /* Jitter GPS last digits every ~330 ms via interval — no rAF needed */
  useEffect(() => {
    if (!loaded) return;
    const id = setInterval(() => {
      if (coordsRef.current) {
        const lat = (27.7172 + (Math.random() - 0.5) * 0.001).toFixed(4);
        const lon = (85.3240 + (Math.random() - 0.5) * 0.001).toFixed(4);
        coordsRef.current.textContent = `${lat}° N, ${lon}° E`;
      }
    }, 330);
    return () => clearInterval(id);
  }, [loaded]);

  return (
    <nav id="nav" className={loaded ? 'show' : ''} aria-label="Primary navigation">
      <div id="nav-logo" aria-label="DN — Dikshant Neupane">DN.</div>
      <div id="nav-right">
        <StarBorder count={8} speed={0.0002}>
          <span
            id="nav-coords"
            ref={coordsRef}
            aria-label="GPS coordinates"
            aria-live="off"
            style={{ padding: '0.25rem 0.5rem', display: 'inline-block' }}
          >
            27.7172° N, 85.3240° E
          </span>
        </StarBorder>
        <StarBorder count={6} speed={0.0003}>
          <span id="nav-status" role="status" aria-live="polite" style={{ padding: '0.25rem 0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <span id="nav-status-dot" aria-hidden="true" />
            Open to work
          </span>
        </StarBorder>
      </div>
    </nav>
  );
}
