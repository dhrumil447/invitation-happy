import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CalendarPlus, Check, Share2 } from 'lucide-react';
import { weddingConfig } from '../config';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

function toIcsDate(date) {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

export default function Actions() {
  const [toastMsg, setToastMsg] = useState('');
  const prefersReduced = useReducedMotion();

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  const handleDownloadIcs = () => {
    const start = new Date(weddingConfig.weddingDate);
    const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//MeetWedsHappy//WeddingInvitation//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:meet-weds-happy-2027@invitation`,
      `DTSTAMP:${toIcsDate(new Date())}`,
      `DTSTART:${toIcsDate(start)}`,
      `DTEND:${toIcsDate(end)}`,
      `SUMMARY:${weddingConfig.groomName} weds ${weddingConfig.brideName} - Wedding Celebration`,
      `DESCRIPTION:Together with their families, ${weddingConfig.groomName} & ${weddingConfig.brideName} invite you to their wedding celebration.`,
      `LOCATION:${weddingConfig.venueName}, ${weddingConfig.venueAddress}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${weddingConfig.groomName}-weds-${weddingConfig.brideName}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Calendar invite downloaded');
  };

  const handleShare = async () => {
    const shareData = {
      title: `${weddingConfig.groomName} weds ${weddingConfig.brideName}`,
      text: `You are warmly invited to the wedding celebration of ${weddingConfig.groomName} & ${weddingConfig.brideName} on 09 Feb 2027!\nVenue: ${weddingConfig.venueAddress}\nLocation: ${weddingConfig.mapsLink}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share failed; fall back to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Invitation link copied!');
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const attentionClass = prefersReduced ? '' : 'animate-btn-attention';

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
      className="py-8 px-5 text-center"
    >
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-[0.26em] text-gold/80 mb-1">
          Your Presence Matters
        </p>
        <h3 className="font-serif text-3xl font-semibold text-gold-gradient">
          Save &amp; Share
        </h3>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE_CINEMATIC }}
          className="gold-divider w-24 mx-auto mt-3"
        />
      </div>

      <div className="space-y-3">
        {/* Add to Calendar (.ics) */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={handleDownloadIcs}
          className={`btn-shine ${attentionClass} w-full min-h-[50px] px-5 py-3 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light text-maroon-deep font-semibold text-xs uppercase tracking-wider shadow-[0_0_22px_rgba(212,168,75,0.35)] flex items-center justify-center gap-2.5 hover:brightness-105 transition`}
        >
          <CalendarPlus className="w-4 h-4" />
          <span>Add to Calendar</span>
        </motion.button>

        {/* Share Invitation */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={handleShare}
          className={`btn-shine ${attentionClass} w-full min-h-[50px] px-5 py-3 rounded-full royal-card border border-gold/35 text-gold-pale font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 hover:border-gold/70 shadow-[0_0_14px_rgba(212,168,75,0.12)] transition`}
        >
          <Share2 className="w-4 h-4 text-gold" />
          <span>Share Invitation</span>
        </motion.button>
      </div>

      {/* Animated Success Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold text-maroon-deep text-xs font-semibold shadow-lg"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
