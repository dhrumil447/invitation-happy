import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config';

const EASE = [0.22, 1, 0.36, 1];

function getTimeRemaining(targetIso) {
  const target = new Date(targetIso).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: diff === 0,
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeRemaining(weddingConfig.weddingDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(weddingConfig.weddingDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Seconds' },
  ];

  return (
    <section className="bg-ink text-ivory py-20 px-5">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: EASE }}
        className="max-w-3xl mx-auto text-center"
      >
        <p className="text-[11px] uppercase tracking-[0.28em] text-champagne mb-3">
          {timeLeft.isPast ? 'The Celebration Has Begun' : 'Counting The Days'}
        </p>
        <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-[0.06em] uppercase text-ivory mb-12">
          Wedding Countdown
        </h3>

        <div className="grid grid-cols-4 gap-4 sm:gap-8 border-y border-ivory/15 py-8">
          {units.map((u) => (
            <div key={u.label} className="flex flex-col items-center">
              <span className="font-serif text-4xl sm:text-6xl font-normal text-ivory tabular-nums">
                {String(u.value).padStart(2, '0')}
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-ivory/55 mt-2">
                {u.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
