/** SidePanel — slide-in detail panel triggered by planet selection. */
import React, { useEffect, useCallback, useRef } from 'react';
import useStore from '../../store/useStore';
import PLANETS from '../../config/planets';
import PANEL_CONTENT from '../../config/content';
import { PLANET_ICONS } from '../../config/icons';

const DS_BAR_VALUES = [88, 82, 75, 78, 65, 85, 90, 70];
const DS_BAR_LABELS = ['EDA', 'ML', 'DL', 'NLP', 'CV', 'Stats', 'Viz', 'Deploy'];

export default function SidePanel() {
  const panelOpen = useStore((s) => s.panelOpen);
  const activePlanet = useStore((s) => s.activePlanet);
  const closePanel = useStore((s) => s.closePanel);

  const panelRef = useRef(null);
  const scrollFillRef = useRef(null);
  const chartBuilt = useRef(false);

  const def = activePlanet !== null ? PLANETS[activePlanet] : null;
  const data = def ? PANEL_CONTENT[def.name] : null;

  /* ── Animate skill bars + mini-chart on open ── */
  useEffect(() => {
    if (!panelOpen) {
      chartBuilt.current = false;   // reset so chart rebuilds next open
      return;
    }

    // Two rAF passes: one to let React paint, one to trigger transitions
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        /* Skill bars */
        document.querySelectorAll('.skill-bar-fill').forEach((el) => {
          el.style.width = el.dataset.w + '%';
        });

        /* Mini chart — rebuild every open to avoid stale nodes */
        const chart = document.getElementById('ds-chart');
        if (chart && !chartBuilt.current) {
          chart.innerHTML = '';
          DS_BAR_VALUES.forEach((v) => {
            const bar = document.createElement('div');
            bar.className = 'mini-bar';
            bar.style.height = '0px';
            chart.appendChild(bar);
            requestAnimationFrame(() => {
              bar.style.height = (v * 0.5) + 'px';
            });
          });
          chartBuilt.current = true;
        }
      });
    });

    return () => cancelAnimationFrame(id);
  }, [panelOpen, activePlanet]);

  /* ── Scroll progress bar ── */
  useEffect(() => {
    const el = panelRef.current;
    const fill = scrollFillRef.current;
    if (!el || !fill) return;

    const onScroll = () => {
      const pct = el.scrollTop / (el.scrollHeight - el.clientHeight) * 100;
      fill.style.width = pct + '%';
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [panelOpen]);

  /* ── Reset scroll position when a different planet opens ── */
  useEffect(() => {
    if (panelOpen && panelRef.current) {
      panelRef.current.scrollTop = 0;
      if (scrollFillRef.current) scrollFillRef.current.style.width = '0%';
    }
  }, [activePlanet, panelOpen]);

  /* ── Close on Escape ── */
  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') closePanel(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [panelOpen, closePanel]);

  const handleClose = useCallback(() => closePanel(), [closePanel]);

  return (
    <section
      ref={panelRef}
      id="panel"
      className={panelOpen ? 'open' : ''}
      role="dialog"
      aria-modal="true"
      aria-label={def ? def.name : 'Detail panel'}
      aria-hidden={!panelOpen}
    >
      {/* Scroll progress bar */}
      <div id="panel-scroll-bar">
        <div id="panel-scroll-fill" ref={scrollFillRef} />
      </div>

      <button id="panel-close" aria-label="Close panel" onClick={handleClose}>✕</button>

      {def && data && (
        <>
          <div id="panel-icon" aria-hidden="true">{PLANET_ICONS[def.icon] || def.icon}</div>
          <h2 id="panel-title">{def.name}</h2>
          <p id="panel-subtitle">{data.subtitle}</p>
          <div id="panel-body">{data.body}</div>
        </>
      )}
    </section>
  );
}
