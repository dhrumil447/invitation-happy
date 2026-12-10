import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '../config';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

/**
 * "The Couple" Royal Portrait Showcase Section:
 * - Displays the couple's portrait photo in an ornate gold-bordered frame
 * - Glowing floor ring pedestal + subtle golden halo
 * - Couple names and editable tagline from src/config.js
 */
export default function CoupleSection() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: EASE_CINEMATIC }}
      className="py-8 px-5 text-center"
    >
      <p className="text-[11px] uppercase tracking-[0.26em] text-gold/80 mb-1">
        The Royal Pair
      </p>
      <h3 className="font-serif text-3xl font-semibold text-gold-gradient">
        The Couple
      </h3>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.15, ease: EASE_CINEMATIC }}
        className="gold-divider w-24 mx-auto mt-3 mb-6"
      />

      {/* Royal Portrait Card & Pedestal */}
      <div className="relative royal-card rounded-3xl pt-7 pb-7 px-5 overflow-hidden">
        {/* Ambient Gold Stage Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-4 h-64 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(247,228,178,0.22) 0%, rgba(226,189,107,0.06) 45%, transparent 72%)',
          }}
        />

        {/* Ornate Gold Arch Portrait Frame */}
        <motion.div
          initial={
            prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 14 }
          }
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: EASE_CINEMATIC }}
          className="relative z-10 mx-auto w-60 sm:w-64 aspect-[3/4] rounded-t-full rounded-b-2xl p-[3px] bg-gradient-to-b from-gold-light via-gold to-gold-dark shadow-[0_14px_36px_rgba(0,0,0,0.65),0_0_24px_rgba(226,189,107,0.28)]"
        >
          <div className="w-full h-full rounded-t-full rounded-b-[13px] overflow-hidden bg-maroon-deep p-[2px]">
            <img
              src={weddingConfig.couplePhoto}
              alt={`${weddingConfig.groomName} and ${weddingConfig.brideName}`}
              loading="lazy"
              className="w-full h-full object-cover object-top rounded-t-full rounded-b-[11px]"
            />
          </div>
        </motion.div>

        {/* Circular Gold Pedestal with Glowing Floor Ring */}
        <div
          className="relative mx-auto -mt-2 w-56 h-8 flex items-center justify-center"
          aria-hidden="true"
        >
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : { opacity: [0.55, 0.95, 0.55], scale: [0.98, 1.03, 0.98] }
            }
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-6 rounded-full border border-gold/65 bg-gradient-to-r from-gold-dark/30 via-gold/40 to-gold-dark/30 shadow-[0_0_24px_rgba(226,189,107,0.45)]"
          />
          <div className="absolute w-36 h-3 rounded-full border border-gold-light/40" />
        </div>

        {/* Couple Names & Tagline */}
        <div className="mt-5 relative z-10">
          <p className="font-script text-4xl text-gold-gradient text-gold-shimmer py-1">
            {weddingConfig.brideName} &amp; {weddingConfig.groomName}
          </p>
          <p className="font-serif italic text-sm text-gold-pale/85 max-w-xs mx-auto mt-1 leading-relaxed">
            {weddingConfig.coupleTagline}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
