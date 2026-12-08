import React, { useCallback, useEffect, useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import MusicPlayer from './components/MusicPlayer';
import WelcomeScreen from './components/WelcomeScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TimelineSection from './components/TimelineSection';
import PolaroidGallery from './components/PolaroidGallery';
import SpecialMoments from './components/SpecialMoments';
import LoveLetter from './components/LoveLetter';
import ReasonsSection from './components/ReasonsSection';
import CountdownSection from './components/CountdownSection';
import FinalSurprise from './components/FinalSurprise';
import PhotoLightbox from './components/PhotoLightbox';
import { galleryPhotos } from './data/anniversaryData';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);

  const handleOpenWorld = () => {
    setHasEntered(true);
    setIsMusicPlaying(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayWelcome = () => {
    setHasEntered(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Observe `.reveal` elements as user scrolls
  useEffect(() => {
    if (!hasEntered) return;

    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    // Re-check when dynamic sections (e.g. timeline filter) mount new nodes
    const mutationObserver = new MutationObserver(() => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
        observer.observe(el);
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [hasEntered]);

  // Lightbox navigation within galleryPhotos when applicable
  const galleryIndex = activePhoto
    ? galleryPhotos.findIndex((p) => p.src === activePhoto.src)
    : -1;

  const handlePrevPhoto = useCallback(() => {
    if (galleryIndex < 0) return;
    const prevIdx = (galleryIndex - 1 + galleryPhotos.length) % galleryPhotos.length;
    setActivePhoto(galleryPhotos[prevIdx]);
  }, [galleryIndex]);

  const handleNextPhoto = useCallback(() => {
    if (galleryIndex < 0) return;
    const nextIdx = (galleryIndex + 1) % galleryPhotos.length;
    setActivePhoto(galleryPhotos[nextIdx]);
  }, [galleryIndex]);

  return (
    <>
      <FloatingHearts count={16} />

      <WelcomeScreen isOpen={hasEntered} onOpen={handleOpenWorld} />

      <div
        style={{
          opacity: hasEntered ? 1 : 0,
          transition: 'opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.15s',
          pointerEvents: hasEntered ? 'auto' : 'none',
        }}
      >
        <Navbar />

        <main>
          <HeroSection onSelectPhoto={setActivePhoto} />
          <TimelineSection onSelectPhoto={setActivePhoto} />
          <PolaroidGallery onSelectPhoto={setActivePhoto} />
          <SpecialMoments onSelectPhoto={setActivePhoto} />
          <LoveLetter />
          <ReasonsSection />
          <CountdownSection />
          <FinalSurprise onReplayWelcome={handleReplayWelcome} />
        </main>
      </div>

      <MusicPlayer
        isPlaying={isMusicPlaying}
        isMuted={isMuted}
        onTogglePlay={() => setIsMusicPlaying((prev) => !prev)}
        onToggleMute={() => setIsMuted((prev) => !prev)}
      />

      <PhotoLightbox
        photo={activePhoto}
        onClose={() => setActivePhoto(null)}
        onPrev={handlePrevPhoto}
        onNext={handleNextPhoto}
        hasNav={galleryIndex >= 0}
      />
    </>
  );
}
