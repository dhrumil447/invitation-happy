import { motion } from 'framer-motion';
import { GaneshaArt } from './AnimatedScenes';
import { weddingConfig } from '../config';

const EASE = [0.22, 1, 0.36, 1];

export default function Hero({ onExplore }) {
  const handleExplore = () => {
    onExplore?.();
    document.getElementById('couple')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="ivory-paper min-h-[100dvh] pt-28 pb-14 px-5 flex items-center justify-center"
    >
      <div className="w-full max-w-2xl border border-ink/15 p-6 sm:p-12 text-center bg-ivory/70">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, ease: EASE }}
          className="max-w-[260px] mx-auto mb-6"
        >
          <GaneshaArt />
          <p className="text-[10px] uppercase tracking-[0.28em] text-stone mt-2">
            Shree Ganeshay Namah
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="space-y-6"
        >
          <div className="space-y-1.5">
            <p className="text-[10px] uppercase tracking-[0.28em] text-champagne">
              From The Bride&rsquo;s Family
            </p>
            <p className="font-serif text-lg sm:text-xl text-ink tracking-wide">
              {weddingConfig.familyNamesBride}
            </p>
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone pt-1">
              Cordially Invite You To The Wedding Of Their Beloved Daughter
            </p>
          </div>

          <div className="py-2">
            <h1 className="font-serif text-5xl sm:text-7xl font-normal tracking-[0.06em] text-ink uppercase leading-none">
              {weddingConfig.brideName}
            </h1>
            <p className="font-serif italic text-2xl sm:text-3xl text-champagne my-2">
              weds
            </p>
            <h2 className="font-serif text-5xl sm:text-7xl font-normal tracking-[0.06em] text-ink uppercase leading-none">
              {weddingConfig.groomName}
            </h2>
            <p className="font-serif italic text-sm text-stone mt-2">
              (Son of {weddingConfig.familyNamesGroom})
            </p>
          </div>

          <p className="text-[11px] uppercase tracking-[0.26em] text-stone">
            Request The Honour Of Your Gracious Presence
          </p>

          <div className="editorial-rule w-16 mx-auto" />

          <p className="font-serif text-xl sm:text-2xl tracking-[0.18em] uppercase text-ink">
            09 February 2027
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleExplore}
              className="min-h-[48px] px-8 py-3 border border-ink text-ink text-[11px] uppercase tracking-[0.25em] hover:bg-ink hover:text-ivory transition-colors duration-300"
            >
              Explore The Invitation
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
