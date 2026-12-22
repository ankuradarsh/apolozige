import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Heart, Music, VolumeX } from 'lucide-react';
import { centerOf, useEffects } from './Effects.jsx';
import { startMusic, stopMusic } from '../lib/music.js';

export default function FloatingTools() {
  const fx = useEffects();
  const heartRef = useRef(null);
  const [showTop, setShowTop] = useState(false);
  const [music, setMusic] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleMusic = async () => {
    if (music) {
      stopMusic();
      setMusic(false);
    } else {
      try {
        await startMusic();
        setMusic(true);
      } catch {
        setMusic(false);
      }
    }
  };

  const releaseHearts = () => {
    const { x, y } = centerOf(heartRef.current);
    fx.rise(x, y - 10, 12);
  };

  return (
    <>
      <button
        type="button"
        data-avoid-no
        onClick={toggleMusic}
        aria-pressed={music}
        aria-label={music ? 'Turn the soft music off' : 'Turn on soft romantic music'}
        className="glass fixed right-4 top-4 z-[60] flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold text-blush-700 transition hover:scale-105"
      >
        {music ? <Music className="h-5 w-5" aria-hidden="true" /> : <VolumeX className="h-5 w-5" aria-hidden="true" />}
        <span className="hidden sm:inline">{music ? 'Music on 🎶' : 'Music off'}</span>
      </button>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-4 left-4 z-[60] grid h-12 w-12 place-items-center rounded-full bg-white/90 text-blush-600 shadow-soft"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ y: -3 }}
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
            <Heart className="absolute -right-1 -top-1 h-5 w-5 fill-blush-500 text-blush-500" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        ref={heartRef}
        data-avoid-no
        type="button"
        onClick={releaseHearts}
        aria-label="Release some hearts"
        className="fixed bottom-4 right-4 z-[60] grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-soft"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        whileTap={{ scale: 0.85 }}
      >
        <Heart className="h-7 w-7 fill-white" aria-hidden="true" />
      </motion.button>
    </>
  );
}
