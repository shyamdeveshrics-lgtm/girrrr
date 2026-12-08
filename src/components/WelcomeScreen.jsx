import React from 'react';
import { siteConfig } from '../data/anniversaryData';

export default function WelcomeScreen({ isOpen, onOpen }) {
  return (
    <div className={`welcome-screen ${isOpen ? 'is-opening' : ''}`} aria-hidden={isOpen}>
      <div className="welcome-card">
        <div className="welcome-heart-wrap" aria-hidden="true">
          <div className="welcome-pulse-ring" />
          <div className="welcome-pulse-ring delay" />
          <svg className="welcome-heart-svg" viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="welcomeHeartGrad" x1="8" y1="8" x2="56" y2="58" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ef8ba3" />
                <stop offset="55%" stopColor="#cf5976" />
                <stop offset="100%" stopColor="#a43451" />
              </linearGradient>
            </defs>
            <path
              d="M32 56.5C32 56.5 7 40.6 7 22.3C7 14.3 13.3 8 21.1 8C25.9 8 30.1 10.4 32 14.1C33.9 10.4 38.1 8 42.9 8C50.7 8 57 14.3 57 22.3C57 40.6 32 56.5 32 56.5Z"
              fill="url(#welcomeHeartGrad)"
            />
            <path
              d="M17.5 18.5C15.5 20.5 14.5 23 14.7 25.5"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p
          style={{
            fontSize: '0.78rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'var(--rose-primary)',
            fontWeight: 600,
            marginBottom: 10,
          }}
        >
          {siteConfig.welcome.eyebrow}
        </p>

        <h1 className="welcome-title">{siteConfig.welcome.heading}</h1>
        <p className="welcome-subtitle">{siteConfig.welcome.subtitle}</p>

        <button type="button" className="btn-primary-love" onClick={onOpen}>
          <span>{siteConfig.welcome.buttonText}</span>
        </button>

        <p style={{ marginTop: 18, fontSize: '0.78rem', color: 'var(--rose-muted)' }}>
          Sound on for the full experience ✨
        </p>
      </div>
    </div>
  );
}
