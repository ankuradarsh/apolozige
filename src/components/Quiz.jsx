import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, ArrowRight } from 'lucide-react';
import Section, { SectionTitle } from './Section.jsx';
import { centerOf, useEffects } from './Effects.jsx';
import { Teddy } from './illustrations.jsx';

// Every answer is lovingly "right". `best` marks the one I was secretly hoping for. 😌
const QUESTIONS = [
  {
    q: 'Who is the biggest pookie between the two of us?',
    options: [
      { a: 'Youuuu!', f: "Awww, you're the pookie, for sure! But shhh... we both are. 🥰" },
      { a: 'Obviously me!', f: 'Haha, confidence! I love it. You ARE a pookie. 😝' },
      { a: 'Both of us! ❤️', f: "CORRECT! Two pookies, one big love. We're the pookie squad! 🧸", best: true },
    ],
  },
  {
    q: 'What makes my entire day better?',
    options: [
      { a: 'Your smile.', f: "Ahhh yes, your smile does that every single time! 😊" },
      { a: 'Your voice.', f: 'Right! Your voice is basically my favourite sound. 🎶' },
      { a: 'Your cute little messages.', f: "Yes! Those little messages light me up. 💌" },
      { a: 'ALL OF THE ABOVE!', f: "PERFECT SCORE! Smile, voice and messages: all of it, Pukuuuu! 🥹", best: true },
    ],
  },
  {
    q: 'If I could give you one thing right now, what would it be?',
    options: [
      { a: 'A warm hug.', f: 'A warm hug is on its way, tightly packed with love! 🫂' },
      { a: 'A forehead kiss.', f: 'Aww, forehead kisses are the best kind. Consider it delivered. 😚' },
      { a: 'Unlimited cuddles.', f: 'Unlimited cuddles, coming right up! 🧸' },
      { a: 'All three!', f: 'Greedy... and I love it! All three, with extra love on top. 💞', best: true },
    ],
  },
  {
    q: 'What is my favourite nickname for you?',
    options: [
      { a: 'Pukuuuu.', f: 'Pukuuuu is such a good one, right? It just feels like you! 🥰' },
      { a: 'Pookieee.', f: 'Pookieee! So soft and so cute, just like you. 🧸' },
      { a: 'My jaan.', f: 'Meri jaan! That one comes straight from the heart. 💗' },
      { a: 'All of them!', f: "ALL OF THEM! You know me so well, my favourite human! 🎉", best: true },
    ],
  },
  {
    q: 'What do I want most?',
    options: [
      { a: 'To see you happy.', f: 'That is such a big one for me. Your happiness comes first. ☀️' },
      { a: 'To understand you better.', f: 'Yes! I really want to understand you better. Always learning. 🌱' },
      { a: 'To make beautiful memories together.', f: 'Memories with you are my favourite thing to collect. 📸' },
      { a: 'Everything mentioned above.', f: "Bingo! I want all of it, with you. 💖", best: true },
    ],
  },
  {
    q: 'What happens when you smile?',
    options: [
      { a: 'My heart melts.', f: 'Melted, like ice cream in the sun. 🍦💗' },
      { a: 'I smile too.', f: "It's contagious! The world gets brighter when you smile. 😄" },
      { a: 'I fall in love all over again.', f: 'EXACTLY. Every. Single. Time. 🥹', best: true },
    ],
  },
  {
    q: 'How much do I love you?',
    options: [
      { a: 'A little.', f: 'Hehe, cute try! It is waaaay more than that. 🙈' },
      { a: 'A lot.', f: 'A lot, yes! But there is even more! 💞' },
      { a: 'More than words can ever explain.', f: 'YES, my Pukuuuu! More than words can explain. 🥹💗', best: true },
    ],
  },
];

