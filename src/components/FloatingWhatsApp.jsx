import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    'Hello MR Studio! I would like to discuss a one-page website for my business.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with MR Studio"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-forest/25 transition-all duration-200 hover:-translate-y-1 hover:bg-[#1FB858] focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 fill-white text-white" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
