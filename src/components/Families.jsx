import { motion } from 'framer-motion';
import { weddingConfig } from '../config';

const EASE = [0.22, 1, 0.36, 1];

export default function Families() {
  return (
    <section className="ivory-paper py-20 px-5 border-b border-hairline">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: EASE }}
        className="max-w-3xl mx-auto text-center"
      >
        <p className="text-[11px] uppercase tracking-[0.28em] text-stone mb-3">
          Warmly Hosted By
        </p>
        <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-[0.06em] uppercase text-ink mb-12">
          The Bride&rsquo;s Family
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 items-center">
          <div className="py-6 border-y border-ink/30 bg-ivory">
            <p className="text-[10px] uppercase tracking-[0.26em] text-champagne mb-2">
              Hosts &bull; Bride&rsquo;s Family
            </p>
            <p className="font-serif text-2xl text-ink">
              {weddingConfig.familyNamesBride}
            </p>
          </div>

          <div className="py-6 border-y border-hairline">
            <p className="text-[10px] uppercase tracking-[0.26em] text-stone mb-2">
              Groom&rsquo;s Family
            </p>
            <p className="font-serif text-2xl text-ink">
              {weddingConfig.familyNamesGroom}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
