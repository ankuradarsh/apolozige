import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EffectsProvider } from './components/Effects.jsx';
import FloatingBackground from './components/FloatingBackground.jsx';
import Loader from './components/Loader.jsx';
import Opening from './components/Opening.jsx';
import Apology from './components/Apology.jsx';
import Gallery from './components/Gallery.jsx';
import LoveStory from './components/LoveStory.jsx';
import Quiz from './components/Quiz.jsx';
import Reasons from './components/Reasons.jsx';
import HugSection from './components/HugSection.jsx';
import Letter from './components/Letter.jsx';
import FloatingTools from './components/FloatingTools.jsx';
import { FlowerRow, CatIllustration, BearIllustration } from './components/illustrations.jsx';

function Divider({ children }) {
  return (
    <div className="relative z-10 mx-auto flex max-w-4xl items-end justify-center gap-4 px-4" aria-hidden="true">
      {children}
    </div>
  );
}

function Story() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
      <header className="relative z-10 px-4 pb-4 pt-20 text-center sm:pt-24">
        <h1 className="font-hand text-5xl font-bold leading-tight text-blush-600 sm:text-7xl">
          A Little World Made Just For Pukuuuu 💗
        </h1>
      </header>
      <Apology />
      <Divider>
        <BearIllustration className="h-20 w-auto" />
        <FlowerRow className="w-64" />
        <CatIllustration className="h-20 w-auto" />
      </Divider>
      <Gallery />
      <LoveStory />
      <Divider>
        <FlowerRow className="w-full max-w-md" />
      </Divider>
      <Quiz />
      <Reasons />
      <HugSection />
      <Letter />
      <footer className="relative z-10 px-4 pb-24 pt-10 text-center">
        <FlowerRow className="mx-auto mb-4 max-w-xl" />
        <p className="font-hand text-3xl text-blush-600 sm:text-4xl">Made with endless love by Ankurrrrr 🧸❤️</p>
      </footer>
    </motion.main>
  );
}

export default function App() {
  const [stage, setStage] = useState('loading'); // loading | opening | story

  useEffect(() => {
    const t = setTimeout(() => setStage('opening'), 2700);
    return () => clearTimeout(t);
  }, []);

  // The opening screen is a fixed full-screen gate, so lock page scrolling until she moves on.
  useEffect(() => {
    document.documentElement.style.overflow = stage === 'story' ? '' : 'hidden';
  }, [stage]);

  const enterStory = useCallback(() => {
    setStage('story');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <EffectsProvider>
      <FloatingBackground />
      <AnimatePresence>{stage === 'loading' && <Loader key="loader" />}</AnimatePresence>
      <AnimatePresence>{stage === 'opening' && <Opening key="opening" onDone={enterStory} />}</AnimatePresence>
      {stage === 'story' && <Story />}
      {stage !== 'loading' && <FloatingTools />}
    </EffectsProvider>
  );
}
