import React, { useMemo, useState } from 'react';
import { Camera } from 'lucide-react';
import { galleryCategories, galleryPhotos } from '../data/anniversaryData';

export default function PolaroidGallery({ onSelectPhoto }) {
  const [activeCategory, setActiveCategory] = useState('All Memories');
  const [showAll, setShowAll] = useState(true);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All Memories') return galleryPhotos;
    return galleryPhotos.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const visiblePhotos = showAll ? filteredPhotos : filteredPhotos.slice(0, 12);

  return (
    <section id="gallery" className="section">
      <div className="section-inner">
        <div className="section-header reveal">
          <div className="section-eyebrow">
            <Camera size={14} />
            <span>Our Memories Gallery</span>
          </div>
          <h2 className="section-title">Frames Full of Us</h2>
          <p className="section-subtitle">
            Every photograph from our collection — tap any Polaroid to open the memory up close.
          </p>
        </div>

        <div className="gallery-filters reveal" role="tablist" aria-label="Filter photo memories">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(cat);
                setShowAll(false);
              }}
            >
              {cat}
              {cat === 'All Memories' ? ` (${galleryPhotos.length})` : ''}
            </button>
          ))}
        </div>

        <div className="polaroid-grid">
          {visiblePhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="polaroid-card"
              style={{ '--tilt': `${photo.tilt}deg` }}
              onClick={() => onSelectPhoto(photo)}
            >
              <div className="polaroid-tape" aria-hidden="true" />
              <div className="polaroid-image-box">
                <img src={photo.src} alt={photo.caption} loading="lazy" decoding="async" />
              </div>
              <div className="polaroid-meta">
                <div className="polaroid-caption">{photo.caption}</div>
                <div className="polaroid-date-row">
                  <span>{photo.date}</span>
                  <span className="polaroid-tag">{photo.category}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filteredPhotos.length > 12 && (
          <div style={{ textAlign: 'center', marginTop: 42 }}>
            <button
              type="button"
              className="btn-primary-love"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll
                ? 'Show Fewer Polaroids ↑'
                : `View All ${filteredPhotos.length} Memories ✨`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
