import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EffectsContext = createContext(null);
export const useEffects = () => useContext(EffectsContext);

const HEARTS = ['💗', '💖', '💕', '💞', '❤️', '🩷', '💘'];
const SPARKS = ['✨', '🌸', '⭐', '🦋', '💫'];
const CONFETTI = ['#ff6fa0', '#ffbcd3', '#b595f5', '#ffd86b', '#8fd9c2', '#ffffff', '#ff94b8'];

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** Provides imperative heart / confetti effects to the whole app. */
export function EffectsProvider({ children }) {
  const [items, setItems] = useState([]);
  const reduced = useReducedMotion();
  const batchId = useRef(0);

  const spawn = useCallback(
    (make, count, ttl) => {
      const batch = ++batchId.current;
      const n = reduced ? Math.min(count, 5) : count;
      const created = Array.from({ length: n }, (_, i) => ({ ...make(i), id: `${batch}-${i}`, batch }));
      setItems((prev) => [...prev, ...created]);
      setTimeout(() => setItems((prev) => prev.filter((it) => it.batch !== batch)), ttl);
    },
    [reduced],
  );

  /** Radial explosion of hearts from a point */
  const burst = useCallback(
    (x, y, count = 22) =>
      spawn(
        () => {
          const angle = rand(0, Math.PI * 2);
          const dist = rand(70, 230);
          return {
            kind: 'emoji',
            char: Math.random() < 0.18 ? pick(SPARKS) : pick(HEARTS),
            x,
            y,
            dx: Math.cos(angle) * dist,
            dy: Math.sin(angle) * dist - rand(10, 80),
            size: rand(18, 38),
            rot: rand(-50, 50),
            dur: rand(1.1, 1.9),
            delay: rand(0, 0.12),
            fall: 60,
          };
        },
        count,
        2400,
      ),
    [spawn],
  );

  /** Hearts that float gently upward from a point */
  const rise = useCallback(
    (x, y, count = 10) =>
      spawn(
        () => ({
          kind: 'emoji',
          char: pick(HEARTS),
          x: x + rand(-40, 40),
          y,
          dx: rand(-60, 60),
          dy: -rand(160, 380),
          size: rand(18, 34),
          rot: rand(-30, 30),
          dur: rand(1.8, 2.8),
          delay: rand(0, 0.5),
          fall: 0,
        }),
        count,
        3600,
      ),
    [spawn],
  );

  /** Confetti raining from the top of the screen */
  const confetti = useCallback(
    (count = 70) =>
      spawn(
        () => ({
          kind: 'confetti',
          x: rand(0, window.innerWidth),
          y: -20,
          dx: rand(-80, 80),
          dy: window.innerHeight + 60,
          color: pick(CONFETTI),
          w: rand(6, 11),
          h: rand(9, 16),
          round: Math.random() < 0.3,
          rot: rand(-540, 540),
          dur: rand(2.2, 4),
          delay: rand(0, 0.8),
        }),
        count,
        5200,
      ),
    [spawn],
  );

  const api = useMemo(() => ({ burst, rise, confetti }), [burst, rise, confetti]);

  return (
    <EffectsContext.Provider value={api}>
      {children}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
        {items.map((it) =>
          it.kind === 'emoji' ? (
            <motion.span
              key={it.id}
              className="absolute select-none leading-none"
              style={{ left: it.x, top: it.y, fontSize: it.size }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0, rotate: 0 }}
              animate={{
                x: it.dx,
                y: [0, it.dy, it.dy + it.fall],
                opacity: [0, 1, 1, 0],
                scale: [0, 1.25, 1, 0.9],
                rotate: it.rot,
              }}
              transition={{ duration: it.dur, delay: it.delay, ease: 'easeOut' }}
            >
              {it.char}
            </motion.span>
          ) : (
            <motion.span
              key={it.id}
              className="absolute block"
              style={{
                left: it.x,
                top: it.y,
                width: it.w,
                height: it.h,
                background: it.color,
                borderRadius: it.round ? '50%' : 2,
              }}
              initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
              animate={{ x: [0, it.dx, -it.dx / 2], y: it.dy, opacity: [1, 1, 0], rotate: it.rot }}
              transition={{ duration: it.dur, delay: it.delay, ease: 'easeIn' }}
            />
          ),
        )}
      </div>
    </EffectsContext.Provider>
  );
}

/** Helper: centre point of an element in viewport coordinates */
export function centerOf(el) {
  if (!el) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}
