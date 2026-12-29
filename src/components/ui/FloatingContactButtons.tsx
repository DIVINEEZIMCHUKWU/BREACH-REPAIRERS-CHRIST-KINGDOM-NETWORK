import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT_PLACEHOLDERS } from '../../data/ministryData';

/**
 * Floating glassmorphic WhatsApp & Direct Call action buttons
 * anchored cleanly in the bottom-right corner across all pages.
 */
export function FloatingContactButtons() {
  return (
    <div
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3"
      aria-label="Quick contact actions"
    >
      {/* Direct Phone Call */}
      <a
        href={`tel:${CONTACT_PLACEHOLDERS.phone}`}
        aria-label={`Call BRCKN on ${CONTACT_PLACEHOLDERS.phoneDisplay}`}
        className="group flex items-center gap-2.5"
      >
        <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full text-[11px] font-semibold text-white bg-[#103F9A]/95 backdrop-blur-md border border-[#FFD84D]/70 shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap pointer-events-none">
          Call {CONTACT_PLACEHOLDERS.phoneDisplay}
        </span>
        <span className="w-12 h-12 sm:w-13 sm:h-13 rounded-full flex items-center justify-center bg-gradient-to-br from-[#1D63D8] to-[#103F9A] text-white border-2 border-[#FFD84D]/90 shadow-[0_10px_26px_rgba(16,63,154,0.42)] transition-all duration-200 group-hover:scale-110 group-hover:from-[#2563EB] group-hover:to-[#1244A6]">
          <Phone className="w-5 h-5" />
        </span>
      </a>

      {/* WhatsApp */}
      <a
        href={CONTACT_PLACEHOLDERS.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with BRCKN on WhatsApp (${CONTACT_PLACEHOLDERS.phoneDisplay})`}
        className="group flex items-center gap-2.5"
      >
        <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full text-[11px] font-semibold text-white bg-[#0C2E73]/95 backdrop-blur-md border border-[#25D366]/70 shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap pointer-events-none">
          WhatsApp Us
        </span>
        <span className="relative w-12 h-12 sm:w-13 sm:h-13 rounded-full flex items-center justify-center bg-gradient-to-br from-[#25D366] via-[#1DA851] to-[#128C7E] text-white border border-white/60 shadow-[0_10px_28px_rgba(18,140,126,0.45),inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-xl transition-all duration-200 group-hover:scale-110 group-hover:shadow-[0_14px_34px_rgba(37,211,102,0.52)]">
          <span
            className="absolute inset-0 rounded-full border border-[#25D366]/70 animate-ping opacity-35 pointer-events-none"
            aria-hidden="true"
          />
          <MessageCircle className="w-5 h-5 fill-white/15" />
        </span>
      </a>
    </div>
  );
}
