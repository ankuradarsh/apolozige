import { motion } from 'framer-motion';

export function SectionTitle({ eyebrow, children, sub }) {
  return (
    <motion.div
      className="mx-auto mb-10 max-w-3xl text-center sm:mb-14"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7 }}
    >
      {eyebrow && <p className="mb-1 font-hand text-2xl text-lilac-500">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-bold leading-tight text-cocoa sm:text-5xl">{children}</h2>
      {sub && <p className="mx-auto mt-3 max-w-xl text-base text-cocoa/70 sm:text-lg">{sub}</p>}
      <div className="mt-4 flex items-center justify-center gap-2 text-blush-400" aria-hidden="true">
        <span className="h-px w-12 bg-blush-300" />
        <span className="twinkle">💗</span>
        <span className="h-px w-12 bg-blush-300" />
      </div>
    </motion.div>
  );
}

export default function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`relative z-10 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 ${className}`}>
      {children}
    </section>
  );
}
