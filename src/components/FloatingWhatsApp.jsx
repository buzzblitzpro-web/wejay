import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsAppButton({ settings }) {
  const whatsappHref = buildWhatsAppUrl(
    settings?.whatsappNumber,
    buildProductEnquiryMessage(null)
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with WEJAY HERBAL on WhatsApp"
        className="group relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#1fa855] to-[#128c45] px-4 py-3.5 text-sm font-bold text-white shadow-xl ring-4 ring-white/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
      >
        <span className="absolute -inset-1 -z-10 animate-ping rounded-full bg-[#25d366]/35" />
        <MessageCircle className="h-5 w-5 fill-white/15" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
