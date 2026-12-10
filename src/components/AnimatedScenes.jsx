import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '../config';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Shared animated editorial image frame (smooth Ken Burns slow zoom + reveal)
 */
function AnimatedEventImage({ src, alt, dark = false }) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`relative w-full h-[240px] sm:h-[290px] overflow-hidden ${
        dark ? 'bg-ink' : 'bg-[#F2EFE9]'
      }`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={prefersReduced ? false : { scale: 1.06 }}
        whileInView={prefersReduced ? undefined : { scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.2, ease: EASE }}
        className="w-full h-full object-cover"
      />
      {/* Subtle animated champagne shimmer sweep on hover */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.05, 0.14, 0.05] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-champagne/15 to-transparent"
        />
      )}
    </div>
  );
}

/**
 * 1. Minimal Monochrome Ganesha Artwork (Hero)
 */
export function GaneshaArt() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative w-36 h-36 sm:w-44 sm:h-44 mx-auto flex items-center justify-center">
      <motion.img
        src={weddingConfig.eventImages?.ganesha || '/images/ganesha-art.jpg'}
        alt="Shree Ganeshay Namah"
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
        animate={
          prefersReduced
            ? { opacity: 1 }
            : { opacity: 1, scale: [1, 1.02, 1] }
        }
        transition={{
          opacity: { duration: 1.0, ease: EASE },
          scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="w-full h-full object-contain mix-blend-multiply select-none"
      />
    </div>
  );
}

/**
 * 2. Editorial Couple Interlocking Rings
 */
export function CoupleArt({ groomName = 'Meet', brideName = 'Happy' }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="w-full h-[260px] sm:h-[320px] flex flex-col items-center justify-center bg-[#1C1C1C] px-6 relative overflow-hidden">
      <svg viewBox="0 0 240 130" fill="none" className="w-56 h-32">
        <motion.circle
          cx="92"
          cy="65"
          r="42"
          stroke="#B69A68"
          strokeWidth="1.4"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: EASE }}
        />
        <motion.circle
          cx="148"
          cy="65"
          r="42"
          stroke="#FAF9F6"
          strokeWidth="1.2"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, delay: 0.2, ease: EASE }}
        />
      </svg>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="font-serif italic text-xl text-ivory/85 tracking-wider mt-2"
      >
        {groomName} &amp; {brideName}
      </motion.p>
      <p className="text-[10px] uppercase tracking-[0.28em] text-champagne mt-2">
        09 . 02 . 2027
      </p>
    </div>
  );
}

export function MehendiArt() {
  return (
    <AnimatedEventImage
      src={weddingConfig.eventImages?.mehendi || '/images/mehendi.svg'}
      alt="Mehendi Ceremony Celebration"
    />
  );
}

export function HaldiArt() {
  return (
    <AnimatedEventImage
      src={weddingConfig.eventImages?.haldi || '/images/haldi.svg'}
      alt="Haldi Ceremony Celebration"
    />
  );
}

export function SangeetArt() {
  return (
    <AnimatedEventImage
      src={weddingConfig.eventImages?.sangeet || '/images/sangeet.svg'}
      alt="Sangeet Musical Night"
      dark
    />
  );
}

export function BaraatArt() {
  return (
    <AnimatedEventImage
      src={weddingConfig.eventImages?.baraat || '/images/baraat.svg'}
      alt="The Grand Baraat Procession"
    />
  );
}

export function ShubhVivahArt() {
  return (
    <AnimatedEventImage
      src={weddingConfig.eventImages?.vivah || '/images/vivah.svg'}
      alt="Shubh Vivah Sacred Mandap"
      dark
    />
  );
}
