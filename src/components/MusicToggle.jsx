import { VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Floating mute/unmute button with animated equalizer bars while playing.
 * Gracefully hides if /music.mp3 is unavailable.
 */
export default function MusicToggle({ isPlaying, hasError, onToggle }) {
  if (hasError) return null;

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      whileTap={{ scale: 0.92 }}
      aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
      title={isPlaying ? 'Mute music' : 'Play music'}
      className="fixed bottom-5 right-5 z-40 min-w-[48px] min-h-[48px] w-12 h-12 rounded-full royal-card border border-gold/60 flex items-center justify-center text-gold shadow-[0_0_20px_rgba(212,168,75,0.25)] hover:border-gold-light focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      style={{
        marginBottom: 'env(safe-area-inset-bottom)',
        marginRight: 'env(safe-area-inset-right)',
      }}
    >
      {isPlaying ? (
        <span className="flex items-end justify-center gap-[3px] h-4" aria-hidden="true">
          <span className="w-[3px] h-full rounded-full bg-gold-light animate-eq-1" />
          <span className="w-[3px] h-full rounded-full bg-gold animate-eq-2" />
          <span className="w-[3px] h-full rounded-full bg-gold-light animate-eq-3" />
          <span className="w-[3px] h-full rounded-full bg-gold animate-eq-4" />
        </span>
      ) : (
        <VolumeX className="w-5 h-5 text-gold/70" />
      )}
    </motion.button>
  );
}
