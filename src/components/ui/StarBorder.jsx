/** StarBorder — canvas particles orbiting an element's perimeter. */
import React, { useRef, useEffect, useCallback } from 'react';

/* ── Defaults ── */
const DEFAULTS = {
  count: 10,
  speed: 0.00025,
  hoverSpeed: 0.0005,
  baseAlpha: 0.45,
  hoverAlpha: 0.85,
  minSize: 0.8,
  maxSize: 1.6,
  glowRadius: 6,
  padding: 6,
  color: [232, 196, 108],
  trailLen: 0.012,
};

/* ── Shared animation loop (one rAF for ALL StarBorder instances) ── */
const subscribers = new Set();
let sharedRaf = null;
let sharedLastTime = 0;

function sharedTick(now) {
  const dt = sharedLastTime ? now - sharedLastTime : 16;
  sharedLastTime = now;
  for (const fn of subscribers) fn(now, dt);
  sharedRaf = requestAnimationFrame(sharedTick);
}

function subscribe(fn) {
  subscribers.add(fn);
  if (subscribers.size === 1) {
    sharedLastTime = 0;
    sharedRaf = requestAnimationFrame(sharedTick);
  }
  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0 && sharedRaf) {
      cancelAnimationFrame(sharedRaf);
      sharedRaf = null;
    }
  };
}

/**
 * Map a normalised t (0–1) to an {x,y} point on the rectangle perimeter.
 *  0.00–0.25 → top edge (left→right)
 *  0.25–0.50 → right edge (top→bottom)
 *  0.50–0.75 → bottom edge (right→left)
 *  0.75–1.00 → left edge (bottom→top)
 */
function perimeterPoint(t, w, h) {
  t = ((t % 1) + 1) % 1; // wrap
  if (t < 0.25) {
    return { x: (t / 0.25) * w, y: 0 };
  } else if (t < 0.5) {
    return { x: w, y: ((t - 0.25) / 0.25) * h };
  } else if (t < 0.75) {
    return { x: w - ((t - 0.5) / 0.25) * w, y: h };
  } else {
    return { x: 0, y: h - ((t - 0.75) / 0.25) * h };
  }
}

/**
 * @param {{ children: React.ReactNode, count?: number, speed?: number, color?: number[], style?: object, className?: string }} props
 */
export default function StarBorder({
  children,
  count = DEFAULTS.count,
  speed = DEFAULTS.speed,
  color = DEFAULTS.color,
  style,
  className,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const hovered = useRef(false);
  const particles = useRef(null);

  /* ── Seed particles once ── */
  const initParticles = useCallback(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        t: Math.random(),                         // position on perimeter (0–1)
        speed: speed * (0.7 + Math.random() * 0.6),  // slight variance
        size: DEFAULTS.minSize + Math.random() * (DEFAULTS.maxSize - DEFAULTS.minSize),
        phase: Math.random() * Math.PI * 2,       // twinkle phase
      });
    }
    particles.current = arr;
  }, [count, speed]);

  /* ── Resize canvas to match wrapper ── */
  const syncSize = useCallback(() => {
    const wrap = wrapRef.current;
    const cvs = canvasRef.current;
    if (!wrap || !cvs) return;
    const rect = wrap.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const pad = DEFAULTS.padding;
    cvs.width = (rect.width + pad * 2) * dpr;
    cvs.height = (rect.height + pad * 2) * dpr;
    cvs.style.width = (rect.width + pad * 2) + 'px';
    cvs.style.height = (rect.height + pad * 2) + 'px';
    cvs.style.top = -pad + 'px';
    cvs.style.left = -pad + 'px';
  }, []);

  /* ── Animation loop (shared rAF via subscribe) ── */
  useEffect(() => {
    initParticles();
    syncSize();

    const ro = new ResizeObserver(syncSize);
    if (wrapRef.current) ro.observe(wrapRef.current);

    const ctxRef = { current: null };

    const tick = (now, dt) => {
      const cvs = canvasRef.current;
      if (!cvs) return;
      if (!ctxRef.current) ctxRef.current = cvs.getContext('2d');
      const ctx = ctxRef.current;
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const pad = DEFAULTS.padding * dpr;
      const w = cvs.width - pad * 2;
      const h = cvs.height - pad * 2;

      ctx.clearRect(0, 0, cvs.width, cvs.height);

      const isHov = hovered.current;
      const alpha = isHov ? DEFAULTS.hoverAlpha : DEFAULTS.baseAlpha;
      const [cr, cg, cb] = color;

      const arr = particles.current;
      if (!arr) return;

      for (let i = 0; i < arr.length; i++) {
        const p = arr[i];

        const spd = isHov ? p.speed * 2 : p.speed;
        p.t = (p.t + spd * dt) % 1;

        const twinkle = 0.7 + 0.3 * Math.sin(now * 0.003 + p.phase);
        const a = alpha * twinkle;

        const pt = perimeterPoint(p.t, w, h);
        const x = pt.x + pad;
        const y = pt.y + pad;

        const gr = DEFAULTS.glowRadius * dpr;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, gr);
        grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${a * 0.6})`);
        grad.addColorStop(0.4, `rgba(${cr}, ${cg}, ${cb}, ${a * 0.15})`);
        grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(x - gr, y - gr, gr * 2, gr * 2);

        ctx.beginPath();
        ctx.arc(x, y, p.size * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${a})`;
        ctx.fill();

        for (let tr = 1; tr <= 3; tr++) {
          const tt = (p.t - spd * dt * tr * 0.5 / 1000 * 60 + 1) % 1;
          const tp = perimeterPoint(tt, w, h);
          const ta = a * (1 - tr * 0.3);
          if (ta <= 0) continue;
          ctx.beginPath();
          ctx.arc(tp.x + pad, tp.y + pad, p.size * dpr * (1 - tr * 0.15), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${ta * 0.5})`;
          ctx.fill();
        }
      }
    };

    const unsub = subscribe(tick);

    return () => {
      unsub();
      ro.disconnect();
    };
  }, [initParticles, syncSize, color]);

  return (
    <span
      ref={wrapRef}
      className={className}
      onMouseEnter={() => { hovered.current = true; }}
      onMouseLeave={() => { hovered.current = false; }}
      style={{
        position: 'relative',
        display: 'inline-flex',
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </span>
  );
}
