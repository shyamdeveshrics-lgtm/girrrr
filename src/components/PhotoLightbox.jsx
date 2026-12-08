import React, { useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function PhotoLightbox({ photo, onClose, onPrev, onNext, hasNav }) {
  useEffect(() => {
    if (!photo) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasNav && e.key === 'ArrowLeft') onPrev();
      if (hasNav && e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [photo, onClose, onPrev, onNext, hasNav]);

  if (!photo) return null;

  return (
    <div
      className="lightbox-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Expanded photo memory"
    >
      <div className="lightbox-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close photo view"
        >
          <X size={20} />
        </button>

        <div className="lightbox-img-area">
          <img src={photo.src} alt={photo.caption} />
        </div>

        <div className="lightbox-details">
          {photo.category && (
            <span className="polaroid-tag" style={{ alignSelf: 'flex-start' }}>
              {photo.category}
            </span>
          )}

          <h3 className="font-hand" style={{ fontSize: '2rem', color: 'var(--rose-dark)', lineHeight: 1.2 }}>
            {photo.caption}
          </h3>

          {photo.date && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: 'var(--rose-primary)', fontSize: '0.9rem', fontWeight: 600 }}>
              <Calendar size={15} />
              <span>{photo.date}</span>
            </div>
          )}

          <p style={{ color: 'var(--rose-muted)', fontSize: '0.96rem', lineHeight: 1.7 }}>
            {photo.storyNote}
          </p>

          {hasNav && (
            <div className="lightbox-nav">
              <button type="button" className="lightbox-nav-btn" onClick={onPrev}>
                <ChevronLeft size={16} />
                <span>Previous</span>
              </button>
              <button type="button" className="lightbox-nav-btn" onClick={onNext}>
                <span>Next</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
