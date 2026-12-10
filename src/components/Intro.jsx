import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import GaneshBlessing from './GaneshBlessing';
import { weddingConfig } from '../config';

/**
 * Royal Double-Gate Intro Screen with 3D perspective swing,
 * pulsing "M & H" gold wax seal that cracks on tap, and 3s confetti burst.
 */
export default function Intro({ onOpen, onStartMusic }) {
  const [opening, setOpening] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleTap = () => {
    if (opening) return;
    setOpening(true);

    // Must be called synchronously inside the tap gesture for mobile audio playback
    onStartMusic?.();

    // Trigger 3-second gold dust & rose petal burst
    window.dispatchEvent(
      new CustomEvent('royal-burst', { detail: { type: 'intro' } })
    );

    // Allow seal crack + 3D gate swing to play before unmounting
    const delay = prefersReduced ? 300 : 1050;
    setTimeout(() => {
      onOpen();
    }, delay);
  };

  return (
    <motion.div
      key="intro-gate"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden min-h-[100dvh]"
      style={{ perspective: '1200px' }}
    >
      {/* Left 3D Gate Door */}
      <motion.div
        initial={{ rotateY: 0 }}
        animate={
          opening
            ? prefersReduced
              ? { opacity: 0 }
              : { rotateY: -108, opacity: 0.25 }
            : { rotateY: 0 }
        }
        transition={{
          duration: 0.95,
          delay: opening && !prefersReduced ? 0.22 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
        className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-maroon via-maroon-dark to-maroon-deep border-r border-gold/45 shadow-2xl"
      >
        <div className="absolute inset-3 border border-gold/25 rounded-l-xl pointer-events-none" />
      </motion.div>

      {/* Right 3D Gate Door */}
      <motion.div
        initial={{ rotateY: 0 }}
        animate={
          opening
            ? prefersReduced
              ? { opacity: 0 }
              : { rotateY: 108, opacity: 0.25 }
            : { rotateY: 0 }
        }
        transition={{
          duration: 0.95,
          delay: opening && !prefersReduced ? 0.22 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
        className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-maroon via-maroon-dark to-maroon-deep border-l border-gold/45 shadow-2xl"
      >
        <div className="absolute inset-3 border border-gold/25 rounded-r-xl pointer-events-none" />
      </motion.div>

      {/* Center Content & Wax Seal */}
      <motion.div
        animate={opening ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, delay: opening ? 0.28 : 0 }}
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-[360px]"
      >
        <GaneshBlessing compact />

        <p className="text-[11px] uppercase tracking-[0.3em] text-gold/85 mb-2">
          Shubh Vivah Invitation
        </p>

        <h1 className="font-script text-4xl sm:text-5xl text-gold-gradient text-gold-shimmer leading-tight mb-5">
          {weddingConfig.brideName} &amp; {weddingConfig.groomName}
        </h1>

        {/* Gold Wax Seal with "M & H" Monogram */}
        <motion.button
          type="button"
          onClick={handleTap}
          aria-label="Tap to open wedding invitation"
          animate={
            opening
              ? { scale: 1.15, opacity: 0 }
              : prefersReduced
                ? undefined
                : { scale: [1, 1.06, 1] }
          }
          transition={
            opening
              ? { duration: 0.38, ease: 'easeOut' }
              : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
          }
          whileTap={{ scale: 0.94 }}
          className="relative w-28 h-28 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-pale cursor-pointer"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, #f3d98b 0%, #d4a84b 45%, #8b6216 100%)',
            boxShadow:
              '0 10px 30px rgba(0,0,0,0.6), 0 0 28px rgba(212,168,75,0.45), inset 0 2px 6px rgba(255,245,210,0.65)',
          }}
        >
          {/* Inner wax ring */}
          <span className="absolute inset-2 rounded-full border border-maroon-deep/35 pointer-events-none" />
          <span className="font-serif text-2xl font-bold text-maroon-deep tracking-wider select-none">
            {weddingConfig.brideName[0]} &amp; {weddingConfig.groomName[0]}
          </span>

          {/* Animated Crack SVG on Tap */}
          {opening && (
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full pointer-events-none"
              fill="none"
            >
              <motion.path
                d="M22 18 L46 44 L38 58 L64 78 M54 24 L46 44 L72 52"
                stroke="#2a0510"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.9 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              />
            </svg>
          )}
        </motion.button>

        {/* Breathing "Tap to Open" text */}
        <motion.p
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.65, 1, 0.65], scale: [0.98, 1.03, 0.98] }
          }
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-6 text-xs uppercase tracking-[0.28em] text-gold-light font-medium drop-shadow-[0_0_10px_rgba(243,217,139,0.5)]"
        >
          Tap to Open
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
