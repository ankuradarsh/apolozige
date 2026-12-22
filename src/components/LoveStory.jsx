import { motion } from 'framer-motion';
import Section, { SectionTitle } from './Section.jsx';

const THOUGHTS = [
  { emoji: '🌧️➡️🌈', text: "I don't just want to love you on your happiest days. I want to understand you on your difficult days too." },
  { emoji: '😊', text: 'Your smile genuinely makes my day better. Every single time.' },
  { emoji: '🫶', text: 'I want to be someone with whom you can feel safe expressing every emotion.' },
  { emoji: '🫧', text: "I don't expect you to be happy all the time. You're allowed to be sad, tired, grumpy, or just quiet." },
  { emoji: '💭', text: "Your feelings matter to me, even when I don't immediately understand them." },
  { emoji: '📷', text: 'I want to build beautiful memories with you. So many of them.' },
  { emoji: '🧸', text: 'I want to keep choosing you, understanding you, and growing with you.' },
];

const FINAL =
  "Pukuuuu, I know we're not officially anything yet, only because I haven't asked you yet. But we've already started something, and we've already told each other how we feel. So whatever we are right now, I don't want a perfect relationship. I want a relationship where we keep learning, communicating, forgiving, and loving each other a little better every day. ❤️";

export default function LoveStory() {
  const words = FINAL.split(' ');
  return (
    <Section id="story" className="!max-w-4xl">
      <SectionTitle eyebrow="a few things I need you to hear">Things I Want You To Know About My Love For You 💞</SectionTitle>

      <ol className="relative space-y-6 sm:space-y-10">
        <div className="absolute bottom-0 left-5 top-0 w-0.5 bg-gradient-to-b from-blush-300 via-lilac-300 to-blush-300 sm:left-1/2" aria-hidden="true" />
        {THOUGHTS.map((t, i) => {
          const left = i % 2 === 0;
          return (
            <motion.li
              key={i}
              className={`relative pl-14 sm:flex sm:w-1/2 sm:pl-0 ${left ? 'sm:pr-10' : 'sm:ml-auto sm:pl-10'}`}
              initial={{ opacity: 0, x: left ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7 }}
            >
              <span
                className={`absolute left-0 top-3 grid h-10 w-10 place-items-center rounded-full bg-white text-xl shadow-soft sm:top-5 ${left ? 'sm:left-auto sm:-right-5' : 'sm:-left-5'}`}
                aria-hidden="true"
              >
                <span className="beat" style={{ animationDelay: `${i * 0.3}s` }}>
                  💗
                </span>
              </span>
              <div className="glass rounded-3xl p-5 sm:p-6">
                <div className="mb-1 text-2xl" aria-hidden="true">
                  {t.emoji}
                </div>
                <p className="font-hand text-2xl leading-snug text-cocoa sm:text-3xl">{t.text}</p>
              </div>
            </motion.li>
          );
        })}
      </ol>

      <motion.blockquote
        className="relative mx-auto mt-16 max-w-3xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blush-300/70 via-white/70 to-lilac-300/70 p-8 text-center shadow-soft sm:p-12"
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8 }}
      >
        <span className="beat absolute left-4 top-3 text-3xl" aria-hidden="true">💞</span>
        <span className="beat absolute bottom-3 right-4 text-3xl" aria-hidden="true" style={{ animationDelay: '0.6s' }}>💞</span>
        <p className="font-display text-2xl font-semibold leading-relaxed text-cocoa sm:text-3xl" aria-label={FINAL}>
          {words.map((w, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="inline-block"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }}
            >
              {w}&nbsp;
            </motion.span>
          ))}
        </p>
      </motion.blockquote>
    </Section>
  );
}
