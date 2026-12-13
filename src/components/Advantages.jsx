import React from 'react';
import { ThermometerSnowflake, Sparkles, Truck, ShieldCheck } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

const ADVANTAGES = [
  {
    icon: ThermometerSnowflake,
    title: 'Утепление со всех сторон',
    description: 'Стены, пол и крыша с утеплителем — тепло даже в −35°C.',
    iconBg: 'bg-gradient-to-br from-emerald-100 to-emerald-200/70 text-forest-700',
  },
  {
    icon: Sparkles,
    title: 'Дерево без заноз',
    description: 'Камерная сушка, гладкая шлифовка и эко-пропитка без запаха.',
    iconBg: 'bg-gradient-to-br from-amber-100 to-amber-200/80 text-wood-700',
  },
  {
    icon: Truck,
    title: 'Быстрая доставка',
    description: 'Привезем готовый домик в день заказа или соберем во дворе.',
    iconBg: 'bg-gradient-to-br from-orange-100 to-orange-200/70 text-orange-700',
  },
  {
    icon: ShieldCheck,
    title: 'Гарантия качества',
    description: 'Каркас из бруса и мягкая кровля Shinglas на 10+ лет службы.',
    iconBg: 'bg-gradient-to-br from-sand-200 to-sand-300/70 text-wood-900',
  },
];

export default function Advantages() {
  return (
    <section className="py-8 px-3.5 bg-sand-100/80 bg-wood-pattern border-t border-sand-200">
      <RevealOnScroll>
        <div className="mb-4">
          <span className="inline-block px-2.5 py-1 rounded-full bg-amber-100 border border-amber-300/60 text-wood-800 text-[11px] font-extrabold uppercase tracking-wider mb-1.5">
            Надежность в деталях
          </span>
          <h2 className="text-[21px] leading-tight font-extrabold text-stone-900">
            Почему выбирают нас
          </h2>
        </div>
      </RevealOnScroll>

      {/* Компактная мобильная сетка 2×2 — все 4 преимущества видны сразу на одном экране */}
      <div className="grid grid-cols-2 gap-2.5">
        {ADVANTAGES.map((item, idx) => {
          const Icon = item.icon;
          return (
            <RevealOnScroll key={item.title} delay={idx * 60}>
              <div className="bg-white rounded-2xl p-3.5 border border-sand-200 shadow-warm h-full flex flex-col">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2.5 shadow-sm ${item.iconBg}`}
                >
                  <Icon className="w-5 h-5 stroke-[2.1]" />
                </div>
                <h3 className="text-xs font-extrabold text-stone-900 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-[11px] text-stone-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
}
