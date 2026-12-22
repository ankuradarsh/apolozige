import { motion } from 'framer-motion';
import { Flower2, HeartHandshake, Sparkles, Smile, Ear, Footprints, Sun, LifeBuoy, Gem } from 'lucide-react';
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
    icon: Sparkles,
    title: 'You are never unimportant',
    tint: 'from-[#ffe9c9]/80',
    text: [
      "I never ever want you to feel unloved, ignored, or like you're not a priority. If I ever made you feel that way, even for a second, I'm sorry. You are important. You are so, so important to me.",
      "Meri jaan, if you ever feel like that again, please tell me. I'd much rather hear it from you than have you carry it alone.",
    ],
  },
  {
    icon: Flower2,
    title: 'Beyond what words can explain',
    tint: 'from-blush-200/70',
    text: [
      "I'm not great at putting big feelings into perfect words (you know your crazy boy 🙈), but I'll try: I love you beyond what words can explain. It's in the little things, thinking of you randomly, wanting to tell you about my day, feeling calm just knowing you exist.",
      "You, Pukuuuu, are my favourite human. That has never changed, not even on the days I've failed to show it properly.",
    ],
  },
  {
    icon: Ear,
    title: 'I want to listen, not defend myself',
    tint: 'from-lilac-200/70',
    text: [
      "Next time something hurts you, I don't want my first reaction to be \"but I meant...\" or \"it wasn't like that\". I want to pause, listen, and actually try to understand how it felt for you.",
      "Your feelings are valid, even when I don't get them straight away. Especially then. Understanding you matters way more to me than winning any argument.",
    ],
  },
  {
    icon: Footprints,
    title: 'Actions, not just promises',
    tint: 'from-[#ffe9c9]/80',
    text: [
      "I know promises are easy to say. That's why I don't want to just promise I'll be better, I want to show you. Through how I talk to you, how I react, how I show up, and how I treat you on ordinary days, not just after a mistake.",
      "Hold me to it, pookieee. Gently if you can, because I'm still learning, but honestly, if you need to.",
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
    icon: LifeBuoy,
    title: 'Even on the difficult days',
    tint: 'from-lilac-200/70',
    text: [
      "We're going to have tough days, because everyone does. I don't want us to go silent or build walls on those days. I want us to talk, to be patient with each other, to say \"hey, I'm struggling\" without fear.",
      "Communicating, understanding and supporting each other: that's the kind of us I want. Even on the hard days. Especially on the hard days.",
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
