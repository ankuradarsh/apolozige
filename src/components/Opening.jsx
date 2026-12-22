import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Teddy } from './illustrations.jsx';
import EscapingNoButton from './EscapingNoButton.jsx';
import { centerOf, useEffects } from './Effects.jsx';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.35, delayChildren: 0.2 } },
};
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Opening({ onDone }) {
  const fx = useEffects();
  const yesRef = useRef(null);
  const questionRef = useRef(null);
  const noteRef = useRef(null);
  const [yes, setYes] = useState(false);
  const avoidRefs = useRef([yesRef, questionRef, noteRef]).current;

  const forgive = () => {
    if (yes) return;
    const { x, y } = centerOf(yesRef.current);
    fx.burst(x, y, 34);
    fx.confetti(90);
    setYes(true);
    setTimeout(() => fx.burst(window.innerWidth / 2, window.innerHeight / 2.4, 30), 700);
    setTimeout(() => fx.rise(window.innerWidth / 2, window.innerHeight - 40, 16), 1400);
  };

  // Move on automatically after the celebration (there is also a button for it).
  useEffect(() => {
    if (!yes) return undefined;
    const t = setTimeout(onDone, 6000);
    return () => clearTimeout(t);
  }, [yes, onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-gradient-to-br from-blush-100/90 via-lilac-100/90 to-cream/90 px-4 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.8 }}
    >
      <AnimatePresence mode="wait">
        {!yes ? (
          <motion.div
            key="ask"
            className="flex w-full max-w-2xl flex-col items-center"
            variants={container}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <motion.h1 variants={rise} className="font-hand text-4xl font-bold text-blush-600 sm:text-6xl">
              Heyyyyy Pukuuuu! 🥺💕
            </motion.h1>
            <motion.p variants={rise} className="mt-1 font-hand text-2xl text-lilac-500 sm:mt-2 sm:text-3xl">
              Someone has something very special to tell you...
            </motion.p>

            <motion.div variants={rise} className="bob my-1 sm:my-3">
              <Teddy pose="heart" className="h-[24dvh] max-h-60 min-h-32 w-auto drop-shadow-[0_12px_20px_rgba(240,75,134,0.3)]" label="A teddy bear holding a heart" />
            </motion.div>

            <motion.h2
              ref={questionRef}
              variants={rise}
              className="font-display text-3xl font-bold leading-tight text-cocoa sm:text-5xl"
            >
              <span className="text-gradient">Pukuuuu, will you please forgive me?</span> 🥺👉👈
            </motion.h2>

            <motion.div variants={rise} className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:mt-8 sm:gap-6">
              <motion.button
                ref={yesRef}
                type="button"
                onClick={forgive}
                className="relative z-30 rounded-full bg-gradient-to-br from-blush-400 to-blush-600 px-7 py-3.5 text-lg font-extrabold text-white shadow-soft sm:px-10 sm:py-4 sm:text-2xl"
                animate={{ boxShadow: ['0 0 0 0 rgba(255,111,160,0.55)', '0 0 0 18px rgba(255,111,160,0)'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                whileTap={{ scale: 0.96 }}
              >
                YES, I FORGIVE YOU! 💗
              </motion.button>
              <EscapingNoButton avoidRefs={avoidRefs} />
            </motion.div>

            <motion.p ref={noteRef} variants={rise} className="mt-5 font-hand text-xl text-blush-700/80 sm:text-2xl">
              Hehe, that button knows how much we love each other! 🙈
            </motion.p>
            <motion.p variants={rise} className="mt-1 text-xs text-cocoa/60">
              (And whatever you choose, I'll respect it. 💗)
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="yay"
            className="flex w-full max-w-2xl flex-col items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 160, damping: 14 }}
            role="status"
          >
            <motion.div animate={{ y: [0, -18, 0], rotate: [-3, 3, -3] }} transition={{ duration: 1.1, repeat: Infinity }}>
              <Teddy pose="hug" className="h-[30dvh] max-h-72 w-auto drop-shadow-[0_12px_20px_rgba(240,75,134,0.3)]" label="A happy teddy bear with closed eyes" />
            </motion.div>
            <h2 className="mt-3 font-hand text-4xl font-bold leading-tight text-blush-600 sm:text-6xl">
              YAYYYYY! MY PUKUUUU FORGAVE ME! 🥹❤️
            </h2>
            <p className="mt-3 font-hand text-2xl text-lilac-500 sm:text-3xl">Thank you for giving me this chance, my love.</p>
            <button type="button" onClick={onDone} className="btn-cute mt-6 text-lg">
              Read what's in my heart <Heart className="h-5 w-5 fill-white" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
