import React, { useEffect, useRef } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { siteConfig } from '../data/anniversaryData';

// Gentle romantic piano-box arpeggio progression (Fmaj7 - Dm7 - Bbmaj7 - Csus4/C)
const ROMANTIC_CHORDS = [
  [349.23, 440.0, 523.25, 659.25], // Fmaj7
  [293.66, 349.23, 440.0, 523.25], // Dm7
  [233.08, 349.23, 440.0, 587.33], // Bbmaj7
  [261.63, 392.0, 440.0, 523.25],  // C6
];

export default function MusicPlayer({ isPlaying, isMuted, onTogglePlay, onToggleMute }) {
  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);

  const customSrc = siteConfig.music.customAudioSrc;

  // Handle custom MP3 if configured
  useEffect(() => {
    if (!customSrc) return;
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.muted = isMuted;
    audio.volume = 0.45;

    if (isPlaying) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [customSrc, isPlaying, isMuted]);

  // Built-in Web Audio gentle romantic melody synthesizer (zero external dependencies)
  useEffect(() => {
    if (customSrc) return;

    const ensureAudioCtx = () => {
      if (!ctxRef.current) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        const ctx = new AudioContextClass();
        const master = ctx.createGain();
        master.gain.value = isMuted ? 0 : 0.14;
        master.connect(ctx.destination);
        ctxRef.current = ctx;
        masterGainRef.current = master;
      }
      if (ctxRef.current.state === 'suspended') {
        ctxRef.current.resume().catch(() => {});
      }
      return ctxRef.current;
    };

    const playSoftNote = (ctx, master, freq, duration = 2.6) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, now);

      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0.08, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.28, now + 0.06);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(noteGain);
      harmonic.connect(harmGain);
      harmGain.connect(noteGain);
      noteGain.connect(master);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + duration + 0.05);
      harmonic.stop(now + duration + 0.05);
    };

    if (isPlaying) {
      const ctx = ensureAudioCtx();
      if (ctx && masterGainRef.current) {
        masterGainRef.current.gain.setTargetAtTime(isMuted ? 0 : 0.14, ctx.currentTime, 0.08);
        const tick = () => {
          if (!ctxRef.current || !masterGainRef.current) return;
          const chordIdx = Math.floor(stepRef.current / 4) % ROMANTIC_CHORDS.length;
          const noteIdx = stepRef.current % 4;
          const freq = ROMANTIC_CHORDS[chordIdx][noteIdx];
          playSoftNote(ctxRef.current, masterGainRef.current, freq, noteIdx === 0 ? 3.2 : 2.2);
          stepRef.current += 1;
        };
        tick();
        timerRef.current = window.setInterval(tick, 720);
      }
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [customSrc, isPlaying, isMuted]);

  // Update mute smoothly
  useEffect(() => {
    if (ctxRef.current && masterGainRef.current) {
      masterGainRef.current.gain.setTargetAtTime(isMuted ? 0 : 0.14, ctxRef.current.currentTime, 0.06);
    }
  }, [isMuted]);

  return (
    <div className="music-pill" role="region" aria-label="Background music controls">
      {customSrc && <audio ref={audioRef} src={customSrc} preload="none" />}

      <button
        type="button"
        className="music-btn"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: 2 }} />}
      </button>

      <div style={{ lineHeight: 1.2, paddingRight: 4 }}>
        <div
          style={{
            fontSize: '0.78rem',
            fontWeight: 600,
            color: 'var(--rose-dark)',
            display: 'flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <Music size={12} color="var(--rose-primary)" />
          <span>{siteConfig.music.trackTitle}</span>
        </div>
        <div style={{ fontSize: '0.68rem', color: 'var(--rose-muted)' }}>
          {isMuted ? 'Muted' : isPlaying ? siteConfig.music.trackSubtitle : 'Paused'}
        </div>
      </div>

      <button
        type="button"
        className="music-mute-btn"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
        title={isMuted ? 'Unmute music' : 'Mute music'}
      >
        {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      </button>
    </div>
  );
}
