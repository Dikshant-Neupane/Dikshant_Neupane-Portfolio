/** CustomCursor — dot + ring overlay, GPU-composited via transform. */
import React, { useRef, useEffect } from 'react';
import useStore from '../../store/useStore';

export default function CustomCursor() {
  const dotRef   = useRef(null);
  const ringRef  = useRef(null);
  const mouseRef = useRef({ x: -100, y: -100 });
  const ringPos  = useRef({ x: -100, y: -100 });

  /* ── Track mouse ── */
  useEffect(() => {
    const move = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);

  /* ── Animation loop (no React re-renders) ── */
  useEffect(() => {
    let raf;
    let prevHovered = false;
    const loop = () => {
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const hovered = useStore.getState().hoveredPlanet !== null;

      // Dot — immediate follow via transform (GPU layer)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx - 2.5}px, ${my - 2.5}px, 0)`;
        if (hovered !== prevHovered) dotRef.current.classList.toggle('hover', hovered);
      }

      // Ring — snappy lagging follow via transform (GPU layer)
      const rp = ringPos.current;
      rp.x += (mx - rp.x) * 0.24;
      rp.y += (my - rp.y) * 0.24;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rp.x - 19}px, ${rp.y - 19}px, 0)`;
        if (hovered !== prevHovered) ringRef.current.classList.toggle('hover', hovered);
      }

      prevHovered = hovered;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <div id="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div id="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  );
}
