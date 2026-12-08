import React from 'react';
import { Sparkles } from 'lucide-react';
import { specialMoments } from '../data/anniversaryData';

export default function SpecialMoments({ onSelectPhoto }) {
  return (
    <section id="moments" className="section">
      <div className="section-inner">
        <div className="section-header reveal">
          <div className="section-eyebrow">
            <Sparkles size={14} />
            <span>Special Moments</span>
          </div>
          <h2 className="section-title">Milestones of My Heart</h2>
          <p className="section-subtitle">
            Little chapters tucked inside our big story — ready for every word only we know.
          </p>
        </div>

        <div className="moments-grid">
          {specialMoments.map((moment) => (
            <article key={moment.id} className="glass-card moment-card reveal">
              <div
                className="moment-photo-wrap"
                onClick={() =>
                  onSelectPhoto({
                    src: moment.photo,
                    caption: moment.title,
                    date: moment.date,
                    category: moment.label,
                    storyNote: moment.memory,
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelectPhoto({
                      src: moment.photo,
                      caption: moment.title,
                      date: moment.date,
                      category: moment.label,
                      storyNote: moment.memory,
                    });
                  }
                }}
              >
                <img src={moment.photo} alt={moment.title} loading="lazy" />
                <span className="moment-icon-pill">{moment.label}</span>
              </div>

              <div className="moment-body">
                <h3 className="moment-title">{moment.title}</h3>
                <div className="moment-date">{moment.date}</div>
                <p className="moment-text">{moment.memory}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
