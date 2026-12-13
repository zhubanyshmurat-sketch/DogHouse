import React, { useState } from 'react';
import { Layers, Shield, ThermometerSnowflake, Trees, ChevronDown } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

const LAYERS = [
  {
    id: 1,
    title: 'Наружная обшивка из сосны',
    subtitle: 'Сухая доска 20 мм + эко-пропитка',
    detail:
      'Защищает домик от дождя, снега и ветра. Дерево проходит камерную сушку — не трескается и не выделяет смолу.',
    color: 'from-amber-600 to-wood-700',
    icon: Trees,
  },
  {
    id: 2,
    title: 'Зимний утеплитель 30–50 мм',
    subtitle: 'Стены, пол и крыша по принципу термоса',
    detail:
      'Удерживает тепло собаки внутри. Даже в мороз −35°C внутри сохраняется комфортная температура без сквозняков.',
    color: 'from-forest-600 to-forest-800',
    icon: ThermometerSnowflake,
  },
  {
    id: 3,
    title: 'Внутренняя гладкая отделка',
    subtitle: 'Шлифовка без щелей и заноз',
    detail:
      'Закрывает утеплитель изнутри, чтобы питомец не мог его разгрызть, и создает уютную безопасную спальню.',
    color: 'from-amber-500 to-amber-700',
    icon: Layers,
  },
  {
    id: 4,
    title: 'Мягкая кровля Shinglas',
    subtitle: 'Не гремит в дождь и не печет летом',
    detail:
      'В отличие от профлиста, гибкая черепица абсолютно бесшумна во время ливня и не раскаляется на солнце.',
    color: 'from-stone-700 to-stone-900',
    icon: Shield,
  },
];

export default function WarmthLayers() {
  const [activeId, setActiveId] = useState(2);

  return (
    <section className="py-8 px-3.5 bg-gradient-to-b from-sand-100/80 to-sand-50 border-y border-sand-200">
      <RevealOnScroll>
        <div className="mb-4">
          <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-100 text-forest-700 text-[11px] font-extrabold uppercase tracking-wider mb-1.5">
            Технология «Термос»
          </span>
          <h2 className="text-xl leading-snug font-extrabold text-stone-900">
            Почему в домиках от 40 000 ₸ тепло даже в −35°C
          </h2>
          <p className="mt-1 text-xs text-stone-600">
            Нажмите на слой, чтобы посмотреть устройство теплой будки:
          </p>
        </div>

        {/* Мобильный интерактивный аккордеон слоев */}
        <div className="space-y-2">
          {LAYERS.map((layer) => {
            const isOpen = layer.id === activeId;
            const Icon = layer.icon;
            return (
              <div
                key={layer.id}
                className={`rounded-2xl border overflow-hidden transition-all ${
                  isOpen
                    ? 'bg-white border-amber-300 shadow-warm'
                    : 'bg-white/80 border-sand-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(isOpen ? 0 : layer.id)}
                  className="w-full p-3.5 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white bg-gradient-to-br ${layer.color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-stone-900 truncate">
                        {layer.id}. {layer.title}
                      </div>
                      <div className="text-xs text-stone-500 truncate">
                        {layer.subtitle}
                      </div>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-stone-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-wood-800' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-3.5 pb-3.5 pt-0.5 text-xs text-stone-600 leading-relaxed border-t border-sand-100 animate-fade-up">
                    {layer.detail}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </RevealOnScroll>
    </section>
  );
}
