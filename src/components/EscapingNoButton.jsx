import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const TAUNTS = [
  'Nice try, Pukuuuu! 😝',
  'Too slow, pookieee! 🙈',
  'Hehe, catch me if you can! 🏃‍♂️💨',
  'I only like the YES button today 😌',
  'Nope nope nope! 🙊',
  'The YES button looks lonely... 🥺',
];

const BUTTON_CLASS =
  'rounded-full border-2 border-lilac-300 bg-white/80 px-7 py-3.5 text-lg font-bold text-lilac-500 shadow-md sm:px-9 sm:py-4 sm:text-xl';

const rectDistance = (px, py, r) => {
  const dx = Math.max(r.left - px, 0, px - r.right);
  const dy = Math.max(r.top - py, 0, py - r.bottom);
  return Math.hypot(dx, dy);
};

const overlaps = (a, b, pad) =>
  a.left < b.right + pad && a.right > b.left - pad && a.top < b.bottom + pad && a.bottom > b.top - pad;

/**
 * A NO button that can never be clicked or tapped. It dodges mouse, touch, pen and
 * keyboard focus and always stays inside the visible screen, away from the YES button.
 * `onClick` only makes it hop again, so it can never trigger anything.
 */
export default function EscapingNoButton({ avoidRefs }) {
  const reduced = useReducedMotion();
  const slotRef = useRef(null);
  const btnRef = useRef(null);
  const target = useRef(null); // last viewport position (left/top)
  const lastHop = useRef(0);
  const [offset, setOffset] = useState({ x: 0, y: 0, r: 0 });
  const [tries, setTries] = useState(0);

  const moveTo = useCallback((vx, vy, rotate = 0) => {
    const slot = slotRef.current?.getBoundingClientRect();
    if (!slot) return;
    target.current = { x: vx, y: vy };
    setOffset({ x: vx - slot.left, y: vy - slot.top, r: rotate });
  }, []);

  const escape = useCallback(
    (px, py) => {
      const btn = btnRef.current;
      if (!btn) return;
      const now = performance.now();
      if (now - lastHop.current < 180) return;
      lastHop.current = now;

      const w = btn.offsetWidth;
      const h = btn.offsetHeight;
      const pad = 14;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const maxX = Math.max(pad, vw - w - pad);
      const maxY = Math.max(pad, vh - h - pad);
      const forbidden = [
        ...(avoidRefs || []).map((r) => r.current?.getBoundingClientRect()),
        ...[...document.querySelectorAll('[data-avoid-no]')].map((el) => el.getBoundingClientRect()),
      ].filter(Boolean);
      const fromX = px ?? vw / 2;
      const fromY = py ?? vh / 2;

      let best = null;
      let bestScore = -1;
      for (let i = 0; i < 60; i++) {
        const x = pad + Math.random() * (maxX - pad);
        const y = pad + Math.random() * (maxY - pad);
        const box = { left: x, top: y, right: x + w, bottom: y + h };
        if (forbidden.some((f) => overlaps(box, f, 16))) continue;
        const dist = Math.hypot(x + w / 2 - fromX, y + h / 2 - fromY);
        if (dist > bestScore) {
          best = { x, y };
          bestScore = dist;
        }
        if (dist > 220 && i > 12) break;
      }
      if (!best) best = { x: Math.random() < 0.5 ? pad : maxX, y: Math.random() < 0.5 ? pad : maxY };
      moveTo(best.x, best.y, (Math.random() - 0.5) * 24);
      setTries((t) => t + 1);
    },
    [avoidRefs, moveTo],
  );

  // Mouse, pen and touch: dodge as soon as a pointer gets close.
  useEffect(() => {
    const onPointer = (e) => {
      const btn = btnRef.current;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const radius = e.pointerType === 'touch' ? 110 : 95;
      if (e.type === 'pointermove' && e.pointerType === 'touch' && e.buttons === 0) return;
      if (rectDistance(e.clientX, e.clientY, r) < radius) escape(e.clientX, e.clientY);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, [escape]);

  // Keep it on screen if the window is resized / rotated.
  useLayoutEffect(() => {
    const onResize = () => {
      const btn = btnRef.current;
      if (!btn || !target.current) return;
      const x = Math.min(Math.max(14, target.current.x), Math.max(14, window.innerWidth - btn.offsetWidth - 14));
      const y = Math.min(Math.max(14, target.current.y), Math.max(14, window.innerHeight - btn.offsetHeight - 14));
      moveTo(x, y, offset.r);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [moveTo, offset.r]);

  const dodge = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const r = btnRef.current?.getBoundingClientRect();
    escape(r ? r.left + r.width / 2 : undefined, r ? r.top + r.height / 2 : undefined);
  };

  const handleFocus = () => {
    // Keyboard users: hop away and hand focus to the YES button instead.
    const r = btnRef.current?.getBoundingClientRect();
    lastHop.current = 0;
    escape(r ? r.left + r.width / 2 : undefined, r ? r.top + r.height / 2 : undefined);
    avoidRefs?.[0]?.current?.focus();
  };

  return (
    <>
      {/* The slot keeps the layout stable while the button runs around the screen */}
      <span ref={slotRef} className="relative inline-block">
        <span className={`invisible inline-block ${BUTTON_CLASS}`} aria-hidden="true">
          NO 😤
        </span>
        <motion.button
          ref={btnRef}
          type="button"
          aria-label="NO (this playful button runs away and can't be pressed)"
          className={`absolute left-0 top-0 z-20 touch-none ${BUTTON_CLASS}`}
          animate={{ x: offset.x, y: offset.y, rotate: offset.r }}
          transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 15, mass: 0.7 }}
          onClick={dodge}
          onPointerDown={(e) => e.preventDefault()}
          onMouseDown={(e) => e.preventDefault()}
          onTouchEnd={(e) => e.preventDefault()}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && dodge(e)}
          onFocus={handleFocus}
        >
          NO 😤
        </motion.button>
      </span>
      <p className="sr-only" aria-live="polite">
        {tries > 0 ? TAUNTS[(tries - 1) % TAUNTS.length] : ''}
      </p>
      <TauntBubble tries={tries} taunts={TAUNTS} />
    </>
  );
}

function TauntBubble({ tries, taunts }) {
  if (tries === 0) return null;
  return (
    <motion.span
      key={tries}
      aria-hidden="true"
      className="pointer-events-none fixed left-1/2 top-4 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/80 px-4 py-1.5 font-hand text-xl text-lilac-500 shadow"
      initial={{ opacity: 0, y: -10, scale: 0.8 }}
      animate={{ opacity: [0, 1, 1, 0], y: [-10, 0, 0, -6], scale: 1 }}
      transition={{ duration: 1.6, times: [0, 0.12, 0.8, 1] }}
    >
      {taunts[(tries - 1) % taunts.length]}
    </motion.span>
  );
}
