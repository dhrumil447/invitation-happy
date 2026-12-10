import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, MapPin, Navigation, Route } from 'lucide-react';
import { weddingConfig } from '../config';

const EASE = [0.22, 1, 0.36, 1];

export default function Venue() {
  const [copied, setCopied] = useState(false);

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
    <section id="venue" className="bg-ink text-ivory py-20 px-5 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: EASE }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-champagne mb-3">
            Location
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-[0.06em] uppercase text-ivory">
            Venue &amp; Directions
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 space-y-5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-champagne">
              <MapPin className="w-4 h-4" />
              <span className="text-[11px] uppercase tracking-[0.22em]">
                Celebration Venue
              </span>
            </div>

            <h4 className="font-serif text-3xl text-ivory">
              {weddingConfig.venueName}
            </h4>
            <p className="text-sm text-ivory/70 leading-relaxed">
              {weddingConfig.venueAddress}
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={weddingConfig.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-5 py-3 bg-ivory text-ink text-[11px] uppercase tracking-[0.22em] font-medium flex items-center justify-center gap-2 hover:bg-champagne hover:text-ink transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-3 py-2.5 border border-ivory/25 text-ivory text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-1.5 hover:border-ivory transition-colors"
                >
                  <Route className="w-3.5 h-3.5" />
                  <span>Directions</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="min-h-[48px] px-3 py-2.5 border border-ivory/25 text-ivory text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-1.5 hover:border-ivory transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-champagne" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Monochrome-styled Google Map */}
          <div className="md:col-span-7 border border-ivory/20 overflow-hidden bg-[#121212]">
            <iframe
              title={`Map of ${weddingConfig.venueName}`}
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[260px] sm:h-[320px] border-0 block grayscale contrast-105"
              allowFullScreen
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
