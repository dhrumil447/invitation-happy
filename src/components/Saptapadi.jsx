import { motion } from 'framer-motion';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

const SEVEN_VOWS = [
  {
    num: '01',
    title: 'Nourishment',
    desc: 'To walk together in harmony, providing strength, care, and nourishment for our home.',
  },
  {
    num: '02',
    title: 'Strength',
    desc: 'To stand beside one another in every season of life with courage and devotion.',
  },
  {
    num: '03',
    title: 'Prosperity',
    desc: 'To build a life of abundance, gratitude, and shared purpose together.',
  },
  {
    num: '04',
    title: 'Family & Joy',
    desc: 'To honor both families with warmth, respect, and enduring happiness.',
  },
  {
    num: '05',
    title: 'Blessings',
    desc: 'To nurture our future generations with wisdom, kindness, and grace.',
  },
  {
    num: '06',
    title: 'Health & Peace',
    desc: 'To safeguard each other’s well-being, serenity, and laughter through all years.',
  },
  {
    num: '07',
    title: 'Eternal Friendship',
    desc: 'To remain lifelong companions, united in heart, soul, and seven sacred vows.',
  },
];

export default function Saptapadi() {
  return (
    <section className="py-8 px-5">
      {/* The Sacred Knot Intro Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
        className="royal-card rounded-2xl p-5 text-center mb-8"
      >
        <p className="text-xs text-gold/85 mb-1">॥ गठबंधन ॥</p>
        <h3 className="font-serif text-2xl font-semibold text-gold-gradient mb-2">
          The Sacred Knot
        </h3>
        <p className="font-serif italic text-sm text-gold-pale/85 leading-relaxed max-w-xs mx-auto">
          Two souls, two families, one eternal bond — tied with love, blessed by
          sacred fire, and sealed with seven vows.
        </p>
      </motion.div>

      {/* Seven Sacred Vows Heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
        className="text-center mb-5"
      >
        <p className="text-[11px] uppercase tracking-[0.26em] text-gold/80 mb-1">
          Saptapadi
        </p>
        <h3 className="font-serif text-3xl font-semibold text-gold-gradient">
          Seven Sacred Vows
        </h3>
        <p className="text-gold/75 text-xs mt-1">❖</p>
      </motion.div>

      {/* Horizontal Swipeable Cards */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 px-1">
        {SEVEN_VOWS.map((vow) => (
          <div
            key={vow.num}
            className="snap-center shrink-0 w-[235px] royal-card rounded-2xl p-4 text-left flex flex-col justify-between"
          >
            <div>
              <span className="font-serif text-2xl font-bold text-gold-gradient block mb-1">
                {vow.num}
              </span>
              <h4 className="font-serif text-lg font-semibold text-gold-light mb-1.5">
                {vow.title}
              </h4>
              <p className="text-xs text-gold-pale/80 leading-relaxed">
                {vow.desc}
              </p>
            </div>
            <div className="gold-divider mt-4 opacity-50" />
          </div>
        ))}
      </div>

      <p className="text-center text-[10px] uppercase tracking-[0.26em] text-gold/65 mt-2">
        Swipe &rarr;
      </p>
    </section>
  );
}
