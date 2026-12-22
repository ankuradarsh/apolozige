import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import Section, { SectionTitle } from './Section.jsx';
import { scenes } from './illustrations.jsx';

const PHOTOS = [
  { scene: 'TeddiesHug', caption: 'Sending you the biggest virtual huggggg!' },
  { scene: 'KittensCuddling', caption: 'Us on a lazy day: cuddled up, ignoring the whole world 🐱' },
  { scene: 'HoldingHands', caption: 'My hand will always be right here for you.', wide: true },
  { scene: 'MoonCouple', caption: 'My favourite person in this entire universe ❤️' },
  { scene: 'PinkRoses', caption: 'Pink roses, because you deserve every pretty thing.' },
  { scene: 'Umbrella', caption: 'Rain or shine, my umbrella is yours, Pukuuuu.' },
  { scene: 'BearHeart', caption: 'A little reminder that you are sooooo loved.' },
  { scene: 'Sunset', caption: 'Every sunset is prettier when I think of you.', wide: true },
  { scene: 'Stargazing', caption: "I could count every star and still run out before my reasons to love you." },
  { scene: 'LoveLetter', caption: 'Tiny love letters, just for you ✉️' },
  { scene: 'CatBalloon', caption: 'My forever favourite Pukuuuu.' },
  { scene: 'FlowerField', caption: 'If happiness had a face, it would be yours.' },
  { scene: 'BearAndKitty', caption: 'Tiny gestures, giant heart. 🧸🐱' },
  { scene: 'Rainbow', caption: "Every storm ends in a rainbow. I'm right here, pookieee." },
];

const TILTS = [-3, 2.5, -1.5, 3, -2.5, 1.5, -3.5, 2, -2, 3.5, -1, 2.5, -3, 1.5];

export default function Gallery() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <Section id="gallery">
      <SectionTitle eyebrow="a tiny scrapbook of us" sub="Tap any little memory to take a closer look.">
        Our Little Love Gallery 📸
      </SectionTitle>

      <div className="grid grid-flow-dense grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {PHOTOS.map((p, i) => {
          const Scene = scenes[p.scene];
          return (
            <motion.div
              key={p.scene}
              className={`${p.wide ? 'md:col-span-2' : ''}`}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
            >
              <div className="bob h-full" style={{ '--r': `${TILTS[i]}deg`, '--bob-dur': `${4 + (i % 4)}s`, '--bob-delay': `${(i % 5) * -0.8}s` }}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`Open photo: ${p.caption}`}
                  className="group relative flex h-full w-full flex-col rounded-md bg-white p-2 pb-3 text-left shadow-[0_10px_30px_-8px_rgba(160,60,110,0.35)] transition duration-300 hover:z-10 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.05] focus-visible:z-10 sm:p-3 sm:pb-4"
                >
                  <span className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-3deg] rounded-sm bg-blush-200/80 shadow-sm" aria-hidden="true" />
                  <div className={`overflow-hidden rounded-sm ${p.wide ? 'aspect-square md:aspect-[2/1]' : 'aspect-square'}`}>
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-110">
                      <Scene />
                    </div>
                  </div>
                  <p className="mt-2 font-hand text-lg leading-tight text-cocoa sm:text-2xl">{p.caption}</p>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[70] grid place-items-center bg-cocoa/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Photo preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.figure
              className="relative w-full max-w-md rounded-md bg-white p-3 pb-5 shadow-2xl"
              initial={{ scale: 0.7, rotate: -6 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(null)}
                aria-label="Close photo"
                className="absolute -right-3 -top-3 grid h-10 w-10 place-items-center rounded-full bg-blush-500 text-white shadow-lg"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="aspect-square overflow-hidden rounded-sm">{(() => { const S = scenes[PHOTOS[open].scene]; return <S />; })()}</div>
              <figcaption className="mt-3 text-center font-hand text-3xl text-cocoa">{PHOTOS[open].caption}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
