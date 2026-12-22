import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Section, { SectionTitle } from './Section.jsx';
import { Teddy } from './illustrations.jsx';
import { centerOf, useEffects } from './Effects.jsx';

export default function HugSection() {
  const fx = useEffects();
  const bearRef = useRef(null);
  const [pose, setPose] = useState('idle'); // idle | open | hug
  const [busy, setBusy] = useState(false);
  const [hugs, setHugs] = useState(0);

  const sendHug = () => {
    if (busy) return;
    setBusy(true);
    setPose('open');
    setTimeout(() => {
      setPose('hug');
      setHugs((h) => h + 1);
      const { x, y } = centerOf(bearRef.current);
      fx.burst(x, y, 26);
      fx.rise(x, y + 60, 14);
    }, 900);
    setTimeout(() => {
      setPose('idle');
      setBusy(false);
    }, 4200);
  };

  return (
    <Section id="hug" className="text-center">
      <SectionTitle eyebrow="a very important delivery">The Virtual Hug Section 🧸</SectionTitle>

      <motion.p
        className="mx-auto mb-6 max-w-xl font-hand text-3xl leading-snug text-blush-600 sm:text-4xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Pukuuuu, come hereeeee! You deserve the biggest hug everrrr! 🥺
      </motion.p>

      <div ref={bearRef} className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96">
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-br from-blush-200/80 to-lilac-200/80 blur-2xl"
          animate={pose === 'hug' ? { scale: [1, 1.25, 1.1], opacity: 1 } : { scale: 1, opacity: 0.7 }}
          transition={{ duration: 0.8 }}
          aria-hidden="true"
        />
        <motion.div
          className="relative h-full w-full"
          animate={pose === 'hug' ? { scale: [1, 1.1, 1.04], y: [0, -8, 0] } : pose === 'open' ? { scale: 1.05 } : { y: [0, -8, 0] }}
          transition={pose === 'idle' ? { duration: 3.5, repeat: Infinity } : { duration: 0.7 }}
        >
          <Teddy pose={pose} className="h-full w-full drop-shadow-[0_16px_24px_rgba(240,75,134,0.3)]" label={`A teddy bear ${pose === 'hug' ? 'hugging you' : 'ready for a hug'}`} />
        </motion.div>
      </div>

      <button type="button" onClick={sendHug} disabled={busy} className="btn-cute mt-6 text-lg disabled:opacity-80 sm:text-xl">
        SEND ME A BIG HUGGG 🫂
      </button>

      <div className="mt-6 min-h-[4.5rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          {hugs > 0 && pose !== 'open' && (
            <motion.p
              key={hugs}
              className="font-hand text-3xl font-bold text-blush-600 sm:text-4xl"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              Tightest hug for my favourite human! ❤️
            </motion.p>
          )}
        </AnimatePresence>
        {hugs > 1 && <p className="mt-1 text-sm text-cocoa/60">Hugs delivered: {hugs} 🧸 (there are infinite more where those came from)</p>}
      </div>
    </Section>
  );
}
