import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Check, Share2 } from 'lucide-react';
import { weddingConfig } from '../config';

const EASE = [0.22, 1, 0.36, 1];

function toIcsDate(date) {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

export default function Actions() {
  const [toastMsg, setToastMsg] = useState('');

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
      `SUMMARY:${weddingConfig.groomName} & ${weddingConfig.brideName} — Wedding Celebration`,
      `DESCRIPTION:Together with their families, ${weddingConfig.groomName} & ${weddingConfig.brideName} invite you to their wedding celebration.`,
      `LOCATION:${weddingConfig.venueName}, ${weddingConfig.venueAddress}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${weddingConfig.groomName}-and-${weddingConfig.brideName}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Calendar invite downloaded');
  };

  const handleShare = async () => {
    const shareData = {
      title: `${weddingConfig.groomName} & ${weddingConfig.brideName}`,
      text: `You are warmly invited to the wedding celebration of ${weddingConfig.groomName} & ${weddingConfig.brideName} on 09 Feb 2027.\nVenue: ${weddingConfig.venueAddress}\nLocation: ${weddingConfig.mapsLink}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Invitation link copied');
    } catch {
      // Ignore
    }
  };

  return (
    <section id="rsvp" className="ivory-paper py-20 px-5 scroll-mt-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: EASE }}
        className="max-w-lg mx-auto text-center"
      >
        <p className="text-[11px] uppercase tracking-[0.28em] text-stone mb-3">
          Save The Date
        </p>
        <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-[0.06em] uppercase text-ink mb-4">
          Save &amp; Share
        </h3>
        <p className="text-sm text-stone mb-10">
          Your presence and blessings mean the world to us.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="min-h-[48px] px-5 py-3 bg-ink text-ivory text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-champagne hover:text-ink transition-colors"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>Add to Calendar</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="min-h-[48px] px-5 py-3 border border-ink/25 text-ink text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:border-ink transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Invitation</span>
          </button>
        </div>

        {toastMsg && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 inline-flex items-center gap-1.5 px-4 py-1.5 bg-ink text-ivory text-xs tracking-wide"
          >
            <Check className="w-3.5 h-3.5 text-champagne" />
            <span>{toastMsg}</span>
          </div>
        )}
      </motion.div>
    </section>
  );
}
