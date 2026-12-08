import React, { useEffect, useState } from 'react';
import { CalendarHeart, PartyPopper, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/anniversaryData';

function computeTimeLeft(targetIso) {
  const now = new Date();
  const isAnniversaryDay =
    now.getMonth() + 1 === siteConfig.anniversaryMonth &&
    now.getDate() === siteConfig.anniversaryDay;

  const target = new Date(targetIso);
  const diff = Math.max(0, target.getTime() - now.getTime());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    isAnniversaryDay,
    hasReachedTarget: diff === 0,
    days,
    hours,
    minutes,
    seconds,
  };
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(() =>
    computeTimeLeft(siteConfig.targetCountdownISO)
  );
  const [previewCelebration, setPreviewCelebration] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(siteConfig.targetCountdownISO));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const showCelebration =
    timeLeft.isAnniversaryDay || timeLeft.hasReachedTarget || previewCelebration;

  return (
    <section id="countdown" className="section">
      <div className="section-inner">
        <div className="glass-card countdown-card reveal">
          <div className="section-eyebrow" style={{ marginBottom: 18 }}>
            <CalendarHeart size={14} />
            <span>Our Special Date • December 18</span>
          </div>

          {showCelebration ? (
            <div className="celebration-banner">
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 14 }}>
                <PartyPopper size={30} color="#b34862" />
                <Sparkles size={30} color="#cfa973" />
                <PartyPopper size={30} color="#b34862" />
              </div>

              <h2 className="section-title" style={{ color: 'var(--rose-deep)' }}>
                Happy Anniversary, {siteConfig.partnerName} — My Forever {siteConfig.partnerPetName}! ❤️
              </h2>
              <p
                className="font-hand"
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2.1rem)',
                  color: 'var(--rose-dark)',
                  maxWidth: 620,
                  margin: '12px auto 18px',
                  lineHeight: 1.4,
                }}
              >
                Today is December 18 — our day, Pondati! From enemies to best friends to my entire life,
                thank you for making every single day brighter just by being mine.
              </p>
              <p style={{ fontSize: '0.95rem', color: 'var(--rose-muted)' }}>
                🥂 Here’s to celebrating us today, tomorrow, and every December 18 to come.
              </p>

              {previewCelebration && !timeLeft.isAnniversaryDay && !timeLeft.hasReachedTarget && (
                <button
                  type="button"
                  className="filter-pill"
                  style={{ marginTop: 22 }}
                  onClick={() => setPreviewCelebration(false)}
                >
                  Back to Live Countdown
                </button>
              )}
            </div>
          ) : (
            <>
              <h2 className="section-title">Counting Down to December 18, 2026</h2>
              <p className="section-subtitle" style={{ maxWidth: 540, margin: '0 auto' }}>
                Every second brings us closer to celebrating another unforgettable year together.
              </p>

              <div className="countdown-grid" role="timer" aria-live="polite">
                {[
                  { label: 'Days', value: timeLeft.days },
                  { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
                  { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
                  { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
                ].map((unit) => (
                  <div key={unit.label} className="countdown-unit">
                    <div className="countdown-value">{unit.value}</div>
                    <div className="countdown-label">{unit.label}</div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="filter-pill"
                onClick={() => setPreviewCelebration(true)}
                style={{ fontSize: '0.82rem' }}
              >
                ✨ Preview December 18 Celebration Screen
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
