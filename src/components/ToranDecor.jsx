import { useReducedMotion } from 'framer-motion';

/**
 * Hanging Marigold Toran Garland across the top of the Hero section
 * + lightweight Kalash & Shehnai/Dhol accents.
 */
export function HangingToran() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden pointer-events-none select-none -mt-2 mb-2"
    >
      <svg
        viewBox="0 0 400 56"
        className={`w-full max-w-[400px] mx-auto h-12 ${
          prefersReduced ? '' : 'animate-toran-swing'
        }`}
        fill="none"
      >
        {/* Main garland swag curves */}
        <path
          d="M10 4 Q100 34 200 10 Q300 34 390 4"
          stroke="#d4a84b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M10 4 Q100 42 200 14 Q300 42 390 4"
          stroke="#f59e0b"
          strokeWidth="3"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />

        {/* Marigold flower clusters & mango-leaf drops */}
        {[45, 95, 145, 200, 255, 305, 355].map((cx, i) => {
          const cy = i === 3 ? 13 : i === 1 || i === 5 ? 25 : 18;
          return (
            <g key={cx}>
              {/* Hanging thread */}
              <line
                x1={cx}
                y1={cy}
                x2={cx}
                y2={cy + 15}
                stroke="#d4a84b"
                strokeWidth="1"
              />
              {/* Marigold blossom */}
              <circle cx={cx} cy={cy + 16} r="5.5" fill="#f59e0b" />
              <circle cx={cx} cy={cy + 16} r="2.5" fill="#fde68a" />
              {/* Small gold bell tip */}
              <circle cx={cx} cy={cy + 24} r="1.8" fill="#f3d98b" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function KalashAccent({ className = '' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`w-8 h-8 text-gold/80 ${className}`}
    >
      {/* Mango leaves */}
      <path
        d="M24 14 C18 8 12 10 14 16 M24 14 C30 8 36 10 34 16 M24 14 V6"
        stroke="#f3d98b"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Coconut */}
      <circle cx="24" cy="17" r="5" fill="#9e7422" stroke="#f3d98b" strokeWidth="1" />
      {/* Kalash pot */}
      <path
        d="M16 22 H32 C35 28 34 38 24 41 C14 38 13 28 16 22 Z"
        fill="rgba(212,168,75,0.28)"
        stroke="#d4a84b"
        strokeWidth="1.5"
      />
      <rect x="17" y="41" width="14" height="3" rx="1.5" fill="#d4a84b" />
    </svg>
  );
}
