import { motion } from 'framer-motion';
import { SvgHeart } from './illustrations.jsx';

export default function Loader() {
  return (
    <motion.div
      key="loader"
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-blush-100 via-lilac-100 to-cream px-6 text-center"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative">
        <svg viewBox="0 0 100 100" className="beat h-28 w-28 drop-shadow-[0_8px_20px_rgba(240,75,134,0.45)]" aria-hidden="true">
          <SvgHeart x={50} y={52} s={3.6} fill="#ff6fa0" />
          <ellipse cx="34" cy="34" rx="7" ry="4" fill="#fff" opacity="0.5" transform="rotate(-35 34 34)" />
        </svg>
        <span className="twinkle absolute -right-4 -top-2 text-2xl">✨</span>
        <span className="twinkle absolute -left-5 bottom-2 text-xl" style={{ animationDelay: '0.8s' }}>
          ✨
        </span>
      </div>
      <p className="font-hand text-3xl text-blush-700 sm:text-4xl">Preparing something special for Pukuuuu...</p>
      <div className="h-2 w-52 overflow-hidden rounded-full bg-white/70">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blush-400 to-lilac-400"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2.4, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  );
}
