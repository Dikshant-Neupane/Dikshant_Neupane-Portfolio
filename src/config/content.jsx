/**
 * @fileoverview  Portfolio panel content (JSX) keyed by planet name.
 *
 * Each entry provides a `subtitle` string and a `body` React element
 * rendered inside the SidePanel when the corresponding planet is
 * clicked.
 *
 * @module config/content
 */
import React from 'react';
import {
  IconMicroscope, IconTrendUp, IconHeartPulse, IconBot, IconGlobe,
  IconMedal, IconMail, IconGitHub, IconLinkedIn, IconTwitter, IconMapPin,
} from './icons';

/**
 * @typedef  {Object} PanelSection
 * @property {string}           subtitle  Short descriptor
 * @property {React.ReactNode}  body      JSX rendered in panel body
 */

/** @type {Readonly<Record<string, PanelSection>>} */
const PANEL_CONTENT = Object.freeze({

  /* ─────────────────── ABOUT ME ─────────────────── */
  'About Me': {
    subtitle: 'Who I am',
    body: (
      <>
        <p>
          I'm Dikshant Neupane — a BSc CSIT student based in Kathmandu, Nepal
          with a passion for turning raw data into meaningful stories. I thrive
          at the intersection of computer science, statistics, and real-world
          problem solving.
        </p>
        <p>
          Currently pursuing my undergraduate degree, I spend my time building
          ML models, crafting clean code, and exploring the endless possibilities
          of data science. My goal is to leverage technology to create impact —
          whether through predictive analytics, intelligent systems, or insightful
          visualisation.
        </p>
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-val" style={{ color: 'var(--color-primary)' }}>3+</div>
            <div className="stat-lbl">Years Coding</div>
          </div>
          <div className="stat-card">
            <div className="stat-val" style={{ color: 'var(--color-quaternary)' }}>15+</div>
            <div className="stat-lbl">Projects</div>
          </div>
          <div className="stat-card">
            <div className="stat-val" style={{ color: 'var(--color-quinary)' }}>5+</div>
            <div className="stat-lbl">Certificates</div>
          </div>
          <div className="stat-card">
            <div className="stat-val" style={{ color: 'var(--color-secondary)' }}>∞</div>
            <div className="stat-lbl">Curiosity</div>
          </div>
        </div>
        <p>
          When I'm not coding, I'm either reading research papers, tinkering
          with new datasets, or designing interfaces that delight users.
        </p>
      </>
    ),
  },

  /* ─────────────────── SKILLS ─────────────────── */
  'Skills': {
    subtitle: 'Technologies & Tools',
    body: (
      <>
        <h3>Programming Languages</h3>
        {[
          { name: 'Python', pct: 90, color: 'var(--color-primary)' },
          { name: 'JavaScript', pct: 80, color: 'var(--color-quaternary)' },
          { name: 'SQL', pct: 78, color: 'var(--color-quinary)' },
          { name: 'C / C++', pct: 70, color: 'var(--color-tertiary)' },
          { name: 'R', pct: 60, color: 'var(--color-secondary)' },
        ].map((s) => (
          <div className="skill-bar" key={s.name}>
            <div className="skill-bar-head"><span>{s.name}</span><span>{s.pct}%</span></div>
            <div className="skill-bar-track">
              <div className="skill-bar-fill" data-w={s.pct} style={{ background: s.color }} />
            </div>
          </div>
        ))}

        <h3>Frameworks &amp; Libraries</h3>
        <div className="orb-tags">
          {['TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib',
            'Three.js', 'React', 'Node.js', 'Flask', 'Django', 'OpenCV'].map((t) => (
              <span className="orb-tag" key={t}>{t}</span>
            ))}
        </div>

        <h3>Tools &amp; Platforms</h3>
        <div className="orb-tags">
          {['Git / GitHub', 'Docker', 'AWS', 'Jupyter', 'VS Code', 'Linux',
            'Tableau', 'Power BI', 'PostgreSQL'].map((t) => (
              <span className="orb-tag" key={t}>{t}</span>
            ))}
        </div>
      </>
    ),
  },

  /* ─────────────────── PROJECTS ─────────────────── */
  'Projects': {
    subtitle: 'Featured work',
    body: (
      <>
        {[
          {
            icon: IconMicroscope, title: 'Sentiment Analysis Engine',
            desc: 'Real-time NLP pipeline analysing social media sentiment using BERT transformers. Achieves 94% accuracy on benchmark datasets with live dashboard visualisation.',
            tech: 'Python · HuggingFace · FastAPI · React · D3.js'
          },
          {
            icon: IconTrendUp, title: 'Stock Price Predictor',
            desc: 'LSTM-based time-series forecasting model for NEPSE stock prices. Features a custom attention mechanism and interactive Plotly dashboards.',
            tech: 'Python · TensorFlow · Plotly · Flask · PostgreSQL'
          },
          {
            icon: IconHeartPulse, title: 'Health Data Dashboard',
            desc: "Interactive data-visualisation platform for Nepal's public health metrics. Integrates government open data with geospatial mapping.",
            tech: 'Python · Pandas · Folium · Streamlit · GeoJSON'
          },
          {
            icon: IconBot, title: 'Chatbot Framework',
            desc: 'Modular chatbot with intent classification and entity recognition. Supports Nepali and English with a custom tokeniser.',
            tech: 'Python · spaCy · Rasa · Docker · MongoDB'
          },
          {
            icon: IconGlobe, title: 'This Portfolio',
            desc: "The immersive 3D portfolio you're exploring right now — procedurally generated planets, spring-physics camera, and cinematic atmosphere.",
            tech: 'React · Three.js · R3F · Zustand · Vite'
          },
        ].map((p) => (
          <div className="project-card" key={p.title}>
            <h4>{p.icon} {p.title}</h4>
            <p>{p.desc}</p>
            <div className="tech">{p.tech}</div>
          </div>
        ))}
      </>
    ),
  },

  /* ─────────────────── DATA SCIENCE ─────────────────── */
  'Data Science': {
    subtitle: 'Research & Analytics',
    body: (
      <>
        <p>
          Data science is where my curiosity meets computation. I love the
          process of formulating hypotheses, wrangling messy data, and uncovering
          hidden patterns that drive real decisions.
        </p>

        <h3>Focus Areas</h3>
        <div className="orb-tags">
          {['Machine Learning', 'Deep Learning', 'Natural Language Processing',
            'Computer Vision', 'Time Series Analysis', 'Statistical Modelling',
            'Data Visualisation', 'Feature Engineering'].map((t) => (
              <span className="orb-tag" key={t}>{t}</span>
            ))}
        </div>

        <h3>Proficiency Breakdown</h3>
        <div className="mini-chart" id="ds-chart" aria-hidden="true" />
        <div className="mini-chart-labels">
          {['EDA', 'ML', 'DL', 'NLP', 'CV', 'Stats', 'Viz', 'Deploy'].map((l) => (
            <span className="mini-chart-lbl" key={l}>{l}</span>
          ))}
        </div>

        <h3>Currently Exploring</h3>
        <p>
          Generative AI, large language model fine-tuning, and building
          end-to-end ML pipelines with MLOps best practices. Experimenting
          with retrieval-augmented generation (RAG) for domain-specific assistants.
        </p>

        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-val" style={{ color: 'var(--color-tertiary)' }}>12+</div>
            <div className="stat-lbl">ML Models Built</div>
          </div>
          <div className="stat-card">
            <div className="stat-val" style={{ color: 'var(--color-quinary)' }}>8+</div>
            <div className="stat-lbl">Datasets Analysed</div>
          </div>
          <div className="stat-card">
            <div className="stat-val" style={{ color: 'var(--color-primary)' }}>3</div>
            <div className="stat-lbl">Research Papers</div>
          </div>
        </div>
      </>
    ),
  },

  /* ─────────────────── CERTIFICATES ─────────────────── */
  'Certificates': {
    subtitle: 'Credentials & achievements',
    body: (
      <>
        {[
          { name: 'IBM Data Science Professional Certificate', org: 'Coursera · IBM', color: 'var(--color-quinary)' },
          { name: 'Deep Learning Specialization', org: 'Coursera · DeepLearning.AI', color: 'var(--color-primary)' },
          { name: 'Machine Learning with Python', org: 'freeCodeCamp', color: 'var(--color-quaternary)' },
          { name: 'Google Data Analytics Certificate', org: 'Coursera · Google', color: 'var(--color-tertiary)' },
          { name: 'AWS Cloud Practitioner', org: 'Amazon Web Services', color: 'var(--color-secondary)' },
          { name: 'HackerRank Python (Gold)', org: 'HackerRank', color: 'var(--color-senary)' },
          { name: 'SQL Advanced Certificate', org: 'HackerRank', color: 'var(--color-quinary)' },
        ].map((c) => (
          <div className="cert-item" key={c.name}>
            <div className="cert-dot" style={{ background: c.color }} />
            <div>
              <div className="cert-name">{c.name}</div>
              <div className="cert-org">{c.org}</div>
            </div>
          </div>
        ))}

        <h3>Competitions</h3>
        <div className="project-card">
          <h4>{IconMedal} National Data Science Hackathon</h4>
          <p>Top 10 finalist — built a predictive model for agricultural yield forecasting using satellite imagery and climate data.</p>
        </div>
        <div className="project-card">
          <h4>{IconMedal} Kathford Tech Challenge</h4>
          <p>Winner — developed an AI-powered study companion for CSIT students.</p>
        </div>
      </>
    ),
  },

  /* ─────────────────── CONTACT ─────────────────── */
  'Contact': {
    subtitle: "Let's connect",
    body: (
      <>
        <p>
          I'm always open to collaboration, freelance opportunities, research
          partnerships, or just a good conversation about data and technology.
        </p>

        <a className="contact-link" href="mailto:dikshant@example.com">
          <span className="contact-icon">{IconMail}</span>
          dikshant@example.com
        </a>
        <a className="contact-link" href="https://github.com/dikshantneupane" target="_blank" rel="noopener noreferrer">
          <span className="contact-icon">{IconGitHub}</span>
          github.com/dikshantneupane
        </a>
        <a className="contact-link" href="https://linkedin.com/in/dikshantneupane" target="_blank" rel="noopener noreferrer">
          <span className="contact-icon">{IconLinkedIn}</span>
          linkedin.com/in/dikshantneupane
        </a>
        <a className="contact-link" href="https://twitter.com/dikshantneupane" target="_blank" rel="noopener noreferrer">
          <span className="contact-icon">{IconTwitter}</span>
          @dikshantneupane
        </a>

        <h3>Location</h3>
        <p>{IconMapPin} Kathmandu, Nepal — 27.7172° N, 85.3240° E</p>

        <h3>Availability</h3>
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-val" style={{ color: 'var(--color-primary)', fontSize: '1.3rem' }}>✓</div>
            <div className="stat-lbl">Open to Work</div>
          </div>
          <div className="stat-card">
            <div className="stat-val" style={{ color: 'var(--color-quinary)', fontSize: '1.3rem' }}>✓</div>
            <div className="stat-lbl">Freelance</div>
          </div>
          <div className="stat-card">
            <div className="stat-val" style={{ color: 'var(--color-tertiary)', fontSize: '1.3rem' }}>✓</div>
            <div className="stat-lbl">Collaboration</div>
          </div>
        </div>

        <p style={{ marginTop: '1.8rem', fontStyle: 'italic', color: 'var(--color-muted)', fontSize: '.8rem', lineHeight: 1.7 }}>
          "The best way to predict the future is to create it." — Abraham Lincoln
        </p>
      </>
    ),
  },
});

export default PANEL_CONTENT;
