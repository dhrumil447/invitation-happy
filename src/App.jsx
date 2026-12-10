import { useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CoupleSection from './components/CoupleSection';
import Families from './components/Families';
import Countdown from './components/Countdown';
import Events from './components/Events';
import Venue from './components/Venue';
import Actions from './components/Actions';
import Footer from './components/Footer';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);

  const handleStartMusic = () => {
    const audio = audioRef.current;
    if (audio && !audioError && !isPlaying) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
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
      <audio
        ref={audioRef}
        loop
        preload="none"
        onError={() => setAudioError(true)}
      >
        <source src="/music.mp3" type="audio/mpeg" />
        <source src="/music.wav" type="audio/wav" />
      </audio>

      <Navbar
        isPlaying={isPlaying}
        hasAudioError={audioError}
        onToggleMusic={handleToggleMusic}
      />

      <main className="w-full min-h-[100dvh]">
        <Hero onExplore={handleStartMusic} />
        <CoupleSection />
        <Families />
        <Countdown />
        <Events />
        <Venue />
        <Actions />
      </main>

      <Footer />
    </MotionConfig>
  );
}
