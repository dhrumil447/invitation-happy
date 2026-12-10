import { MessageCircle } from 'lucide-react';
import { weddingConfig } from '../config';

export default function Footer() {
  const { marketing } = weddingConfig;
  const phoneDisplay = marketing?.whatsappNumber?.slice(-10) || '9512721508';
  const waUrl = marketing?.enabled
    ? `https://wa.me/${marketing.whatsappNumber}?text=${encodeURIComponent(
        marketing.prefillMessage
      )}`
    : null;

  return (
    <footer className="bg-ink text-ivory py-20 px-5 text-center border-t border-ivory/10">
      <div className="max-w-2xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.3em] text-champagne mb-4">
          Thank You
        </p>

        <p className="font-serif italic text-xl sm:text-2xl text-ivory/80 max-w-md mx-auto mb-8">
          We look forward to celebrating this unforgettable chapter with you.
        </p>

        <h4 className="font-serif text-4xl sm:text-5xl tracking-[0.1em] uppercase text-ivory">
          {weddingConfig.brideName} &amp; {weddingConfig.groomName}
        </h4>

        <p className="mt-4 text-[11px] uppercase tracking-[0.26em] text-ivory/50">
          #{weddingConfig.brideName}Weds{weddingConfig.groomName} &bull; 09.02.2027
        </p>

        {marketing?.enabled && (
          <div className="mt-14 pt-10 border-t border-ivory/15 max-w-md mx-auto">
            <p className="text-[10px] uppercase tracking-[0.28em] text-champagne mb-2">
              Bespoke Digital Invitations
            </p>
            <p className="font-serif text-2xl text-ivory mb-2">
              Want to get an invitation like this made?
            </p>
            <p className="text-xs text-ivory/65 mb-6">
              Crafted by <strong className="text-ivory font-medium">{marketing.brandName}</strong> &bull; Custom themes, animations &amp; music
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 border border-champagne text-champagne text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-champagne hover:text-ink transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact Me on WhatsApp &bull; +91 {phoneDisplay}</span>
            </a>
          </div>
        )}
      </div>
    </footer>
  );
}