export default function Quiz() {
  const fx = useEffects();
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);
  const cardRef = useRef(null);
  const total = QUESTIONS.length;
  const current = QUESTIONS[index];

  const choose = (opt, i, e) => {
    if (picked !== null) return;
    setPicked(i);
    const { x, y } = centerOf(e.currentTarget);
    fx.burst(x, y, opt.best ? 24 : 10);
  };

  const next = () => {
    if (index + 1 >= total) {
      setDone(true);
      setTimeout(() => {
        fx.confetti(90);
        const { x, y } = centerOf(cardRef.current);
        fx.burst(x, y, 30);
      }, 300);
    } else {
      setIndex(index + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setDone(false);
  };

  const progress = done ? 100 : ((index + (picked !== null ? 1 : 0)) / total) * 100;

  return (
    <Section id="quiz" className="!max-w-3xl">
      <SectionTitle eyebrow="a tiny exam, no stress" sub="There are no wrong answers here, only cute ones.">
        How Well Do You Know Your Crazy Boy? 🙈
      </SectionTitle>

      <div ref={cardRef} className="glass relative overflow-hidden rounded-[2.5rem] p-5 sm:p-10">
        <div
          className="mb-6"
          role="progressbar"
          aria-label="Quiz progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div className="mb-2 flex items-center justify-between text-sm font-bold text-blush-600">
            <span>{done ? 'All done! 🎉' : `Question ${index + 1} of ${total}`}</span>
            <span aria-hidden="true">{Math.round(progress)}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/80">
            <motion.div
              className="relative h-full rounded-full bg-gradient-to-r from-blush-300 via-blush-500 to-lilac-400"
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', stiffness: 90, damping: 16 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="mb-6 text-center font-display text-2xl font-bold leading-snug text-cocoa sm:text-3xl">{current.q}</h3>
              <div className="grid gap-3">
                {current.options.map((opt, i) => {
                  const isPicked = picked === i;
                  const answered = picked !== null;
                  return (
                    <motion.button
                      key={opt.a}
                      type="button"
                      disabled={answered && !isPicked}
                      onClick={(e) => choose(opt, i, e)}
                      whileHover={!answered ? { scale: 1.03 } : undefined}
                      whileTap={!answered ? { scale: 0.97 } : undefined}
                      animate={isPicked ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                      className={`rounded-2xl border-2 px-5 py-3.5 text-left text-base font-bold transition-colors sm:text-lg ${
                        isPicked
                          ? 'border-blush-500 bg-gradient-to-r from-blush-200 to-lilac-200 text-blush-700'
                          : 'border-blush-200 bg-white/80 text-cocoa hover:border-blush-400'
                      } ${answered && !isPicked ? 'opacity-50' : ''}`}
                    >
                      {isPicked && <span aria-hidden="true">💗 </span>}
                      {opt.a}
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-5 min-h-[5.5rem]" aria-live="polite">
                <AnimatePresence>
                  {picked !== null && (
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                      <p className="font-hand text-2xl leading-snug text-blush-700 sm:text-3xl">{current.options[picked].f}</p>
                      <button type="button" onClick={next} className="btn-cute mt-4">
                        {index + 1 >= total ? 'See my result' : 'Next question'} <ArrowRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              className="text-center"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 150, damping: 14 }}
            >
              <Teddy pose="hug" className="bob mx-auto h-36 w-auto sm:h-44" label="A happy teddy bear" />
              <h3 className="mt-2 font-hand text-4xl font-bold text-blush-600 sm:text-5xl">Congratulations Pukuuuu! 🎉💕</h3>
              <p className="mt-2 font-display text-xl font-semibold text-cocoa sm:text-2xl">
                You have officially passed the Pookieee Love Examination!
              </p>
              <p className="mx-auto mt-4 max-w-md rounded-2xl bg-white/80 p-4 font-hand text-2xl leading-snug text-lilac-500 sm:text-3xl">
                Your reward: Unlimited virtual hugs, forehead kisses, and lifetime supplies of love! 🧸💗
              </p>
              <button type="button" onClick={restart} className="btn-soft mt-5">
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Play again, just for fun
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}
