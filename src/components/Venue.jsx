import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, MapPin, Navigation, Route } from 'lucide-react';
import { weddingConfig } from '../config';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

export default function Venue() {
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();

  const embedUrl = `https://maps.google.com/maps?q=${weddingConfig.latitude},${weddingConfig.longitude}&z=15&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${weddingConfig.latitude},${weddingConfig.longitude}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(weddingConfig.venueAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = weddingConfig.venueAddress;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <section id="venue" className="py-8 px-5 scroll-mt-4">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
        className="text-center mb-6"
      >
        <p className="text-[11px] uppercase tracking-[0.26em] text-gold/80 mb-1">
          The Royal Destination
        </p>
        <h3 className="font-serif text-3xl font-semibold text-gold-gradient">
          Wedding Venue
        </h3>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE_CINEMATIC }}
          className="gold-divider w-24 mx-auto mt-3"
        />
      </motion.div>

      <motion.div
        initial={
          prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 24 }
        }
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: EASE_CINEMATIC }}
        className="royal-card rounded-2xl p-5 text-center space-y-4 relative"
      >
        {/* Gold Pin Drop with Bounce + Ripple Ring */}
        <div className="relative w-12 h-12 mx-auto flex items-center justify-center">
          {!prefersReduced && (
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: [0.7, 1.55], opacity: [0.75, 0] }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, delay: 0.35, ease: 'easeOut' }}
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-gold/70"
            />
          )}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { y: -26, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 14,
              delay: 0.15,
            }}
            className="w-11 h-11 rounded-full border border-gold/50 bg-maroon-deep/70 flex items-center justify-center shadow-[0_0_16px_rgba(212,168,75,0.25)] relative z-10"
          >
            <MapPin className="w-5 h-5 text-gold-light" />
          </motion.div>
        </div>

        {/* Venue Name & Address */}
        <div>
          <h4 className="font-serif text-2xl font-semibold text-gold-light mb-1.5">
            {weddingConfig.venueName}
          </h4>
          <p className="text-xs leading-relaxed text-gold-pale/85 max-w-xs mx-auto">
            {weddingConfig.venueAddress}
          </p>
        </div>

        {/* Embedded Live Google Map with Animated Gold Border Draw */}
        <div className="relative rounded-xl overflow-hidden bg-maroon-deep/90 p-[1px]">
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            preserveAspectRatio="none"
          >
            <motion.rect
              x="1"
              y="1"
              width="calc(100% - 2px)"
              height="calc(100% - 2px)"
              rx="11"
              fill="none"
              stroke="rgba(212, 168, 75, 0.65)"
              strokeWidth="1.5"
              initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, delay: 0.2, ease: EASE_CINEMATIC }}
            />
          </svg>
          <iframe
            title={`Map of ${weddingConfig.venueName}`}
            src={embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-[260px] border-0 block rounded-[11px]"
            allowFullScreen
          />
        </div>

        {/* Three Venue Action Buttons */}
        <div className="space-y-2.5 pt-1">
          <motion.a
            whileTap={{ scale: 0.96 }}
            href={weddingConfig.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light text-maroon-deep font-semibold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(212,168,75,0.3)] hover:brightness-105 transition"
          >
            <Navigation className="w-4 h-4" />
            <span>Open in Google Maps</span>
          </motion.a>

          <div className="grid grid-cols-2 gap-2.5">
            <motion.a
              whileTap={{ scale: 0.96 }}
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center justify-center gap-1.5 min-h-[48px] px-3 py-2.5 rounded-full royal-card border border-gold/45 text-gold-light font-medium text-xs uppercase tracking-wider hover:border-gold transition"
            >
              <Route className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>Get Directions</span>
            </motion.a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleCopyAddress}
              className="btn-shine inline-flex items-center justify-center gap-1.5 min-h-[48px] px-3 py-2.5 rounded-full royal-card border border-gold/35 text-gold-pale font-medium text-xs uppercase tracking-wider hover:border-gold/70 transition"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-gold-light shrink-0" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-gold shrink-0" />
                  <span>Copy Address</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Animated "Copied" Toast */}
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gold text-maroon-deep text-xs font-semibold shadow-lg"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Address copied to clipboard</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
