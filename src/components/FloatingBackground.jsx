import { useMemo } from 'react';

const ITEMS = ['💗', '💖', '✨', '🌸', '💕', '⭐', '🦋', '🩷', '💞', '🌷', '✨', '💗'];

/** Soft floating hearts, stars, sparkles and butterflies drifting up the screen (pure CSS). */
export default function FloatingBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        char: ITEMS[i % ITEMS.length],
        left: (i * 41 + (i % 5) * 7) % 100,
        size: 14 + ((i * 7) % 22),
        dur: 14 + ((i * 5) % 14),
        delay: -((i * 3.1) % 20),
        dx: ((i % 2 ? 1 : -1) * (20 + ((i * 13) % 60))),
        rot: ((i % 2 ? 1 : -1) * (20 + ((i * 11) % 50))),
        o: 0.35 + ((i * 3) % 5) / 10,
      })),
    [],
  );

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* dreamy blurred colour blobs */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blush-200/60 blur-3xl" />
      <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-lilac-200/60 blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#ffe9c9]/60 blur-3xl" />
      {particles.map((p) => (
        <span
          key={p.id}
          className={`float-up select-none ${p.id >= 14 ? 'hidden md:block' : ''}`}
          style={{
            left: `${p.left}%`,
            fontSize: p.size,
            '--dur': `${p.dur}s`,
            '--delay': `${p.delay}s`,
            '--dx': `${p.dx}px`,
            '--rot': `${p.rot}deg`,
            '--o': p.o,
          }}
        >
          {p.char}
        </span>
      ))}
    </div>
  );
}
