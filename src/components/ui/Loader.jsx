/**
 * @fileoverview  Loader — cinematic splash screen with simulated progress.
 *
 * Advances a fake-progress counter then signals `setLoaded` in Zustand.
 * The screen fades out AND scales up slightly for a cinematic zoom-in reveal.
 *
 * @module components/ui/Loader
 */
import React, { useEffect, useRef } from 'react';
import useStore from '../../store/useStore';

const MESSAGES = [
  'Initialising universe…',
  'Sculpting nebulae…',
  'Placing planets…',
  'Loading portfolio data…',
  'Calibrating camera…',
  'All systems go ↗',
];

export default function Loader() {
  const loaded = useStore((s) => s.loaded);
  const loadProgress = useStore((s) => s.loadProgress);
  const setLoadProgress = useStore((s) => s.setLoadProgress);
  const setLoaded = useStore((s) => s.setLoaded);

  const progRef = useRef(0);
  const activeRef = useRef(false);

  useEffect(() => {
    /* Guard against StrictMode double-mount */
    if (activeRef.current) return;
    activeRef.current = true;

    function tick() {
      if (!activeRef.current) return;
      /* Non-linear progress: fast start, gentle ease at end */
      const remaining = 100 - progRef.current;
      const step = (1.8 + Math.random() * 3.2) * (remaining / 100 + 0.35);
      progRef.current = Math.min(100, progRef.current + step);
      setLoadProgress(progRef.current);

      if (progRef.current >= 100) {
        setTimeout(() => { if (activeRef.current) setLoaded(); }, 200);
      } else {
        setTimeout(tick, 18 + Math.random() * 30);
      }
    }

    const id = setTimeout(tick, 150);
    return () => { activeRef.current = false; clearTimeout(id); };
  }, [setLoadProgress, setLoaded]);

  const pct = loadProgress | 0;
  const msgIdx = Math.min((loadProgress / 18) | 0, MESSAGES.length - 1);

  return (
    <div
      id="loader"
      className={loaded ? 'done' : ''}
      role="progressbar"
      aria-label="Loading portfolio"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div id="loader-name">Dikshant Neupane</div>
      <div id="loader-subtitle">Portfolio · 2026</div>
      <div id="loader-bar-outer">
        <div id="loader-bar-inner" style={{ width: pct + '%' }} />
      </div>
      <div id="loader-pct">{pct}%</div>
      <div id="loader-status">{MESSAGES[msgIdx]}</div>
    </div>
  );
}
