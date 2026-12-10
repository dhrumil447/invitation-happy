import { motion } from 'framer-motion';
import { CoupleArt } from './AnimatedScenes';
import { weddingConfig } from '../config';

const EASE = [0.22, 1, 0.36, 1];

export default function CoupleSection() {
  return (
    <section id="couple" className="bg-ink text-ivory py-20 px-5">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="text-center mb-12"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-champagne mb-3">
            The Couple
          </p>
          <h3 className="font-serif text-4xl sm:text-5xl font-normal tracking-[0.08em] uppercase text-ivory">
            {weddingConfig.brideName} &amp; {weddingConfig.groomName}
          </h3>
          <p className="font-serif italic text-lg text-ivory/75 mt-3">
            &ldquo;{weddingConfig.coupleTagline}&rdquo;
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Animated Editorial Composition */}
          <div className="md:col-span-8 border border-ivory/15 bg-[#361622]">
            <CoupleArt
              groomName={weddingConfig.groomName}
              brideName={weddingConfig.brideName}
            />
          </div>

          {/* Editorial Portrait */}
          {weddingConfig.couplePhoto && (
            <div className="md:col-span-4 flex flex-col items-center">
              <div className="w-full max-w-[260px] aspect-[3/4] border border-ivory/20 p-2">
                <img
                  src={weddingConfig.couplePhoto}
                  alt={`${weddingConfig.groomName} and ${weddingConfig.brideName}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-ivory/50 mt-3">
                {weddingConfig.groomName} &amp; {weddingConfig.brideName}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
