import { useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Intro from './components/Intro';
import Hero from './components/Hero';
import CoupleSection from './components/CoupleSection';
import Countdown from './components/Countdown';
import Events from './components/Events';
import Venue from './components/Venue';
import Actions from './components/Actions';
import Footer from './components/Footer';
import Particles from './components/Particles';
import MusicToggle from './components/MusicToggle';
import { MandalaBackground, OrnamentalFrame } from './components/RoyalDecor';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);

  const handleStartMusic = () => {
    const audio = audioRef.current;
    if (audio && !audioError) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Gracefully handle missing /music.mp3 or browser autoplay rejection
          setIsPlaying(false);
        });
    }
  };

  const handleOpenInvitation = () => {
    setIsOpened(true);
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio || audioError) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Background audio with graceful fallback if public/music.mp3 is absent */}
      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
        preload="none"
        onError={() => setAudioError(true)}
      />

      {/* Ambient Royal Layers */}
      <MandalaBackground />
      <Particles />

      {/* Intro Gate */}
      <AnimatePresence>
        {!isOpened && (
          <Intro
            onOpen={handleOpenInvitation}
            onStartMusic={handleStartMusic}
          />
        )}
      </AnimatePresence>

      {/* Main Mobile-First Centered Invitation Column */}
      <div className="relative z-10 min-h-[100dvh] w-full flex justify-center">
        <OrnamentalFrame />

        <main className="w-full max-w-[430px] min-h-[100dvh] px-2 py-4 relative z-10">
          <Hero />
          <CoupleSection />
          <Countdown />
          <Events />
          <Venue />
          <Actions />
          <Footer />
        </main>
      </div>

      {/* Floating Music Control */}
      {isOpened && (
        <MusicToggle
          isPlaying={isPlaying}
          hasError={audioError}
          onToggle={handleToggleMusic}
        />
      )}
    </MotionConfig>
  );
}
