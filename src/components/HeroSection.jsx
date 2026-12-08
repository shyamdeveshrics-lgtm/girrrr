import React from 'react';
import { Sparkles } from 'lucide-react';
import { galleryPhotos, siteConfig } from '../data/anniversaryData';

export default function HeroSection({ onSelectPhoto }) {
  const featuredPhotos = siteConfig.hero.featuredPhotoIds
    .map((id) => galleryPhotos.find((p) => p.id === id))
    .filter(Boolean);

  const tilts = [-6, 3, -2, 4, -5];

  return (
    <section id="top" className="hero-banner">
      <div className="section-inner">
        <div className="hero-badge">
          <Sparkles size={14} color="#c9647b" />
          <span>{siteConfig.hero.badge}</span>
        </div>

        <h1 className="hero-heading">
          {siteConfig.hero.headingBefore}
          <em>{siteConfig.hero.headingHighlight}</em> ❤️
        </h1>

        <p className="hero-lead">{siteConfig.hero.lead}</p>

        <div className="hero-strip">
          {featuredPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              className="hero-mini-polaroid"
              style={{ '--tilt': `${tilts[idx % tilts.length]}deg` }}
              onClick={() => onSelectPhoto(photo)}
              aria-label={`View memory ${photo.caption}`}
            >
              <img src={photo.src} alt={photo.caption} loading="eager" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
