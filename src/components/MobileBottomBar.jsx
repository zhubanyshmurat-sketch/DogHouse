import React from 'react';
import { LayoutGrid, Ruler, Phone, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/products';
import { buildWhatsAppLink } from '../utils/whatsapp';

export default function MobileBottomBar({ hidden }) {
  if (hidden) return null;

  const waLink = buildWhatsAppLink(
    'Здравствуйте! Пишу с сайта УютБудка. Помогите выбрать домик для собаки.'
  );

  return (
    <nav
      aria-label="Нижнее мобильное меню"
      className="fixed bottom-0 inset-x-0 z-40 pointer-events-none flex justify-center"
    >
      <div className="pointer-events-auto w-full max-w-[460px] bg-white/95 backdrop-blur-xl border-t border-sand-200 px-2.5 pt-2 pb-safe shadow-[0_-8px_24px_-6px_rgba(60,36,14,0.12)]">
        <div className="grid grid-cols-4 gap-1.5 items-center">
          <a
            href="#catalog"
            className="flex flex-col items-center justify-center py-1.5 rounded-xl text-stone-700 active:bg-sand-100 active:scale-95 transition-all"
          >
            <LayoutGrid className="w-5 h-5 text-wood-700" />
            <span className="mt-0.5 text-[11px] font-extrabold">В наличии</span>
          </a>

          <a
            href="#custom-order"
            className="flex flex-col items-center justify-center py-1.5 rounded-xl text-stone-700 active:bg-sand-100 active:scale-95 transition-all"
          >
            <Ruler className="w-5 h-5 text-orange-600" />
            <span className="mt-0.5 text-[11px] font-extrabold">Свой размер</span>
          </a>

          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            className="flex flex-col items-center justify-center py-1.5 rounded-xl text-stone-700 active:bg-sand-100 active:scale-95 transition-all"
          >
            <Phone className="w-5 h-5 text-wood-800" />
            <span className="mt-0.5 text-[11px] font-extrabold">Позвонить</span>
          </a>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-2 rounded-2xl bg-[#1E8E4E] active:bg-[#187740] active:scale-95 text-white shadow-md transition-all"
          >
            <MessageCircle className="w-5 h-5 fill-white/20" />
            <span className="mt-0.5 text-[11px] font-extrabold">WhatsApp</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
