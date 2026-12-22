import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Section, { SectionTitle } from './Section.jsx';
import { centerOf, useEffects } from './Effects.jsx';

const REASONS = [
  'Because your smile is my favourite sight in the whole world.',
  'Because your voice makes everything feel better, even the worst days.',
  'Because even your little complaints are adorable (yes, even those 🙈).',
  'Because you make ordinary moments feel special.',
  'Because I love listening to you, even when you are just telling me about nothing.',
  'Because your happiness matters to me more than I can say.',
  "Because you're uniquely, perfectly you.",
  'Because I love all the little things that make you who you are.',
  'Because you care so deeply, and that is beautiful.',
  'Because your laugh is the most contagious thing ever.',
  'Because you make me want to be a better person.',
  'Because home feels like wherever you are.',
  'Because you have the cutest way of getting annoyed at me.',
  'Because you feel things deeply, and that is never "too much".',
  'Because your little messages are the best part of my day.',
  "Because you're my favourite human, with no competition at all.",
  'Because even when we disagree, I never stop choosing you.',
  "Because you're you, Pukuuuu, and honestly that is the whole reason. 💗",
];

const TINTS = [
  'from-blush-200 to-white',
  'from-lilac-200 to-white',
  'from-[#ffe9c9] to-white',
  'from-blush-300/70 to-lilac-100',
];

export default function Reasons() {
  const fx = useEffects();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [seen, setSeen] = useState(1);
  const total = REASONS.length;

  const go = (d, e) => {
    const n = (i + d + total) % total;
    setDir(d);
    setI(n);
    setSeen((s) => Math.max(s, n + 1));
    const { x, y } = centerOf(e.currentTarget);
    fx.rise(x, y, 4);
  };

  return (
    <Section id="reasons" className="!max-w-3xl">
      <SectionTitle eyebrow="just a few of the many..." sub={`I found ${total} so far, but I'm sure there are a million more.`}>
        Reasons Why I Love You 🌷
      </SectionTitle>

      <div className="relative mx-auto max-w-xl">
        {/* peeking cards behind */}
        <div className="absolute inset-0 translate-y-3 rotate-3 rounded-[2.5rem] bg-lilac-200/70" aria-hidden="true" />
        <div className="absolute inset-0 translate-y-1.5 -rotate-2 rounded-[2.5rem] bg-blush-200/80" aria-hidden="true" />

        <div className="relative min-h-[17rem] overflow-hidden rounded-[2.5rem] sm:min-h-[19rem]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={i}
              custom={dir}
              initial={{ opacity: 0, x: dir * 80, rotate: dir * 6, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, x: dir * -80, rotate: dir * -6, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className={`glass flex min-h-[17rem] flex-col items-center justify-center bg-gradient-to-br ${TINTS[i % TINTS.length]} p-8 text-center sm:min-h-[19rem] sm:p-10`}
              role="group"
              aria-roledescription="reason"
              aria-label={`Reason ${i + 1} of ${total}`}
              aria-live="polite"
            >
              <span className="mb-3 text-4xl" aria-hidden="true">
                {['🌷', '💗', '🧸', '🦋', '🌸', '✨'][i % 6]}
              </span>
              <p className="font-display text-2xl font-semibold leading-snug text-cocoa sm:text-3xl">{REASONS[i]}</p>
              <p className="mt-4 font-hand text-xl text-blush-500">
                reason #{i + 1}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button type="button" onClick={(e) => go(-1, e)} className="btn-soft !p-3" aria-label="Previous reason">
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <button type="button" onClick={(e) => go(1, e)} className="btn-cute text-lg">
          {seen < total ? 'Show me another reason 💗' : 'Again, again! 💗'} <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-1.5" aria-hidden="true">
        {REASONS.map((_, n) => (
          <motion.span
            key={n}
            className={`text-lg ${n < seen ? '' : 'opacity-30 grayscale'}`}
            animate={n === i ? { scale: [1, 1.5, 1.2] } : { scale: 1 }}
          >
            {n < seen ? '💗' : '🤍'}
          </motion.span>
        ))}
      </div>
      <p className="mt-2 text-center text-sm font-bold text-blush-600">
        {seen} of {total} reasons collected
      </p>
    </Section>
  );
}
