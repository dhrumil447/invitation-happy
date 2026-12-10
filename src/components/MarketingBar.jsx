import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { weddingConfig } from '../config';

/**
 * Top 2px gold scroll progress bar + continuous scrolling marquee marketing ribbon
 * linking directly to Cobrother Tech's WhatsApp.
 */
export default function MarketingBar() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();
  const { marketing } = weddingConfig;

  const waUrl = marketing?.enabled
    ? `https://wa.me/${marketing.whatsappNumber}?text=${encodeURIComponent(
        marketing.prefillMessage
      )}`
    : null;

  const ribbonText = `✦ Crafted by ${marketing?.brandName || 'Cobrother Tech'} • Want a royal digital wedding invitation like this? Chat on WhatsApp +91 ${
    marketing?.whatsappNumber?.slice(-10) || '9512721508'
  } ✦`;

  return (
    <>
      {/* 2px Gold Scroll Progress Indicator */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
          className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-gold-dark via-gold-light to-gold z-50 pointer-events-none"
        />
      )}

      {/* Continuous Marquee Marketing Ribbon */}
      {marketing?.enabled && (
        <div className="w-full mb-2 relative z-30 overflow-hidden rounded-full royal-card border border-gold/35">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat with ${marketing.brandName} on WhatsApp`}
            className="block py-2 text-[11px] tracking-wider uppercase text-gold-light/95 hover:text-gold-pale transition"
          >
            {prefersReduced ? (
              <span className="block text-center px-3 truncate">
                {ribbonText}
              </span>
            ) : (
              <div className="animate-marquee whitespace-nowrap">
                <span className="px-4">{ribbonText}</span>
                <span className="px-4">{ribbonText}</span>
              </div>
            )}
          </a>
        </div>
      )}
    </>
  );
}
