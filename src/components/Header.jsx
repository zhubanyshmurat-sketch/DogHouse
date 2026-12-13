import React from 'react';
import { Home, Phone, MessageCircle, Flame, Snowflake } from 'lucide-react';
import {
  BRAND_NAME,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  MIN_PRICE_BASE,
  MIN_PRICE_INSULATED,
} from '../data/products';
import { buildWhatsAppLink, formatPrice } from '../utils/whatsapp';

export default function Header() {
  const defaultWaLink = buildWhatsAppLink(
    'Здравствуйте! Интересует домик для собаки. Подскажите модели в наличии и цены.'
  );

  return (
    <>
      {/* Верхняя компактная бегущая акционная полоса */}
      <div className="bg-gradient-to-r from-wood-900 via-wood-800 to-wood-900 text-sand-100 text-[11px] font-bold overflow-hidden border-b border-wood-700/60">
        <div className="flex whitespace-nowrap py-1.5 animate-marquee w-max">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-4 px-3">
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3 h-3 text-amber-400" />
                Домики от <strong className="text-amber-300">{formatPrice(MIN_PRICE_BASE)}</strong>
              </span>
              <span className="text-amber-400/50">•</span>
              <span className="inline-flex items-center gap-1">
                <Snowflake className="w-3 h-3 text-sky-300" />
                С утеплением от{' '}
                <strong className="text-amber-300">{formatPrice(MIN_PRICE_INSULATED)}</strong>
              </span>
              <span className="text-amber-400/50">•</span>
              <span>Доставка в день заказа</span>
              <span className="text-amber-400/50">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Закрепленная мобильная шапка (высота 60px) */}
      <header className="sticky top-0 z-30 bg-sand-50/95 backdrop-blur-lg border-b border-sand-200 shadow-sm">
        <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
          {/* Логотип + кликабельный телефон */}
          <div className="flex items-center gap-2.5 min-w-0">
            <a
              href="#"
              aria-label={BRAND_NAME}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200/90 border border-amber-300 flex items-center justify-center text-wood-800 shrink-0 active:scale-95 transition-transform"
            >
              <Home className="w-5 h-5 stroke-[2.3]" />
            </a>
            <div className="leading-tight min-w-0">
              <a
                href="#"
                className="block text-[15px] font-extrabold tracking-tight text-wood-900 truncate"
              >
                {BRAND_NAME}
              </a>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="inline-flex items-center gap-1 text-xs font-extrabold text-orange-700 active:opacity-70"
              >
                <span>{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Кнопки быстрой связи под большой палец */}
          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              aria-label={`Позвонить ${PHONE_DISPLAY}`}
              className="w-10 h-10 rounded-xl bg-white border border-sand-300 flex items-center justify-center text-wood-900 shadow-sm active:scale-95 transition-transform"
            >
              <Phone className="w-4 h-4 text-orange-600" />
            </a>

            <a
              href={defaultWaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 inline-flex items-center gap-1.5 px-3 rounded-xl bg-forest-700 active:bg-forest-800 active:scale-95 text-white text-xs font-extrabold shadow-glow-green transition-all"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
              <MessageCircle className="w-4 h-4 fill-white/15" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
