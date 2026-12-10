import { motion, useReducedMotion } from 'framer-motion';
import { CalendarHeart, MapPin } from 'lucide-react';
import GaneshBlessing from './GaneshBlessing';
import { HangingToran, KalashAccent } from './ToranDecor';
import { weddingConfig } from '../config';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

/**
 * Word-by-word staggered fade-up (0.08s stagger) using GPU transform + opacity.
 */
function StaggerWords({ text, baseDelay = 0, className = '' }) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: baseDelay + idx * 0.08,
            ease: EASE_CINEMATIC,
          }}
          className="inline-block mr-[0.28em]"
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const dateParts = ['09', '.', '02', '.', '2027'];

  return (
    <section className="relative pt-2 pb-8 px-5 text-center">
      {/* Hanging Marigold Toran Garland */}
      <HangingToran />

      {/* Auspicious Lord Ganesha Showcase */}
      <GaneshBlessing />

      {/* Sacred Kalash Divider */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE_CINEMATIC }}
        className="flex items-center justify-center gap-3 mb-4"
      >
        <span className="h-px w-8 bg-gold/40" />
        <KalashAccent />
        <span className="h-px w-8 bg-gold/40" />
      </motion.div>

      {/* Host Family (Bride's Side - Happy's Family) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.15, ease: EASE_CINEMATIC }}
        className="mb-3 px-2"
      >
        <p className="font-serif text-base sm:text-lg font-semibold text-gold-light tracking-wide">
          {weddingConfig.familyNamesBride}
        </p>
      </motion.div>

      <StaggerWords
        text="Cordially invite you to the wedding celebration of their beloved daughter"
        baseDelay={0.25}
        className="font-serif italic text-sm sm:text-base text-gold-pale/85 max-w-xs mx-auto mb-5"
      />

      {/* Couple Names: Handwriting mask reveal + 4s gold shimmer */}
      <div className="my-4">
        <motion.h1
          initial={
            prefersReduced
              ? { opacity: 0 }
              : { clipPath: 'inset(0 100% 0 0)', opacity: 0.3 }
          }
          animate={
            prefersReduced
              ? { opacity: 1 }
              : { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
          }
          transition={{ duration: 1.0, delay: 0.45, ease: EASE_CINEMATIC }}
          className="font-script text-[3.5rem] sm:text-6xl leading-none text-gold-gradient text-gold-shimmer py-2"
        >
          {weddingConfig.brideName}
        </motion.h1>

        {/* "weds" fades in with wide-to-normal scaleX */}
        <motion.p
          initial={
            prefersReduced ? { opacity: 0 } : { opacity: 0, scaleX: 1.35 }
          }
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.75, delay: 0.8, ease: EASE_CINEMATIC }}
          className="font-serif italic text-xl text-gold-light/90 tracking-[0.22em] my-1"
        >
          weds
        </motion.p>

        <motion.h2
          initial={
            prefersReduced
              ? { opacity: 0 }
              : { clipPath: 'inset(0 100% 0 0)', opacity: 0.3 }
          }
          animate={
            prefersReduced
              ? { opacity: 1 }
              : { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
          }
          transition={{ duration: 1.0, delay: 0.95, ease: EASE_CINEMATIC }}
          className="font-script text-[3.5rem] sm:text-6xl leading-none text-gold-gradient text-gold-shimmer py-2"
        >
          {weddingConfig.groomName}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.1, ease: EASE_CINEMATIC }}
          className="font-serif italic text-xs text-gold-pale/75 mt-1"
        >
          (S/o {weddingConfig.familyNamesGroom})
        </motion.p>
      </div>

      {/* Date numbers (09 . 02 . 2027) flip/pop with spring */}
      <div
        className="flex items-center justify-center gap-2.5 my-5"
        style={{ perspective: '600px' }}
      >
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 1.15, ease: EASE_CINEMATIC }}
          style={{ transformOrigin: 'right' }}
          className="h-px w-10 bg-gradient-to-r from-transparent to-gold/60"
        />
        <div className="flex items-center gap-1.5 font-serif text-lg tracking-[0.18em] text-gold-light font-semibold">
          {dateParts.map((part, i) => (
            <motion.span
              key={i}
              initial={
                prefersReduced ? { opacity: 0 } : { opacity: 0, rotateX: -90, y: 8 }
              }
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 18,
                delay: 1.15 + i * 0.08,
              }}
              className="inline-block"
            >
              {part}
            </motion.span>
          ))}
        </div>
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 1.15, ease: EASE_CINEMATIC }}
          style={{ transformOrigin: 'left' }}
          className="h-px w-10 bg-gradient-to-l from-transparent to-gold/60"
        />
      </div>

      {/* Blessings Request Text (staggered words) */}
      <StaggerWords
        text="We request the pleasure of your gracious presence and blessings on this auspicious occasion"
        baseDelay={1.2}
        className="font-serif text-[16px] leading-relaxed text-gold-pale/90 max-w-xs mx-auto mb-8"
      />

      {/* Save the Date Calendar Card: Flips open like a page being turned */}
      <div style={{ perspective: '900px' }}>
        <motion.div
          initial={
            prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, rotateX: -70, y: 18 }
          }
          whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: EASE_CINEMATIC }}
          style={{ transformOrigin: 'top center' }}
          className="royal-card rounded-2xl p-5 mx-auto max-w-[320px] relative overflow-hidden"
        >
          <div className="flex items-center justify-center gap-2 text-gold text-xs uppercase tracking-[0.25em] mb-3">
            <CalendarHeart className="w-4 h-4 text-gold-light" />
            <span>Save the Date</span>
          </div>

          <div className="border-y border-gold/25 py-3 my-1">
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold-pale/75 mb-1">
              February 2027
            </p>
            <p className="font-serif text-4xl font-bold text-gold-gradient leading-none my-1">
              09
            </p>
            <p className="font-serif text-lg text-gold-light tracking-wider mt-1">
              Tuesday
            </p>
          </div>

          <p className="text-xs text-gold-pale/80 mt-3 tracking-wide">
            {weddingConfig.eventTime} &bull; {weddingConfig.venueName}
          </p>
        </motion.div>
      </div>

      {/* Quick Location Jump Button */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
        className="mt-5 flex justify-center"
      >
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() =>
            document
              .getElementById('venue')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
          className="btn-shine inline-flex items-center justify-center gap-1.5 min-h-[48px] px-5 py-2.5 rounded-full royal-card border border-gold/45 text-gold-light text-xs font-medium uppercase tracking-wider hover:border-gold shadow-[0_0_16px_rgba(212,168,75,0.16)] transition"
        >
          <MapPin className="w-3.5 h-3.5 text-gold" />
          <span>Location</span>
        </motion.button>
      </motion.div>
    </section>
  );
}
