import React, { useState } from 'react';
import { HeartHandshake, RotateCcw, Sparkles } from 'lucide-react';
import { specialReasons } from '../data/anniversaryData';

export default function ReasonsSection() {
  const [revealedId, setRevealedId] = useState(null);

  const toggleCard = (id) => {
    setRevealedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="reasons" className="section">
      <div className="section-inner">
        <div className="section-header reveal">
          <div className="section-eyebrow">
            <HeartHandshake size={14} />
            <span>Why You’re Special</span>
          </div>
          <h2 className="section-title">Reasons I Love You</h2>
          <p className="section-subtitle">
            Tap each card to flip and reveal one more reason you mean the world to me.
          </p>
        </div>

        <div className="reasons-controls reveal">
          <span
            style={{
              padding: '8px 16px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.85)',
              border: '1px solid var(--border-soft)',
              fontSize: '0.88rem',
              fontWeight: 600,
              color: 'var(--rose-deep)',
            }}
          >
            {revealedId ? `Viewing Reason ${String(revealedId).padStart(2, '0')} of ${specialReasons.length} ❤️` : `Tap any card to reveal ❤️`}
          </span>

          {revealedId !== null && (
            <button
              type="button"
              className="filter-pill"
              onClick={() => setRevealedId(null)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <RotateCcw size={14} />
              <span>Close Card</span>
            </button>
          )}
        </div>

        <div className="reasons-grid">
          {specialReasons.map((item, idx) => {
            const isFlipped = revealedId === item.id;
            return (
              <div
                key={item.id}
                className={`reason-card reveal ${isFlipped ? 'is-flipped' : ''}`}
                onClick={() => toggleCard(item.id)}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCard(item.id);
                  }
                }}
              >
                <div className="reason-card-inner">
                  <div className="reason-face reason-front">
                    <span style={{ fontSize: '1.8rem', marginBottom: 8 }}>{item.icon}</span>
                    <div className="reason-num">{String(idx + 1).padStart(2, '0')}</div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--rose-muted)', fontWeight: 500 }}>
                      {item.tag} • Tap to reveal
                    </div>
                  </div>

                  <div className="reason-face reason-back">
                    <span style={{ fontSize: '1.4rem', marginBottom: 8 }}>❤️</span>
                    <p className="reason-back-text">{item.reason}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
