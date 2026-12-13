import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../utils/whatsapp';

export default function FloatingWhatsApp({ hidden }) {
  if (hidden) return null;

  const waLink = buildWhatsAppLink(
    'Здравствуйте! Пишу с сайта УютБудка. Помогите выбрать домик для собаки.'
  );

  return (
    <div className="fixed inset-x-0 bottom-safe-fab z-30 pointer-events-none flex justify-center">
      <div className="w-full max-w-[460px] px-3.5 flex justify-end">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Быстрая связь в WhatsApp"
          className="pointer-events-auto w-[52px] h-[52px] rounded-full bg-[#1E8E4E] active:scale-95 text-white shadow-xl shadow-emerald-950/30 flex items-center justify-center relative"
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-30" />
          <MessageCircle className="relative w-6 h-6 fill-white/20" />
        </a>
      </div>
    </div>
  );
}
