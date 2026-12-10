import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '../config';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

export default function Footer() {
  const burstFired = useRef(false);
  const prefersReduced = useReducedMotion();

  const handleFinaleEnter = () => {
    if (burstFired.current || prefersReduced) return;
    burstFired.current = true;
    window.dispatchEvent(
      new CustomEvent('royal-burst', { detail: { type: 'finale' } })
    );
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE_CINEMATIC }}
      onViewportEnter={handleFinaleEnter}
      className="pt-6 pb-16 px-5 text-center"
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
        className="gold-divider w-32 mx-auto mb-6"
      />

      {/* Two Interlocking Gold Rings */}
      <svg
        viewBox="0 0 84 44"
        fill="none"
        aria-hidden="true"
        className="w-16 h-9 mx-auto mb-4 text-gold-light"
      >
        <motion.circle
          cx="30"
          cy="22"
          r="14"
          stroke="currentColor"
          strokeWidth="1.8"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
        />
        <motion.circle
          cx="54"
          cy="22"
          r="14"
          stroke="currentColor"
          strokeWidth="1.8"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE_CINEMATIC }}
        />
      </svg>

      <p className="font-serif italic text-base text-gold-pale/85 max-w-xs mx-auto mb-4">
        We look forward to celebrating this day with you
      </p>

      <motion.p
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, delay: 0.15, ease: EASE_CINEMATIC }}
        className="font-script text-4xl text-gold-gradient text-gold-shimmer py-1 drop-shadow-[0_0_16px_rgba(243,217,139,0.35)]"
      >
        {weddingConfig.brideName} &amp; {weddingConfig.groomName}
      </motion.p>

      <p className="mt-3 text-xs tracking-[0.22em] uppercase text-gold/80 font-medium">
        #{weddingConfig.brideName}Weds{weddingConfig.groomName}
      </p>
    </motion.footer>
  );
}
