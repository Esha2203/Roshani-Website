import { MessageCircle } from 'lucide-react';
import { WHATSAPP } from '../data/content.js';

export function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(WHATSAPP.message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-[4px] bg-[#25D366] text-white shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:h-16 sm:w-16"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.75} />
    </a>
  );
}
