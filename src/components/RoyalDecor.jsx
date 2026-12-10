import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Subtle rotating SVG mandala (60s rotation + breathing 1.0 -> 1.04 scale),
 * drifting radial light glow, and gold double-line border frame with corner ornaments.
 */

function CornerOrnament({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`w-10 h-10 text-gold/80 pointer-events-none ${className}`}
    >
      <path
        d="M4 4 H28 C18 4 12 10 12 20 V28 C12 16 16 12 28 12 H4 V4 Z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <path
        d="M4 4 H36 M4 4 V36 M10 10 H26 M10 10 V26"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="10" cy="10" r="2.2" fill="currentColor" />
      <path
        d="M16 16 C20 12 24 12 28 16 C24 20 20 20 16 16 Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.25"
      />
    </svg>
  );
}

export function MandalaBackground() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 1800], [0, -60]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden flex items-center justify-center z-0"
    >
      {/* Soft moving radial light glow */}
      <div
        className={`absolute w-[420px] h-[420px] rounded-full opacity-35 blur-3xl ${
          prefersReduced ? '' : 'animate-glow-drift'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(212,168,75,0.22) 0%, rgba(90,15,36,0.08) 55%, transparent 75%)',
        }}
      />

      {/* Slowly rotating + breathing mandala with subtle scroll parallax */}
      <motion.div
        style={prefersReduced ? undefined : { y: parallaxY }}
        className="flex items-center justify-center"
      >
        <svg
          viewBox="0 0 400 400"
          className={`w-[460px] h-[460px] sm:w-[560px] sm:h-[560px] text-gold/[0.07] ${
            prefersReduced ? '' : 'animate-mandala-breathe'
          }`}
          fill="none"
        >
          <circle
            cx="200"
            cy="200"
            r="185"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="200" cy="200" r="155" stroke="currentColor" strokeWidth="1.2" />
          <circle
            cx="200"
            cy="200"
            r="120"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="2 4"
          />
          <circle cx="200" cy="200" r="80" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="40" stroke="currentColor" strokeWidth="1.2" />
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 360) / 16;
            return (
              <g key={i} transform={`rotate(${angle} 200 200)`}>
                <path
                  d="M200 20 C212 55 212 85 200 120 C188 85 188 55 200 20 Z"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
                <path
                  d="M200 120 C208 145 208 165 200 185 C192 165 192 145 200 120 Z"
                  stroke="currentColor"
                  strokeWidth="0.8"
                />
                <circle cx="200" cy="14" r="2.5" fill="currentColor" />
              </g>
            );
          })}
        </svg>
      </motion.div>
    </div>
  );
}

export function OrnamentalFrame() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-2 sm:inset-3 pointer-events-none z-20 max-w-[430px] mx-auto"
    >
      {/* Outer gold border */}
      <div className="absolute inset-0 border border-gold/30 rounded-2xl" />
      {/* Inner gold border */}
      <div className="absolute inset-[5px] border border-gold/20 rounded-xl" />

      {/* Four corner ornaments */}
      <CornerOrnament className="absolute top-0 left-0" />
      <CornerOrnament className="absolute top-0 right-0 rotate-90" />
      <CornerOrnament className="absolute bottom-0 right-0 rotate-180" />
      <CornerOrnament className="absolute bottom-0 left-0 -rotate-90" />
    </div>
  );
}
