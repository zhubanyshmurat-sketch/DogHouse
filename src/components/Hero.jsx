import React, { useState } from 'react';
import {
  ArrowDownRight,
  Ruler,
  ThermometerSnowflake,
  Trees,
  Truck,
  Snowflake,
  Sun,
  Sparkles,
} from 'lucide-react';
import {
  PRODUCTS,
  MIN_PRICE_BASE,
  MIN_PRICE_INSULATED,
} from '../data/products';
import { AnimatedPrice } from './RevealOnScroll';

export default function Hero() {
  const [heroInsulated, setHeroInsulated] = useState(true);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sand-100 via-sand-50 to-sand-50 bg-wood-pattern px-3.5 pt-4 pb-7">
      {/* Теплое фоновое свечение */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-amber-300/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative">
        {/* Верхний бейдж */}
        <div className="animate-fade-up inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-amber-300/80 text-wood-800 text-[11px] font-extrabold shadow-sm mb-3">
          <Sparkles className="w-3.5 h-3.5 text-orange-600 shrink-0" />
          <span>Собственный цех • Доставка в день заказа</span>
        </div>

        {/* Главный заголовок — компактный и мощный на экране смартфона */}
        <h1
          style={{ animationDelay: '60ms' }}
          className="animate-fade-up text-[23px] leading-[1.18] font-extrabold text-stone-900 tracking-tight"
        >
          Теплые и надежные домики для собак —{' '}
          <span className="bg-gradient-to-r from-wood-800 via-orange-700 to-wood-700 bg-clip-text text-transparent">
            в наличии и на заказ
          </span>{' '}
          по вашим размерам
        </h1>

        <p
          style={{ animationDelay: '110ms' }}
          className="animate-fade-up mt-2 text-sm text-stone-600 font-semibold leading-snug"
        >
          Утепление для зимы, натуральное дерево, доставка
        </p>

        {/* Компактная интерактивная карточка-витрина с переключателем 30 000 / 40 000 ₸ */}
        <div
          style={{ animationDelay: '150ms' }}
          className={`animate-fade-up mt-4 rounded-3xl p-3 border transition-all duration-300 shadow-warm-lg ${
            heroInsulated
              ? 'bg-gradient-to-b from-white to-amber-50/90 border-amber-300'
              : 'bg-white border-sand-200'
          }`}
        >
          <div className="relative overflow-hidden rounded-2xl bg-sand-100 aspect-[16/9]">
            <img
              src="/images/alabai-veranda-xl.svg"
              alt="Теплый деревянный домик для собаки"
              className="w-full h-full object-cover"
            />

            {/* Плавающий статус поверх иллюстрации */}
            <div
              className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold shadow transition-colors ${
                heroInsulated
                  ? 'bg-forest-700 text-white'
                  : 'bg-white/95 text-wood-900 border border-amber-300'
              }`}
            >
              {heroInsulated ? (
                <>
                  <Snowflake className="w-3 h-3 text-sky-200" />
                  <span>Тепло до −35°C</span>
                </>
              ) : (
                <>
                  <Sun className="w-3 h-3 text-amber-500" />
                  <span>Сухая сосна 20 мм</span>
                </>
              )}
            </div>

            <div className="animate-float-slow absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-wood-900 text-[11px] font-extrabold shadow">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>В наличии</span>
            </div>
          </div>

          {/* Переключатель цен в 1 тап */}
          <div className="mt-2.5 p-1 rounded-2xl bg-sand-100 border border-sand-200 grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => setHeroInsulated(false)}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-extrabold transition-all active:scale-95 ${
                !heroInsulated
                  ? 'bg-white text-wood-900 shadow-sm border border-sand-200'
                  : 'text-stone-600'
              }`}
            >
              <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>От 30 000 ₸</span>
            </button>
            <button
              type="button"
              onClick={() => setHeroInsulated(true)}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-extrabold transition-all active:scale-95 ${
                heroInsulated
                  ? 'bg-forest-700 text-white shadow-sm'
                  : 'text-stone-600'
              }`}
            >
              <Snowflake className="w-3.5 h-3.5 text-sky-200 shrink-0" />
              <span>Утепл. от 40 000 ₸</span>
            </button>
          </div>

          {/* Итоговая строка цены */}
          <div className="mt-2.5 px-1.5 flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500">
              {heroInsulated ? 'Зимний домик с утеплением:' : 'Базовый домик без утепления:'}
            </span>
            <AnimatedPrice
              value={heroInsulated ? MIN_PRICE_INSULATED : MIN_PRICE_BASE}
              prefix="от "
              className="text-xl font-extrabold text-wood-900"
            />
          </div>
        </div>

        {/* Свайп-полоса коротких преимуществ */}
        <div
          style={{ animationDelay: '190ms' }}
          className="animate-fade-up mt-3.5 flex gap-2 overflow-x-auto no-scrollbar -mx-3.5 px-3.5 py-0.5 text-xs font-bold text-stone-700"
        >
          <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-sand-200 shadow-sm">
            <ThermometerSnowflake className="w-3.5 h-3.5 text-forest-700" />
            Утепление 6 сторон
          </span>
          <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-sand-200 shadow-sm">
            <Trees className="w-3.5 h-3.5 text-wood-700" />
            Без заноз и запаха
          </span>
          <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-sand-200 shadow-sm">
            <Truck className="w-3.5 h-3.5 text-orange-600" />
            Готовая доставка
          </span>
        </div>

        {/* Две крупные кнопки под большой палец */}
        <div
          style={{ animationDelay: '230ms' }}
          className="animate-fade-up mt-4 space-y-2.5"
        >
          <a
            href="#catalog"
            className="btn-shine w-full min-h-[54px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-orange-600 to-orange-500 active:scale-[0.98] text-white text-[15px] font-extrabold shadow-glow-orange transition-all"
          >
            <span>Смотреть в наличии</span>
            <span className="px-2 py-0.5 rounded-full bg-white/25 text-xs font-extrabold">
              {PRODUCTS.length}
            </span>
            <ArrowDownRight className="w-5 h-5" />
          </a>

          <a
            href="#custom-order"
            className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white active:bg-sand-100 active:scale-[0.98] text-wood-900 border-2 border-sand-300 text-[15px] font-extrabold shadow-sm transition-all"
          >
            <Ruler className="w-5 h-5 text-wood-700" />
            <span>Рассчитать по своим размерам</span>
          </a>
        </div>
      </div>
    </section>
  );
}
