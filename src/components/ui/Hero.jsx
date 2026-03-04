/** Hero — name, badge, tagline with staggered reveal animation. */
import React, { useState, useEffect } from 'react';
import useStore from '../../store/useStore';
import StarBorder from './StarBorder';

export default function Hero() {
  const loaded = useStore((s) => s.loaded);
  const [show, setShow] = useState(false);
  const [word1, setWord1] = useState(false);
  const [word2, setWord2] = useState(false);
  const [tagline, setTagline] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    const t1 = setTimeout(() => setShow(true), 800);
    const t2 = setTimeout(() => setWord1(true), 950);
    const t3 = setTimeout(() => setWord2(true), 1150);
    const t4 = setTimeout(() => setTagline(true), 1400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [loaded]);

  /* Shared inline transition for name words */
  const wordStyle = (active) => ({
    display: 'block',
    opacity: active ? 1 : 0,
    transform: active ? 'translateY(0)' : 'translateY(24px)',
    transition: 'opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1)',
    willChange: 'opacity, transform',
  });

  return (
    <header id="hero" className={show ? 'show' : ''} aria-label="Hero introduction">

      {/* Location + status badge */}
      <StarBorder count={10} speed={0.00018}>
        <div id="hero-badge" className={show ? 'show' : ''}>
          BSc CSIT
          <span id="hero-badge-sep" aria-hidden="true">·</span>
          Kathmandu, Nepal
        </div>
      </StarBorder>

      {/* Name — dominant visual element */}
      <h1 id="hero-name" aria-label="Dikshant Neupane">
        <span className="hero-word" style={wordStyle(word1)} aria-hidden="true">Dikshant</span>
        <span className="hero-word hero-word--second" style={wordStyle(word2)} aria-hidden="true">Neupane</span>
      </h1>

      {/* Divider accent line */}
      <div
        id="hero-accent-line"
        aria-hidden="true"
        style={{
          opacity: tagline ? 1 : 0,
          transform: tagline ? 'scaleX(1)' : 'scaleX(0)',
          transition: 'opacity 0.8s 0.1s ease, transform 0.9s cubic-bezier(0.22,1,0.36,1)',
        }}
      />

      {/* Tagline */}
      <p
        id="hero-tagline"
        style={{
          opacity: tagline ? 1 : 0,
          transform: tagline ? 'translateY(0)' : 'translateY(14px)',
          transition: 'opacity 0.9s cubic-bezier(0.22,1,0.36,1), transform 0.9s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        Aspiring Data Scientist&nbsp;&mdash; turning raw data into meaningful stories
      </p>

      {/* Keyboard hint */}
      <StarBorder count={10} speed={0.00015}>
        <p
          id="hero-hint"
          style={{
            opacity: tagline ? 1 : 0,
            transition: 'opacity 1.2s 0.3s ease',
          }}
        >
          Explore the universe of my work.<br />
          Each planet holds a chapter.
        </p>
      </StarBorder>

    </header>
  );
}
