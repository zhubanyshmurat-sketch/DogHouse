import React, { useState, useMemo } from 'react';
import {
  Check,
  Maximize2,
  Dog,
  ThermometerSnowflake,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Sun,
  Flame,
  MessageCircle,
} from 'lucide-react';
import { PRODUCTS, SIZE_FILTERS } from '../data/products';
import { buildWhatsAppLink, formatPrice } from '../utils/whatsapp';
import { RevealOnScroll, AnimatedPrice } from './RevealOnScroll';

function ProductCard({ product, globalInsulated, onSelectProduct, index }) {
  const [isInsulated, setIsInsulated] = useState(globalInsulated);

  React.useEffect(() => {
    setIsInsulated(globalInsulated);
  }, [globalInsulated]);

  const currentPrice = isInsulated ? product.priceInsulated : product.priceBase;
  const quickWaUrl = buildWhatsAppLink(
    `Здравствуйте! Хочу купить домик ${product.name} в наличии (${
      isInsulated ? 'с утеплением' : 'без утепления'
    }, ${formatPrice(currentPrice)})`
  );

  return (
    <RevealOnScroll delay={Math.min(index * 55, 200)}>
      <article
        className={`relative bg-white rounded-3xl border overflow-hidden transition-all ${
          product.isHit
            ? 'border-amber-300 shadow-warm-lg'
            : 'border-sand-200 shadow-warm'
        }`}
      >
        {/* Изображение + бейджи */}
        <div className="relative aspect-[16/10] bg-sand-100 overflow-hidden">
          <img
            src={product.image}
            alt={`Домик для собаки ${product.name}`}
            loading="lazy"
            className="w-full h-full object-cover"
          />

          {/* Бейдж «В наличии» */}
          {product.inStock && (
            <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-forest-700/95 text-white text-[11px] font-extrabold shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping" />
              <Check className="w-3 h-3 stroke-[2.6]" />
              <span>В наличии</span>
            </div>
          )}

          {product.badge && (
            <div
              className={`absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold shadow-sm ${
                product.isHit
                  ? 'bg-gradient-to-r from-amber-300 to-amber-200 text-wood-900 border border-amber-400/60'
                  : 'bg-white/95 text-wood-900 border border-sand-200'
              }`}
            >
              {product.isHit && <Flame className="w-3 h-3 text-orange-600" />}
              <span>{product.badge}</span>
            </div>
          )}
        </div>

        {/* Контент карточки */}
        <div className="p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-extrabold text-stone-900 leading-tight">
              {product.name}
            </h3>
            <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sand-100 text-wood-900 text-xs font-extrabold">
              <Maximize2 className="w-3 h-3 text-wood-700" />
              {product.dimensions}
            </span>
          </div>

          {/* Для каких пород */}
          <div className="mt-2 flex items-start gap-2 text-xs text-stone-700">
            <Dog className="w-4 h-4 text-wood-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-stone-900">Породы:</span>{' '}
              <span>{product.breeds}</span>
            </div>
          </div>

          {/* Интерактивный переключатель утепления прямо в карточке */}
          <div className="mt-3 p-1 rounded-xl bg-sand-100 border border-sand-200 grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => setIsInsulated(false)}
              className={`flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg text-xs font-extrabold transition-all active:scale-95 ${
                !isInsulated
                  ? 'bg-white text-wood-900 shadow-sm border border-sand-200'
                  : 'text-stone-500'
              }`}
            >
              <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>Без утепления</span>
            </button>
            <button
              type="button"
              onClick={() => setIsInsulated(true)}
              className={`flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg text-xs font-extrabold transition-all active:scale-95 ${
                isInsulated
                  ? 'bg-forest-700 text-white shadow-sm'
                  : 'text-stone-500'
              }`}
            >
              <Snowflake className="w-3.5 h-3.5 text-sky-200 shrink-0" />
              <span>С утеплением</span>
            </button>
          </div>

          {/* Характеристики */}
          <div className="mt-3 pt-2.5 border-t border-sand-200/80 space-y-1.5 text-xs text-stone-600">
            <div className="flex items-center gap-2">
              <ThermometerSnowflake
                className={`w-3.5 h-3.5 shrink-0 ${
                  isInsulated ? 'text-forest-700' : 'text-amber-600'
                }`}
              />
              <span>
                {isInsulated
                  ? product.insulationSpec
                  : 'Сухая сосна 20 мм (без зимнего утеплителя)'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-orange-600 shrink-0" />
              <span>Крыша: {product.roofMaterial}</span>
            </div>
          </div>

          {/* Блок цены и крупные мобильные кнопки заказа */}
          <div className="mt-3.5 pt-3 border-t border-sand-200">
            <div className="flex items-baseline justify-between mb-2.5">
              <span className="text-xs text-stone-500 font-semibold">
                {isInsulated ? 'С зимним утеплением:' : 'Базовая без утепления:'}
              </span>
              <AnimatedPrice
                value={currentPrice}
                className="text-2xl font-extrabold text-wood-900"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onSelectProduct({
                    ...product,
                    selectedInsulated: isInsulated,
                  })
                }
                className="btn-shine flex-1 min-h-[50px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-orange-600 to-orange-500 active:scale-[0.98] text-white text-sm font-extrabold shadow-md shadow-orange-900/15 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Купить сейчас</span>
              </button>

              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Заказать ${product.name} в WhatsApp`}
                className="w-[50px] h-[50px] shrink-0 rounded-2xl bg-forest-700 active:bg-forest-800 active:scale-95 text-white flex items-center justify-center shadow-sm transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-white/15" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </RevealOnScroll>
  );
}

export default function Catalog({ onSelectProduct }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [globalInsulated, setGlobalInsulated] = useState(true);

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return PRODUCTS;
    return PRODUCTS.filter((item) => item.sizeCategory === activeFilter);
  }, [activeFilter]);

  return (
    <section id="catalog" className="pt-7 pb-10 px-3.5 scroll-mt-16">
      {/* Заголовок каталога */}
      <RevealOnScroll>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-100 text-orange-800 text-[11px] font-extrabold uppercase tracking-wider mb-1.5">
          <Flame className="w-3 h-3" />
          Готовые модели на складе
        </span>
        <h2 className="text-[22px] leading-tight font-extrabold text-stone-900 tracking-tight">
          Каталог «В наличии»
        </h2>
        <p className="mt-1 text-xs text-stone-600 leading-relaxed">
          Без утепления — <strong className="text-wood-900">от 30 000 ₸</strong>, с зимним утеплением —{' '}
          <strong className="text-forest-700">от 40 000 ₸</strong>
        </p>

        {/* Общий переключатель всех карточек */}
        <div className="mt-3 p-1 rounded-2xl bg-sand-100 border border-sand-300 grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => setGlobalInsulated(false)}
            className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-extrabold transition-all active:scale-95 ${
              !globalInsulated
                ? 'bg-white text-wood-900 shadow-sm'
                : 'text-stone-600'
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>От 30 000 ₸</span>
          </button>
          <button
            type="button"
            onClick={() => setGlobalInsulated(true)}
            className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-extrabold transition-all active:scale-95 ${
              globalInsulated
                ? 'bg-forest-700 text-white shadow-sm'
                : 'text-stone-600'
            }`}
          >
            <Snowflake className="w-3.5 h-3.5 text-sky-200 shrink-0" />
            <span>Утепл. от 40 000 ₸</span>
          </button>
        </div>
      </RevealOnScroll>

      {/* Липкая свайп-полоса фильтров по размеру собаки */}
      <div
        className="sticky top-[60px] z-20 -mx-3.5 px-3.5 py-2.5 mt-3 mb-4 bg-sand-50/95 backdrop-blur-md border-b border-sand-200/80 flex gap-2 overflow-x-auto no-scrollbar"
        role="tablist"
        aria-label="Фильтр по размеру собаки"
      >
        {SIZE_FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          const count =
            filter.id === 'all'
              ? PRODUCTS.length
              : PRODUCTS.filter((p) => p.sizeCategory === filter.id).length;

          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold transition-all border active:scale-95 ${
                isActive
                  ? 'bg-wood-800 text-white border-wood-800 shadow-sm'
                  : 'bg-white text-stone-700 border-sand-300'
              }`}
            >
              <span aria-hidden="true">{filter.emoji}</span>
              <span>{filter.mobileLabel || filter.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-sand-100 text-wood-800'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Вертикальная мобильная лента карточек */}
      <div key={activeFilter} className="space-y-4">
        {filteredProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            globalInsulated={globalInsulated}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>
    </section>
  );
}
