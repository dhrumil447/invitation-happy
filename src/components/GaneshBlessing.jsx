import { motion, useReducedMotion } from 'framer-motion';
import Model3D from './Model3D';
import { weddingConfig } from '../config';

function DiyaLamp({ className = '' }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`flex flex-col items-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 36 44" className="w-7 h-9" fill="none">
        {/* Flame */}
        <path
          d="M18 4 C22 12 24 18 18 24 C12 18 14 12 18 4 Z"
          fill="url(#flameGrad)"
          className={prefersReduced ? '' : 'animate-diya-flame'}
        />
        {/* Inner flame */}
        <path
          d="M18 11 C20 15 20.5 19 18 22 C15.5 19 16 15 18 11 Z"
          fill="#fff7d6"
          className={prefersReduced ? '' : 'animate-diya-flame'}
        />
        {/* Diya bowl */}
        <path
          d="M6 26 H30 C29 34 24 38 18 38 C12 38 7 34 6 26 Z"
          fill="url(#brassGrad)"
          stroke="#f3d98b"
          strokeWidth="1"
        />
        <ellipse cx="18" cy="26" rx="12" ry="2.2" fill="#9e7422" />
        <defs>
          <linearGradient id="flameGrad" x1="18" y1="4" x2="18" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff3b0" />
            <stop offset="55%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
          <linearGradient id="brassGrad" x1="6" y1="26" x2="30" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f3d98b" />
            <stop offset="50%" stopColor="#d4a84b" />
            <stop offset="100%" stopColor="#8b6216" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/**
 * Auspicious Lord Ganesha opening showcase:
 * - "Shree Ganeshay Namah" + Gujarati "શ્રી ગણેશાય નમઃ"
 * - Temple/Mandap golden arch SVG frame
 * - Glowing pulsing radial halo + flanking animated diya flames
 * - Lazy-loaded 3D ganesha.glb with transparent PNG fallback
 */
export default function GaneshBlessing({ compact = false }) {
  const prefersReduced = useReducedMotion();
  const { ganesha } = weddingConfig.models;

  return (
    <div className={`relative flex flex-col items-center text-center ${compact ? 'mb-3' : 'mb-5'}`}>
      {/* Temple / Mandap Arch + 3D Model */}
      <div
        className={`relative flex items-center justify-center ${
          compact ? 'w-40 h-40' : 'w-56 h-56'
        }`}
      >
        {/* Pulsing Golden Halo */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { scale: [0.95, 1.07, 0.95], opacity: [0.45, 0.75, 0.45] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-4 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(243,217,139,0.34) 0%, rgba(212,168,75,0.14) 50%, transparent 72%)',
          }}
        />

        {/* Golden Temple / Mandap Arch SVG Frame */}
        <svg
          viewBox="0 0 220 220"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        >
          {/* Outer cusped mandap arch */}
          <path
            d="M24 206 V104 C24 62 56 34 110 16 C164 34 196 62 196 104 V206"
            stroke="url(#archGold)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M32 206 V106 C32 70 60 44 110 26 C160 44 188 70 188 106 V206"
            stroke="rgba(243,217,139,0.45)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          {/* Kalash / Spire dot at top */}
          <circle cx="110" cy="12" r="3.5" fill="#f3d98b" />
          <defs>
            <linearGradient id="archGold" x1="24" y1="16" x2="196" y2="206" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f3d98b" />
              <stop offset="50%" stopColor="#d4a84b" />
              <stop offset="100%" stopColor="#9e7422" />
            </linearGradient>
          </defs>
        </svg>

        {/* Left & Right Diya Lamps */}
        <DiyaLamp
          className={`absolute bottom-3 z-20 ${compact ? 'left-1 scale-75' : 'left-2'}`}
        />
        <DiyaLamp
          className={`absolute bottom-3 z-20 ${compact ? 'right-1 scale-75' : 'right-2'}`}
        />

        {/* 3D Model or Transparent PNG Fallback */}
        <div className={`relative z-10 ${compact ? 'w-28 h-28 mt-3' : 'w-40 h-40 mt-4'}`}>
          <Model3D
            src={ganesha.glb}
            poster={ganesha.poster}
            fallbackSrc={ganesha.fallback}
            alt={ganesha.alt}
            className="w-full h-full"
            shadowIntensity="0.8"
            exposure="1.1"
          />
        </div>
      </div>

      {/* Gold Script + Gujarati Invocation */}
      <p
        className={`font-script text-gold-gradient text-gold-shimmer leading-tight ${
          compact ? 'text-2xl mt-1' : 'text-3xl mt-2'
        }`}
      >
        Shree Ganeshay Namah
      </p>
      <p
        className={`font-gujarati text-gold-light/90 tracking-wide ${
          compact ? 'text-xs mt-0.5' : 'text-sm mt-1'
        }`}
      >
        શ્રી ગણેશાય નમઃ
      </p>
    </div>
  );
}
