import React, { useState } from 'react';
import { Calendar, BookHeart } from 'lucide-react';
import { timelineChapters } from '../data/anniversaryData';

export default function TimelineSection({ onSelectPhoto }) {
  const [activeChapterId, setActiveChapterId] = useState('all');

  const displayedChapters =
    activeChapterId === 'all'
      ? timelineChapters
      : timelineChapters.filter((ch) => ch.id === activeChapterId);

  return (
    <section id="story" className="section">
      <div className="section-inner">
        <div className="section-header reveal">
          <div className="section-eyebrow">
            <BookHeart size={14} />
            <span>Our Story</span>
          </div>
          <h2 className="section-title">How We Became Us</h2>
          <p className="section-subtitle">
            Four unforgettable chapters that turned endless teasing into a lifetime promise.
          </p>
        </div>

        <div className="timeline-tabs reveal" role="tablist" aria-label="Filter story chapters">
          <button
            type="button"
            className={`timeline-tab ${activeChapterId === 'all' ? 'active' : ''}`}
            onClick={() => setActiveChapterId('all')}
          >
            All Chapters ✨
          </button>
          {timelineChapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`timeline-tab ${activeChapterId === ch.id ? 'active' : ''}`}
              onClick={() => setActiveChapterId(ch.id)}
            >
              {ch.title}
            </button>
          ))}
        </div>

        <div className="timeline-track">
          {displayedChapters.map((chapter, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={chapter.id}
                className={`timeline-chapter reveal ${isReversed ? 'is-reversed' : ''}`}
              >
                <div className="timeline-dot" aria-hidden="true">
                  {chapter.emoji}
                </div>

                <div className="glass-card timeline-content-card">
                  <span className="chapter-badge">{chapter.chapterNumber}</span>
                  <h3 className="chapter-title">{chapter.title}</h3>
                  {chapter.date && (
                    <div className="chapter-date">
                      <Calendar size={15} />
                      <span>{chapter.date}</span>
                    </div>
                  )}
                  <p className="chapter-memory">{chapter.memory}</p>
                  <div className="chapter-caption-note">{chapter.captionNote}</div>
                </div>

                <div className="timeline-photo-collage">
                  {chapter.photos.map((photo, pIdx) => (
                    <button
                      key={`${chapter.id}-${pIdx}`}
                      type="button"
                      className="chapter-polaroid"
                      style={{ '--tilt': pIdx % 2 === 0 ? '-2.2deg' : '2.2deg' }}
                      onClick={() =>
                        onSelectPhoto({
                          src: photo.src,
                          caption: photo.caption,
                          date: photo.date,
                          category: chapter.title,
                          storyNote: chapter.memory,
                        })
                      }
                    >
                      <img src={photo.src} alt={photo.caption} loading="lazy" />
                      <div className="chapter-polaroid-caption">{photo.caption}</div>
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
