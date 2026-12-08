import React, { useState } from 'react';
import { finalSurprise } from '../data/anniversaryData';

export default function FinalSurprise({ onReplayWelcome }) {
  const [bursts, setBursts] = useState([]);

  const triggerHeartBurst = () => {
    const idBase = Date.now();
    const particles = Array.from({ length: 10 }, (_, idx) => {
      const angle = (idx / 10) * Math.PI * 2;
      const dist = 55 + (idx % 3) * 24;
      return {
        id: `${idBase}-${idx}`,
        tx: `${Math.cos(angle) * dist}px`,
        ty: `${Math.sin(angle) * dist - 20}px`,
      };
    });
    setBursts((prev) => [...prev.slice(-20), ...particles]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => !String(b.id).startsWith(String(idBase))));
    }, 950);
  };

  return (
    <section className="final-section">
      <div className="section-inner">
        <div className="glass-card final-card reveal">
          <p
            style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--rose-primary)',
              marginBottom: 18,
            }}
          >
            Always &amp; Forever • December 18
          </p>

          <h2 className="final-quote">“{finalSurprise.quote}”</h2>

          <button
            type="button"
            className="final-heart-btn"
            onClick={triggerHeartBurst}
            aria-label="Send love hearts"
            title="Tap for extra love ❤️"
          >
            <svg
              viewBox="0 0 64 64"
              width="52"
              height="52"
              style={{ animation: 'heartbeat 1.8s ease-in-out infinite' }}
            >
              <path
                d="M32 56.5C32 56.5 7 40.6 7 22.3C7 14.3 13.3 8 21.1 8C25.9 8 30.1 10.4 32 14.1C33.9 10.4 38.1 8 42.9 8C50.7 8 57 14.3 57 22.3C57 40.6 32 56.5 32 56.5Z"
                fill="#c9506e"
              />
            </svg>

            {bursts.map((b) => (
              <span
                key={b.id}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  pointerEvents: 'none',
                  fontSize: '1.1rem',
                  '--tx': b.tx,
                  '--ty': b.ty,
                  animation: 'popBurst 0.9s ease-out forwards',
                }}
              >
                ❤️
              </span>
            ))}
          </button>

          <p className="final-message">{finalSurprise.message}</p>

          <div style={{ marginTop: 34 }}>
            <button type="button" className="filter-pill" onClick={onReplayWelcome}>
              Replay Welcome Screen 💌
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
