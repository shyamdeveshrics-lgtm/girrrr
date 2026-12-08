import React, { useMemo } from 'react';

export default function FloatingHearts({ count = 16 }) {
  const hearts = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 6.3 + (i % 3) * 2.1) % 96}%`,
      size: 12 + (i % 4) * 6,
      duration: 14 + (i % 6) * 3.2,
      delay: -(i * 1.4),
      drift: `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 9)}px`,
      spin: `${(i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 8)}deg`,
      opacity: 0.14 + (i % 3) * 0.06,
      color: i % 3 === 0 ? '#e38ca1' : i % 3 === 1 ? '#f2b5c4' : '#d89b79',
    }));
  }, [count]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {hearts.map((h) => (
        <svg
          key={h.id}
          viewBox="0 0 24 24"
          fill={h.color}
          style={{
            position: 'absolute',
            left: h.left,
            width: `${h.size}px`,
            height: `${h.size}px`,
            '--drift': h.drift,
            '--spin': h.spin,
            '--heart-opacity': h.opacity,
            animation: `floatHeart ${h.duration}s linear ${h.delay}s infinite`,
            willChange: 'transform, opacity',
          }}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}
    </div>
  );
}
