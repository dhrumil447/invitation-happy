import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '../config';

/**
 * Royal 3D Envelope Intro:
 * - Theme-aware envelope folds (uses Tailwind theme tokens, not hardcoded maroon)
 * - Properly centered gold wax seal (wrapper handles translate, motion.button handles scale)
 * - 3D flap open + sliding inner letter + 3s celebratory burst on tap
 */
export default function Intro({ onOpen, onStartMusic, brideFirst = false }) {
  const [opening, setOpening] = useState(false);
  const prefersReduced = useReducedMotion();

  const first = brideFirst ? weddingConfig.brideName : weddingConfig.groomName;
  const second = brideFirst ? weddingConfig.groomName : weddingConfig.brideName;
  const initials = `${first[0]}&${second[0]}`;

  const handleTap = () => {
    if (opening) return;
    setOpening(true);

    onStartMusic?.();

    window.dispatchEvent(
      new CustomEvent('royal-burst', { detail: { type: 'intro' } })
    );

    const delay = prefersReduced ? 350 : 1250;
    setTimeout(() => {
      onOpen();
    }, delay);
  };

  return (
    <motion.div
      key="intro-envelope"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-5 bg-gradient-to-b from-maroon via-maroon-dark to-maroon-deep min-h-[100dvh] overflow-hidden"
    >
      {/* Top Sacred Invocation */}
      <motion.div
        animate={opening ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="text-center mb-8"
      >
        <p className="text-sm text-gold-light/95 tracking-wide mb-1.5">
          ॥ श्री गणेशाय नमः ॥
        </p>
        <p className="font-gujarati text-xs text-gold/80 mb-2">
          શ્રી ગણેશાય નમઃ
        </p>
        <p className="text-[11px] uppercase tracking-[0.26em] text-gold-pale/80">
          A wedding invitation awaits you
        </p>
      </motion.div>

      {/* 3D Envelope Wrapper */}
      <div
        className="relative w-full max-w-[320px] h-[215px]"
        style={{ perspective: '1100px' }}
      >
        {/* Envelope Base Back */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-maroon-light to-maroon-dark border border-gold/45 shadow-[0_24px_55px_rgba(0,0,0,0.75)]" />

        {/* Inner Letter Card (slides up when flap opens) */}
        <motion.div
          initial={{ y: 0, opacity: 0 }}
          animate={
            opening
              ? prefersReduced
                ? { opacity: 1 }
                : { y: -88, opacity: 1 }
              : { y: 0, opacity: 0 }
          }
          transition={{
            duration: 0.75,
            delay: opening ? 0.22 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-x-3 top-3 bottom-3 rounded-lg bg-gradient-to-b from-maroon-deep via-maroon-dark to-maroon-deep border border-gold/55 flex flex-col items-center justify-center text-center px-4 shadow-xl z-10"
        >
          <p className="text-xs text-gold/85 mb-1">॥ शुभ विवाह ॥</p>
          <p className="font-script text-4xl text-gold-gradient text-gold-shimmer leading-tight py-1">
            {first} &amp; {second}
          </p>
          <p className="text-[11px] uppercase tracking-[0.25em] text-gold-light/85 mt-1">
            09 &middot; 02 &middot; 2027
          </p>
        </motion.div>

        {/* Envelope Front Pocket (theme-matched via currentColor) */}
        <svg
          viewBox="0 0 320 215"
          className="absolute inset-0 w-full h-full pointer-events-none z-20 rounded-xl overflow-hidden"
          preserveAspectRatio="none"
        >
          {/* Left fold */}
          <polygon
            points="0,0 160,115 0,215"
            className="text-maroon-dark"
            fill="currentColor"
            stroke="rgba(230,194,120,0.3)"
            strokeWidth="1"
          />
          {/* Right fold */}
          <polygon
            points="320,0 160,115 320,215"
            className="text-maroon-dark"
            fill="currentColor"
            stroke="rgba(230,194,120,0.3)"
            strokeWidth="1"
          />
          {/* Bottom fold */}
          <polygon
            points="0,215 160,102 320,215"
            className="text-maroon-deep"
            fill="currentColor"
            stroke="rgba(230,194,120,0.45)"
            strokeWidth="1.2"
          />
        </svg>

        {/* Top Triangular Flap (theme-matched via currentColor) */}
        <motion.div
          initial={{ rotateX: 0 }}
          animate={
            opening
              ? prefersReduced
                ? { opacity: 0 }
                : { rotateX: 180, zIndex: 5 }
              : { rotateX: 0, zIndex: 30 }
          }
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
          }}
          className="absolute inset-x-0 top-0 h-[126px] pointer-events-none z-30"
        >
          <svg
            viewBox="0 0 320 126"
            className="w-full h-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]"
            preserveAspectRatio="none"
          >
            <polygon
              points="0,0 320,0 160,122"
              className="text-maroon"
              fill="currentColor"
              stroke="rgba(230,194,120,0.55)"
              strokeWidth="1.4"
            />
          </svg>
        </motion.div>

        {/* Centered Wrapper for Gold Wax Seal (keeps centering separate from motion scale) */}
        <div className="absolute left-1/2 top-[116px] -translate-x-1/2 -translate-y-1/2 z-40">
          <motion.button
            type="button"
            onClick={handleTap}
            aria-label="Tap the seal to open invitation"
            animate={
              opening
                ? { scale: 1.25, opacity: 0 }
                : prefersReduced
                  ? undefined
                  : { scale: [1, 1.07, 1] }
            }
            transition={
              opening
                ? { duration: 0.35, ease: 'easeOut' }
                : { duration: 2.3, repeat: Infinity, ease: 'easeInOut' }
            }
            whileTap={{ scale: 0.92 }}
            className="relative w-[74px] h-[74px] rounded-full flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-pale"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, #f9e3b8 0%, #e2bd6b 48%, #9e7422 100%)',
              boxShadow:
                '0 8px 24px rgba(0,0,0,0.65), 0 0 26px rgba(226,189,107,0.5), inset 0 2px 5px rgba(255,248,220,0.7)',
            }}
          >
            <span className="absolute inset-1.5 rounded-full border border-maroon-deep/35 pointer-events-none" />
            <span className="font-serif text-lg font-bold text-maroon-deep tracking-wider select-none">
              {initials}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Bottom Tap Prompt */}
      <motion.p
        animate={
          opening
            ? { opacity: 0 }
            : prefersReduced
              ? undefined
              : { opacity: [0.65, 1, 0.65] }
        }
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-8 text-[11px] uppercase tracking-[0.28em] text-gold-light font-medium"
      >
        Tap the seal to open
      </motion.p>
    </motion.div>
  );
}
