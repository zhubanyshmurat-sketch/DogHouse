import React from 'react';
import { Home, Phone, MessageCircle, Clock } from 'lucide-react';
import { BRAND_NAME, PHONE_DISPLAY, WHATSAPP_NUMBER } from '../data/products';
import { buildWhatsAppLink } from '../utils/whatsapp';

export default function Footer() {
  const waLink = buildWhatsAppLink(
    'Здравствуйте! Хочу проконсультироваться по домику для собаки.'
  );

  return (
    <footer className="bg-wood-900 text-sand-100 pt-8 pb-28 px-4">
      <div className="space-y-4 pb-5 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-300/30 flex items-center justify-center text-amber-300">
            <Home className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-base font-extrabold text-white">{BRAND_NAME}</span>
            <span className="block text-[11px] text-sand-200/70">
              Домики для собак от 30 000 ₸
            </span>
          </div>
        </div>

        <p className="text-xs text-sand-200/80 leading-relaxed">
          Изготавливаем теплые деревянные будки в наличии и по индивидуальным размерам с доставкой.
        </p>

        <div className="space-y-2.5 pt-1">
          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-sm font-extrabold text-white active:bg-white/15"
          >
            <Phone className="w-4 h-4 text-amber-300" />
            <span>{PHONE_DISPLAY}</span>
          </a>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-[#1E8E4E] active:bg-[#187740] text-white text-sm font-extrabold"
          >
            <MessageCircle className="w-4 h-4 fill-white/15" />
            <span>Написать в WhatsApp</span>
          </a>
        </div>

        <div className="inline-flex items-center gap-1.5 text-[11px] text-sand-200/75">
          <Clock className="w-3.5 h-3.5 text-amber-300/80 shrink-0" />
          <span>Принимаем заказы ежедневно с 09:00 до 21:00</span>
        </div>
      </div>

      <div className="pt-4 text-center text-[11px] text-sand-200/55">
        © {new Date().getFullYear()} «{BRAND_NAME}» • Натуральное дерево • Зимнее утепление
      </div>
    </footer>
  );
}
