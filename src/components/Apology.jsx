import { motion } from 'framer-motion';
import { HeartHandshake, Smile, Sun, Gem } from 'lucide-react';
import Section, { SectionTitle } from './Section.jsx';
import { BearIllustration } from './illustrations.jsx';

const CARDS = [
  {
    icon: HeartHandshake,
    title: "I'm so, so sorry, Pukuuuu",
    tint: 'from-blush-200/70',
    text: [
      "Pukuuuu, I've been sitting with this for a while now, and the truth is really simple: I hurt you, and I'm genuinely sorry. Not the \"sorry, but...\" kind. Not the \"sorry you feel that way\" kind either. Just plain, honest, from-the-heart sorry.",
      "You didn't deserve to feel sad because of me, and it breaks my heart a little that I was the reason for it.",
    ],
  },
  {
    icon: Smile,
    title: 'Your happiness is my favourite thing',
    tint: 'from-lilac-200/70',
    text: [
      "My love, your happiness means so much more to me than you probably realise. When you're smiling, my whole day feels lighter. When you're sad, something in me just feels off, and it's even worse when I'm the cause.",
      "I never want to be the reason that the light in your eyes dims, pookieee. I want to be someone who adds to your smile, not takes it away.",
    ],
  },
  {
    icon: Sun,
    title: 'Smile, laugh, live',
    tint: 'from-blush-200/70',
    text: [
      "More than anything, I want to see you smiling, laughing till your stomach hurts, and enjoying your life in all the little ways. Eating the foods you love, chasing what makes you happy, being fully yourself.",
      "And if I get to be a small part of those moments, that's honestly the best thing in my world.",
    ],
  },
  {
    icon: Gem,
    title: 'You are precious to me',
    tint: 'from-blush-200/70',
    wide: true,
    text: [
      "Pukuuuu, I never want to take your presence for granted. You are one of the best things that has ever happened to me, and I don't want to forget it even on busy, tired, or grumpy days. Thank you for being you, and for being mine. I love you, my favourite human. 🧸💗",
    ],
  },
];

export default function Apology() {
  return (
    <Section id="apology">
      <SectionTitle eyebrow="Pukuuuu, please read this slowly..." sub="Take your time. There's no rush, and nothing you have to say back.">
        A Little Something From My Heart... 💗
      </SectionTitle>

      <div className="grid gap-6 md:grid-cols-2">
        {CARDS.map((c, i) => (
          <motion.article
            key={c.title}
            className={`glass relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${c.tint} to-white/40 p-6 sm:p-8 ${c.wide ? 'md:col-span-2' : ''}`}
            initial={{ opacity: 0, y: 40, rotate: i % 2 ? 1.5 : -1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            whileHover={{ y: -6 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: (i % 2) * 0.12 }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/80 text-blush-500 shadow">
                <c.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-hand text-3xl font-bold leading-none text-blush-700 sm:text-4xl">{c.title}</h3>
            </div>
            {c.text.map((p, j) => (
              <p key={j} className="mb-3 text-base leading-relaxed text-cocoa/90 last:mb-0 sm:text-lg">
                {p}
              </p>
            ))}
            {c.wide && (
              <BearIllustration className="absolute -bottom-2 right-3 hidden h-28 w-auto opacity-90 sm:block" />
            )}
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
