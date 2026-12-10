import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { weddingConfig } from '../config';

const NAV_ITEMS = [
  { id: 'couple', label: 'The Couple' },
  { id: 'events', label: 'Events' },
  { id: 'venue', label: 'Venue' },
  { id: 'rsvp', label: 'RSVP' },
];

export default function Navbar({ isPlaying, hasAudioError, onToggleMusic }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const { marketing } = weddingConfig;
  const waUrl = marketing?.enabled
    ? `https://wa.me/${marketing.whatsappNumber}?text=${encodeURIComponent(
        marketing.prefillMessage
      )}`
    : null;
  const phoneDisplay = marketing?.whatsappNumber?.slice(-10) || '9512721508';
  const marqueeText = `✦ CRAFTED BY ${marketing?.brandName?.toUpperCase() || 'DHRUMIL PATEL'} • WANT A LUXURY DIGITAL WEDDING INVITATION LIKE THIS? CHAT ON WHATSAPP +91 ${phoneDisplay} ✦`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-ivory/95 backdrop-blur-md border-b border-hairline'
          : 'bg-ivory/80 backdrop-blur-sm'
      }`}
    >
      {/* Horizontal Scrolling Marketing Bar */}
      {marketing?.enabled && (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Contact ${marketing.brandName} on WhatsApp`}
          className="block w-full bg-ink text-ivory py-1.5 overflow-hidden border-b border-champagne/30 hover:text-champagne transition-colors"
        >
          {prefersReduced ? (
            <span className="block text-center text-[10px] tracking-[0.2em] px-3 truncate">
              {marqueeText}
            </span>
          ) : (
            <div className="animate-marquee whitespace-nowrap text-[10px] tracking-[0.22em]">
              <span className="px-6">{marqueeText}</span>
              <span className="px-6">{marqueeText}</span>
            </div>
          )}
        </a>
      )}

      <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
        <a
          href="#hero"
          className="font-serif text-base sm:text-lg tracking-[0.22em] uppercase text-ink font-medium"
        >
          {weddingConfig.brideName} &amp; {weddingConfig.groomName}
        </a>

        {/* Desktop Links */}
        <nav className="hidden sm:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="text-[11px] uppercase tracking-[0.2em] text-stone hover:text-ink transition-colors"
            >
              {item.label}
            </button>
          ))}

          {!hasAudioError && (
            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={isPlaying ? 'Mute music' : 'Play music'}
              className="p-2 text-stone hover:text-ink transition-colors"
            >
              {isPlaying ? (
                <Volume2 className="w-4 h-4 text-champagne" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>
          )}
        </nav>

        {/* Mobile Controls */}
        <div className="flex sm:hidden items-center gap-2">
          {!hasAudioError && (
            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={isPlaying ? 'Mute music' : 'Play music'}
              className="p-2 text-ink"
            >
              {isPlaying ? (
                <Volume2 className="w-4 h-4 text-champagne" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="p-2 text-ink"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="sm:hidden bg-ivory border-b border-hairline px-5 py-4 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="text-left text-xs uppercase tracking-[0.22em] text-ink py-1.5"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
