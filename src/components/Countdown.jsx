import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../config';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

function getTimeRemaining(targetIso) {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: diff === 0,
  };
}

function DigitBox({ value, label }) {
  const formatted = String(value).padStart(2, '0');
  const prefersReduced = useReducedMotion();

  return (
    <div
      className="royal-card rounded-xl py-3 px-2 flex flex-col items-center justify-center min-w-[68px]"
      style={{ perspective: '400px' }}
    >
      <div className="relative h-9 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { rotateX: -75, y: 10, opacity: 0 }
            }
            animate={{ rotateX: 0, y: 0, opacity: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { rotateX: 75, y: -10, opacity: 0 }
            }
            transition={{ duration: 0.34, ease: EASE_CINEMATIC }}
            className="font-serif text-2xl sm:text-3xl font-bold text-gold-gradient tabular-nums inline-block"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-[10px] uppercase tracking-[0.18em] text-gold-pale/70 mt-1">
        {label}
      </span>
    </div>
  );
}

export default function Countdown() {
  const prefersReduced = useReducedMotion();
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeRemaining(weddingConfig.weddingDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(weddingConfig.weddingDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: EASE_CINEMATIC }}
      className="py-6 px-5 text-center"
    >
      <p className="text-[11px] uppercase tracking-[0.26em] text-gold/80 mb-1">
        Counting Down To Forever
      </p>

      <div className="inline-flex items-center justify-center gap-2 mb-1">
        <motion.span
          animate={
            prefersReduced ? undefined : { scale: [1, 1.22, 1] }
          }
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <Heart className="w-4 h-4 text-gold fill-gold/40" />
        </motion.span>
        <h3 className="font-serif text-2xl font-semibold text-gold-light">
          {timeLeft.isPast ? 'The Celebration Has Begun' : 'Until We Say I Do'}
        </h3>
        <motion.span
          animate={
            prefersReduced ? undefined : { scale: [1, 1.22, 1] }
          }
          transition={{
            duration: 1.6,
            delay: 0.3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          aria-hidden="true"
        >
          <Heart className="w-4 h-4 text-gold fill-gold/40" />
        </motion.span>
      </div>

      {/* Gold underline growing from center */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, delay: 0.15, ease: EASE_CINEMATIC }}
        className="gold-divider w-28 mx-auto mb-5"
      />

      <div className="grid grid-cols-4 gap-2.5 max-w-[340px] mx-auto">
        <DigitBox value={timeLeft.days} label="Days" />
        <DigitBox value={timeLeft.hours} label="Hours" />
        <DigitBox value={timeLeft.minutes} label="Mins" />
        <DigitBox value={timeLeft.seconds} label="Secs" />
      </div>
    </motion.section>
  );
}
