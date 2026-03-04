/** HintBox — bottom-right interaction hints. */
import React from 'react';
import useStore from '../../store/useStore';
import StarBorder from './StarBorder';

const HINTS = [
  { symbol: '⟳', label: 'DRAG — Rotate' },
  { symbol: '⇕', label: 'SCROLL — Zoom' },
  { symbol: '✦', label: 'CLICK — Explore' },
];

export default function HintBox() {
  const loaded = useStore((s) => s.loaded);
  const panelOpen = useStore((s) => s.panelOpen);

  return (
    <aside
      id="hint-box"
      className={loaded && !panelOpen ? 'show' : ''}
      aria-label="Interaction hints"
    >
      {HINTS.map(({ symbol, label }) => (
        <StarBorder key={label} count={8} style={{ marginBottom: '0.35rem' }}>
          <span style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            justifyContent: 'flex-end',
            padding: '0.35rem 0.75rem',
          }}>
            <span style={{ color: 'var(--color-primary)', fontSize: '0.62rem', opacity: 0.85, textShadow: '0 0 8px rgba(232, 196, 108, 0.5)' }}>{symbol}</span>
            <span>{label}</span>
          </span>
        </StarBorder>
      ))}
    </aside>
  );
}
