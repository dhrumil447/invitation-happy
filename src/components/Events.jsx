import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { weddingConfig } from '../config';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

export default function Events() {
  const timelineRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 75%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="py-8 px-5 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
        className="text-center mb-7"
      >
        <p className="text-[11px] uppercase tracking-[0.26em] text-gold/80 mb-1">
          Wedding Itinerary
        </p>
        <h3 className="font-serif text-3xl font-semibold text-gold-gradient">
          Celebration Events
        </h3>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE_CINEMATIC }}
          className="gold-divider w-24 mx-auto mt-3"
        />
      </motion.div>

      {/* Vertical Timeline with scroll-linked gold progress line */}
      <div ref={timelineRef} className="relative pl-6 space-y-5">
        {/* Background track */}
        <div
          aria-hidden="true"
          className="absolute left-[9px] top-2 bottom-2 w-px bg-gold/15"
        />
        {/* Scroll-drawn gold line */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleY: prefersReduced ? 1 : lineScaleY,
            transformOrigin: 'top',
          }}
          className="absolute left-[9px] top-2 bottom-2 w-[1.5px] bg-gradient-to-b from-gold-light via-gold to-gold/30"
        />

        {weddingConfig.events.map((event, idx) => {
          const fromLeft = idx % 2 === 0;

          return (
            <div
              key={`${event.name}-${idx}`}
              className="relative"
              style={{ perspective: '800px' }}
            >
              {/* Event Node + Ripple Ring */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.4, ease: EASE_CINEMATIC }}
                aria-hidden="true"
                className="absolute -left-[21px] top-5 w-3 h-3 rounded-full bg-gold border-2 border-maroon-deep shadow-[0_0_10px_rgba(212,168,75,0.75)]"
              >
                {!prefersReduced && (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0.85 }}
                    whileInView={{ scale: 2.4, opacity: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full border border-gold-light"
                  />
                )}
              </motion.div>

              {/* Alternating Side Slide + Tiny 3D Tilt */}
              <motion.article
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: fromLeft ? -26 : 26,
                        rotateY: fromLeft ? 7 : -7,
                        rotateX: 4,
                      }
                }
                whileInView={{ opacity: 1, x: 0, rotateY: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.72,
                  delay: 0.06,
                  ease: EASE_CINEMATIC,
                }}
                className="royal-card rounded-2xl p-4"
              >
                <h4 className="font-serif text-xl font-semibold text-gold-light mb-2">
                  {event.name}
                </h4>

                <div className="space-y-1.5 text-xs text-gold-pale/85">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                    <span>{event.venue}</span>
                  </div>
                </div>
              </motion.article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
