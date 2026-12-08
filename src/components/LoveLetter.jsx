import React, { useState } from 'react';
import { MailOpen, Heart } from 'lucide-react';
import { loveLetter } from '../data/anniversaryData';

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="section">
      <div className="section-inner">
        <div className="section-header reveal">
          <div className="section-eyebrow">
            <MailOpen size={14} />
            <span>{loveLetter.eyebrow}</span>
          </div>
          <h2 className="section-title">A Letter For You 💌</h2>
          <p className="section-subtitle">
            Some things deserve to be written down and kept forever.
          </p>
        </div>

        <div className="envelope-stage reveal">
          <div
            className={`envelope-box ${isOpen ? 'is-open' : ''}`}
            onClick={() => setIsOpen((prev) => !prev)}
            role="button"
            tabIndex={0}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Fold love letter' : 'Open love letter'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsOpen((prev) => !prev);
              }
            }}
          >
            <div className="envelope-back" />
            <div className="envelope-flap" />
            <div className="envelope-pocket" />
            <div className="envelope-wax-seal" aria-hidden="true">
              <Heart size={26} fill="#fff" color="#fff" />
            </div>
            <div className="envelope-label">
              {isOpen ? 'Tap to fold back 💌' : loveLetter.envelopeHint}
            </div>
          </div>

          {isOpen && (
            <article className="letter-paper" aria-live="polite">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 10 }}>
                <h3 className="letter-salutation">{loveLetter.salutation}</h3>
                <span className="font-hand" style={{ fontSize: '1.35rem', color: 'var(--rose-primary)' }}>
                  {loveLetter.dateLabel}
                </span>
              </div>

              {loveLetter.paragraphs.map((para, idx) => (
                <p key={idx} className="letter-paragraph">
                  {para}
                </p>
              ))}

              <p className="letter-signoff" style={{ whiteSpace: 'pre-line' }}>
                {loveLetter.signoff}
              </p>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
