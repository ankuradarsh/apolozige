import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Smile } from 'lucide-react';
import { SvgHeart } from './illustrations.jsx';
import { centerOf, useEffects } from './Effects.jsx';

const PARAGRAPHS = [
  'I know that sometimes I might not express myself perfectly, and sometimes my actions might not match the love I have in my heart. But please know that you are incredibly precious to me.',
  "I never want you to feel that your emotions are too much or that your feelings don't matter. I want to listen, understand, and make you feel heard.",
  "I don't want to just say that I love you. I want to show it through the way I treat you, the way I listen to you, and the way I stand beside you.",
  'Your happiness genuinely matters to me. I want to see you smiling, laughing, chasing your dreams, and enjoying every little beautiful thing life has to offer.',
  "I'm sorry for the moments when I made you sad. I cannot change what has already happened, but I can take responsibility and work on becoming better.",
  "You don't have to pretend everything is okay just because I made this website. Take your time, feel whatever you feel, and know that I'm here to listen.",
  "I love you soooo much, Pukuuuu. More than these words, more than this little website, and more than I could ever explain.",
];

export default function Letter() {
  const fx = useEffects();
  const [stage, setStage] = useState('closed'); // closed | opening | open
  const [smiled, setSmiled] = useState(false);
  const loveRef = useRef(null);
  const smileRef = useRef(null);

  const openEnvelope = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    setTimeout(() => setStage('open'), 1500);
  };

  const sendSmile = () => {
    setSmiled(true);
    const { x, y } = centerOf(smileRef.current);
    fx.burst(x, y, 26);
    fx.rise(x, y, 12);
  };

  return (
    <section id="letter" className="relative z-10 flex min-h-[100dvh] items-center justify-center px-4 py-20">
      <AnimatePresence mode="wait">
        {stage !== 'open' ? (
          <motion.div
            key="envelope"
            className="flex flex-col items-center text-center"
            exit={{ opacity: 0, scale: 0.8, y: -40 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl font-bold text-cocoa sm:text-5xl">The Final Love Letter 💌</h2>
            <p className="mt-2 font-hand text-2xl text-lilac-500 sm:text-3xl">One last thing, just for you, Pukuuuu.</p>

            <button
              type="button"
              onClick={openEnvelope}
              aria-label="Open the love letter"
              className="group relative mt-10 h-52 w-72 sm:h-64 sm:w-96"
              style={{ perspective: 900 }}
            >
              <motion.div
                className="relative h-full w-full"
                animate={stage === 'closed' ? { y: [0, -10, 0], rotate: [-1.5, 1.5, -1.5] } : { y: 0 }}
                transition={{ duration: 3.2, repeat: stage === 'closed' ? Infinity : 0 }}
              >
                {/* letter sliding out */}
                <motion.div
                  className="absolute inset-x-5 bottom-4 top-4 rounded-lg bg-white p-4 shadow"
                  animate={stage === 'opening' ? { y: -110 } : { y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
                >
                  <div className="space-y-2" aria-hidden="true">
                    <div className="h-2 w-2/3 rounded-full bg-blush-200" />
                    <div className="h-2 w-full rounded-full bg-blush-100" />
                    <div className="h-2 w-5/6 rounded-full bg-blush-100" />
                  </div>
                </motion.div>
                {/* envelope body */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl bg-gradient-to-br from-blush-200 to-blush-300 shadow-soft">
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top right, transparent 49.5%, rgba(255,255,255,.35) 50%) left/50% 100% no-repeat, linear-gradient(to top left, transparent 49.5%, rgba(255,255,255,.35) 50%) right/50% 100% no-repeat' }} />
                </div>
                {/* flap */}
                <motion.div
                  className="absolute inset-x-0 top-0 h-1/2 origin-top"
                  style={{ transformStyle: 'preserve-3d', zIndex: stage === 'opening' ? 0 : 3 }}
                  animate={{ rotateX: stage === 'opening' ? 180 : 0 }}
                  transition={{ duration: 0.7 }}
                >
                  <div
                    className="h-full w-full rounded-t-2xl bg-gradient-to-b from-blush-400 to-blush-300"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', backfaceVisibility: 'hidden' }}
                  />
                </motion.div>
                {/* wax heart seal */}
                <motion.div
                  className="absolute left-1/2 top-1/2 z-[4] -translate-x-1/2 -translate-y-1/2"
                  animate={stage === 'opening' ? { scale: 0, opacity: 0 } : { scale: [1, 1.12, 1] }}
                  transition={stage === 'opening' ? { duration: 0.3 } : { duration: 1.4, repeat: Infinity }}
                >
                  <svg viewBox="0 0 48 48" className="h-14 w-14 drop-shadow-lg" aria-hidden="true">
                    <SvgHeart x={24} y={25} s={1.9} fill="#e5457f" />
                    <ellipse cx="17" cy="16" rx="4" ry="2.4" fill="#fff" opacity="0.5" transform="rotate(-35 17 16)" />
                  </svg>
                </motion.div>
              </motion.div>
            </button>
            <p className="mt-8 font-hand text-2xl text-blush-600 sm:text-3xl">{stage === 'closed' ? 'Tap the envelope to open it 💗' : 'Opening...'}</p>
          </motion.div>
        ) : (
          <motion.article
            key="letter"
            className="glass relative w-full max-w-2xl rounded-[2rem] bg-gradient-to-b from-white/80 to-cream/80 p-6 sm:p-12"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-4xl" aria-hidden="true">💌</span>
            <h2 className="mb-5 font-hand text-4xl font-bold text-blush-600 sm:text-5xl">My dearest Pukuuuu,</h2>

            <div className="space-y-4 text-base leading-relaxed text-cocoa sm:text-lg">
              {PARAGRAPHS.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, delay: i === 0 ? 0.5 : 0 }}
                >
                  {p}
                </motion.p>
              ))}
              <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="font-hand text-2xl sm:text-3xl">
                Forever sending you hugs, kisses, and endless love.
              </motion.p>
              <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-right font-hand text-3xl text-blush-600 sm:text-4xl">
                Your favourite idiot,
                <br />
                Ankurrrrr ❤️
              </motion.p>
            </div>

            <motion.div
              ref={loveRef}
              className="mt-10 text-center"
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 120, damping: 12 }}
              onViewportEnter={() => {
                const { x, y } = centerOf(loveRef.current);
                fx.burst(x, y, 24);
              }}
            >
              <p className="beat font-display text-3xl font-extrabold leading-tight sm:text-5xl">
                <span className="text-gradient">I LOVE YOUUUUU, MY PUKUUUU!</span> 🥹💗🧸
              </p>
              <p className="mt-6 font-hand text-2xl text-lilac-500 sm:text-3xl">
                One last question... Can I have one tiny smile from you? 👉👈
              </p>
              <button ref={smileRef} type="button" onClick={sendSmile} className="btn-soft mt-4">
                <Smile className="h-5 w-5" aria-hidden="true" /> Here's a tiny smile
              </button>
              <div aria-live="polite" className="min-h-[3rem]">
                {smiled && (
                  <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 font-hand text-2xl text-blush-600 sm:text-3xl">
                    That smile just made my whole day. Whenever you're ready, and only then. I'll be right here. 🥹💗
                  </motion.p>
                )}
              </div>
            </motion.div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
