import React, { useState, useMemo } from 'react';
import {
  Ruler,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
  RotateCcw,
  Sparkles,
  Calculator,
  Snowflake,
} from 'lucide-react';
import {
  BREED_PRESETS,
  MIN_PRICE_BASE,
  MIN_PRICE_INSULATED,
} from '../data/products';
import { buildWhatsAppLink, formatPrice, validatePhone } from '../utils/whatsapp';
import { RevealOnScroll, AnimatedPrice } from './RevealOnScroll';

const INITIAL_STATE = {
  breed: '',
  breedExtra: 0,
  length: '',
  width: '',
  height: '',
  helpWithSizes: false,
  insulation: true,
  curtain: true,
  openingRoof: true,
  clientName: '',
  phone: '',
};

function OptionToggle({ label, priceHint, hint, value, onChange }) {
  return (
    <div
      className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2.5 transition-all ${
        value
          ? 'bg-emerald-50/60 border-emerald-200 shadow-sm'
          : 'bg-sand-50 border-sand-200'
      }`}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-sm font-extrabold text-stone-900">{label}</span>
          {priceHint && (
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                value
                  ? 'bg-forest-700 text-white'
                  : 'bg-sand-200 text-wood-800'
              }`}
            >
              {priceHint}
            </span>
          )}
        </div>
        {hint && <div className="text-[11px] text-stone-500 mt-0.5 leading-snug">{hint}</div>}
      </div>

      <div
        className="inline-flex rounded-xl bg-sand-200/80 p-1 shrink-0"
        role="group"
        aria-label={label}
      >
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`px-3 py-2 rounded-lg text-xs font-extrabold transition-all active:scale-95 ${
            value
              ? 'bg-forest-700 text-white shadow-sm'
              : 'text-stone-600'
          }`}
        >
          Да
        </button>
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`px-3 py-2 rounded-lg text-xs font-extrabold transition-all active:scale-95 ${
            !value
              ? 'bg-stone-700 text-white shadow-sm'
              : 'text-stone-600'
          }`}
        >
          Нет
        </button>
      </div>
    </div>
  );
}

export default function CustomOrderForm() {
  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const estimatedPrice = useMemo(() => {
    let base = form.insulation ? MIN_PRICE_INSULATED : MIN_PRICE_BASE;

    const l = Number(form.length);
    const w = Number(form.width);
    const h = Number(form.height);

    if (!form.helpWithSizes && l >= 40 && w >= 40 && h >= 40) {
      const baseVolume = 65 * 50 * 55;
      const currentVolume = l * w * h;
      if (currentVolume > baseVolume) {
        const extraFactor = Math.min((currentVolume - baseVolume) / baseVolume, 3.2);
        base += Math.round((extraFactor * 22000) / 1000) * 1000;
      }
    } else {
      base += form.breedExtra || 0;
    }

    if (form.curtain) base += 3000;
    if (form.openingRoof) base += 4000;

    return base;
  }, [form]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || errors.dimensions) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
        ...(field === 'length' || field === 'width' || field === 'height' || field === 'helpWithSizes'
          ? { dimensions: '' }
          : {}),
      }));
    }
  };

  const selectPreset = (preset) => {
    setForm((prev) => ({
      ...prev,
      breed: preset.label,
      breedExtra: preset.extraPrice,
    }));
    if (errors.breed) setErrors((prev) => ({ ...prev, breed: '' }));
  };

  const buildCustomOrderMessage = (data) => {
    const sizeText = data.helpWithSizes
      ? 'Не знаю точные размеры — помогите подобрать по породе'
      : `${data.length}×${data.width}×${data.height} см (Д×Ш×В)`;

    return [
      'Здравствуйте! Хочу рассчитать стоимость домика по индивидуальным размерам:',
      `• Порода / размер собаки: ${data.breed}`,
      `• Размеры: ${sizeText}`,
      `• Утепление: ${data.insulation ? 'Да' : 'Нет'}`,
      `• Шторка на вход: ${data.curtain ? 'Да' : 'Нет'}`,
      `• Открывающаяся крыша для уборки: ${data.openingRoof ? 'Да' : 'Нет'}`,
      `• Предварительный расчет на сайте: ~${formatPrice(data.estimatedPrice)}`,
      `• Имя: ${data.clientName}`,
      `• Телефон / WhatsApp: ${data.normalizedPhone}`,
    ].join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!form.breed.trim()) {
      nextErrors.breed = 'Укажите породу или размер собаки';
    }

    if (!form.helpWithSizes) {
      const l = Number(form.length);
      const w = Number(form.width);
      const h = Number(form.height);
      if (!l || !w || !h || l < 30 || w < 30 || h < 30 || l > 400 || w > 400 || h > 300) {
        nextErrors.dimensions =
          'Введите размеры (от 30 до 300–400 см) или отметьте галочку подбора по породе';
      }
    }

    if (!form.clientName.trim()) {
      nextErrors.clientName = 'Пожалуйста, укажите ваше имя';
    }

    const phoneCheck = validatePhone(form.phone);
    if (!phoneCheck.isValid) {
      nextErrors.phone = phoneCheck.error;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const payload = {
      ...form,
      breed: form.breed.trim(),
      clientName: form.clientName.trim(),
      normalizedPhone: phoneCheck.normalized,
      estimatedPrice,
    };

    const waUrl = buildWhatsAppLink(buildCustomOrderMessage(payload));
    setSubmittedData({ ...payload, waUrl });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setErrors({});
  };

  return (
    <section id="custom-order" className="py-9 px-3.5 scroll-mt-16">
      <RevealOnScroll>
        <div className="bg-white rounded-3xl border border-sand-300 shadow-warm-lg overflow-hidden">
          {/* Верхняя шапка конструктора */}
          <div className="relative overflow-hidden bg-gradient-to-br from-wood-900 via-wood-800 to-wood-700 p-5 text-white">
            <div
              className="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full bg-amber-400/20 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-amber-200 text-[11px] font-extrabold mb-2">
                <Sparkles className="w-3 h-3" />
                <span>Изготовление 3–5 дней</span>
              </div>
              <h2 className="text-[21px] leading-tight font-extrabold tracking-tight">
                Заказать по своим размерам
              </h2>
              <p className="mt-1 text-xs text-sand-100/90 leading-relaxed">
                База от <strong>30 000 ₸</strong>, с зимним утеплением от <strong>40 000 ₸</strong>.
              </p>

              {!submittedData && (
                <div className="mt-3.5 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 px-3.5 py-2.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200">
                    <Calculator className="w-3.5 h-3.5" />
                    <span>Примерный расчет:</span>
                  </span>
                  <AnimatedPrice
                    value={estimatedPrice}
                    prefix="~ "
                    className="text-lg font-extrabold text-white"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Состояние после отправки */}
          {submittedData ? (
            <div className="p-4 animate-pop-in">
              <div className="rounded-2xl bg-gradient-to-b from-emerald-50 to-white border border-emerald-200 p-4 text-center">
                <div className="w-14 h-14 rounded-full bg-forest-700 text-white flex items-center justify-center mx-auto mb-3 shadow-glow-green">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-extrabold text-stone-900">
                  Заявка на расчет готова!
                </h3>
                <p className="mt-1 text-xs text-stone-600">
                  Спасибо, <span className="font-bold text-stone-900">{submittedData.clientName}</span>! Отправьте параметры мастеру в WhatsApp в 1 нажатие:
                </p>

                <div className="mt-3.5 rounded-2xl bg-sand-50 border border-sand-200 p-3.5 text-left text-xs space-y-1.5 text-stone-700">
                  <div>
                    <span className="font-bold text-stone-900">Порода:</span> {submittedData.breed}
                  </div>
                  <div>
                    <span className="font-bold text-stone-900">Размеры:</span>{' '}
                    {submittedData.helpWithSizes
                      ? 'Подобрать по породе'
                      : `${submittedData.length}×${submittedData.width}×${submittedData.height} см`}
                  </div>
                  <div>
                    <span className="font-bold text-stone-900">Опции:</span>{' '}
                    Утепление: {submittedData.insulation ? 'Да' : 'Нет'} • Шторка:{' '}
                    {submittedData.curtain ? 'Да' : 'Нет'} • Крыша:{' '}
                    {submittedData.openingRoof ? 'Да' : 'Нет'}
                  </div>
                  <div>
                    <span className="font-bold text-stone-900">Ориентировочно:</span>{' '}
                    <span className="font-extrabold text-forest-700">
                      ~ {formatPrice(submittedData.estimatedPrice)}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-stone-900">Телефон:</span>{' '}
                    {submittedData.normalizedPhone}
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  <a
                    href={submittedData.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-forest-700 active:bg-forest-800 active:scale-[0.98] text-white text-[15px] font-extrabold shadow-glow-green transition-all"
                  >
                    <MessageCircle className="w-5 h-5 fill-white/15" />
                    <span>Написать в WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white active:bg-sand-100 text-stone-700 border border-sand-300 text-xs font-bold"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Изменить параметры</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Мобильная форма конструктора */
            <form onSubmit={handleSubmit} noValidate className="p-4 space-y-5">
              {/* 1. Порода */}
              <div>
                <label
                  htmlFor="breed-input"
                  className="block text-sm font-extrabold text-stone-900 mb-2"
                >
                  1. Порода или размер собаки <span className="text-orange-600">*</span>
                </label>

                {/* Свайп-чипсы популярных пород */}
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 pb-2">
                  {BREED_PRESETS.map((preset) => {
                    const active = form.breed === preset.label;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => selectPreset(preset)}
                        className={`shrink-0 px-3 py-2 rounded-xl text-xs font-extrabold border transition-all active:scale-95 ${
                          active
                            ? 'bg-wood-800 text-white border-wood-800 shadow-sm'
                            : 'bg-sand-50 text-stone-700 border-sand-200'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                <input
                  id="breed-input"
                  type="text"
                  value={form.breed}
                  onChange={(e) => updateField('breed', e.target.value)}
                  placeholder="Или введите породу / вес (напр. Овчарка)"
                  className={`mt-1 w-full px-3.5 py-3.5 rounded-xl bg-sand-50 border text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:bg-white ${
                    errors.breed
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-sand-300 focus:border-wood-600 focus:ring-amber-200/60'
                  }`}
                />
                {errors.breed && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-red-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.breed}</span>
                  </p>
                )}
              </div>

              {/* 2. Размеры */}
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <Ruler className="w-4 h-4 text-wood-700" />
                  <span className="text-sm font-extrabold text-stone-900">
                    2. Размеры будки (см)
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label
                      htmlFor="dim-length"
                      className="block text-[11px] font-bold text-stone-600 mb-1"
                    >
                      Длина (см)
                    </label>
                    <input
                      id="dim-length"
                      type="number"
                      inputMode="numeric"
                      min="30"
                      max="400"
                      disabled={form.helpWithSizes}
                      value={form.length}
                      onChange={(e) => updateField('length', e.target.value)}
                      placeholder="115"
                      className="w-full px-3 py-3 rounded-xl bg-sand-50 border border-sand-300 text-base font-semibold text-stone-900 placeholder:text-stone-400 disabled:opacity-45 disabled:bg-stone-100 focus:outline-none focus:ring-2 focus:border-wood-600 focus:ring-amber-200/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dim-width"
                      className="block text-[11px] font-bold text-stone-600 mb-1"
                    >
                      Ширина (см)
                    </label>
                    <input
                      id="dim-width"
                      type="number"
                      inputMode="numeric"
                      min="30"
                      max="400"
                      disabled={form.helpWithSizes}
                      value={form.width}
                      onChange={(e) => updateField('width', e.target.value)}
                      placeholder="85"
                      className="w-full px-3 py-3 rounded-xl bg-sand-50 border border-sand-300 text-base font-semibold text-stone-900 placeholder:text-stone-400 disabled:opacity-45 disabled:bg-stone-100 focus:outline-none focus:ring-2 focus:border-wood-600 focus:ring-amber-200/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dim-height"
                      className="block text-[11px] font-bold text-stone-600 mb-1"
                    >
                      Высота (см)
                    </label>
                    <input
                      id="dim-height"
                      type="number"
                      inputMode="numeric"
                      min="30"
                      max="300"
                      disabled={form.helpWithSizes}
                      value={form.height}
                      onChange={(e) => updateField('height', e.target.value)}
                      placeholder="90"
                      className="w-full px-3 py-3 rounded-xl bg-sand-50 border border-sand-300 text-base font-semibold text-stone-900 placeholder:text-stone-400 disabled:opacity-45 disabled:bg-stone-100 focus:outline-none focus:ring-2 focus:border-wood-600 focus:ring-amber-200/60"
                    />
                  </div>
                </div>

                <label className="mt-2.5 flex items-center gap-3 p-3.5 rounded-xl bg-amber-50/90 border border-amber-200 cursor-pointer select-none active:bg-amber-100/70">
                  <input
                    type="checkbox"
                    checked={form.helpWithSizes}
                    onChange={(e) => updateField('helpWithSizes', e.target.checked)}
                    className="w-5 h-5 rounded border-amber-400 text-forest-700 accent-forest-700 shrink-0"
                  />
                  <span className="text-xs font-extrabold text-wood-900 leading-snug">
                    Не знаю размеры, помогите подобрать по породе
                  </span>
                </label>

                {errors.dimensions && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-red-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.dimensions}</span>
                  </p>
                )}
              </div>

              {/* 3. Опции */}
              <div>
                <span className="block text-sm font-extrabold text-stone-900 mb-2">
                  3. Выберите опции
                </span>
                <div className="space-y-2">
                  <OptionToggle
                    label="Утепление для зимы"
                    priceHint="от 40 000 ₸"
                    hint="Стены, пол и крыша (без утепления — от 30 000 ₸)"
                    value={form.insulation}
                    onChange={(val) => updateField('insulation', val)}
                  />
                  <OptionToggle
                    label="Шторка на вход"
                    priceHint="От ветра"
                    hint="Плотная силиконовая термошторка"
                    value={form.curtain}
                    onChange={(val) => updateField('curtain', val)}
                  />
                  <OptionToggle
                    label="Открывающаяся крыша"
                    priceHint="Для уборки"
                    hint="Откидная крыша на петлях — удобно мыть внутри"
                    value={form.openingRoof}
                    onChange={(val) => updateField('openingRoof', val)}
                  />
                </div>
              </div>

              {/* 4. Контакты */}
              <div className="pt-2 border-t border-sand-200 space-y-3">
                <span className="block text-sm font-extrabold text-stone-900">
                  4. Ваши контакты для расчета
                </span>

                <div>
                  <label
                    htmlFor="custom-name"
                    className="block text-xs font-bold text-stone-700 mb-1"
                  >
                    Ваше имя <span className="text-orange-600">*</span>
                  </label>
                  <input
                    id="custom-name"
                    type="text"
                    autoComplete="name"
                    value={form.clientName}
                    onChange={(e) => updateField('clientName', e.target.value)}
                    placeholder="Например, Ерлан"
                    className={`w-full px-3.5 py-3.5 rounded-xl bg-sand-50 border text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:bg-white ${
                      errors.clientName
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-sand-300 focus:border-wood-600 focus:ring-amber-200/60'
                    }`}
                  />
                  {errors.clientName && (
                    <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.clientName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="custom-phone"
                    className="block text-xs font-bold text-stone-700 mb-1"
                  >
                    Телефон / WhatsApp <span className="text-orange-600">*</span>
                  </label>
                  <input
                    id="custom-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+7 (777) 123-45-67"
                    className={`w-full px-3.5 py-3.5 rounded-xl bg-sand-50 border text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:bg-white ${
                      errors.phone
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-sand-300 focus:border-wood-600 focus:ring-amber-200/60'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Сводка перед отправкой */}
              <div className="rounded-2xl bg-sand-100 border border-sand-200 px-3.5 py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-stone-700">
                  {form.insulation && <Snowflake className="w-4 h-4 text-forest-700 shrink-0" />}
                  <span>Примерная цена:</span>
                </div>
                <AnimatedPrice
                  value={estimatedPrice}
                  prefix="~ "
                  className="text-lg font-extrabold text-wood-900 shrink-0"
                />
              </div>

              <button
                type="submit"
                className="btn-shine w-full min-h-[54px] py-3.5 px-5 rounded-2xl bg-gradient-to-r from-orange-600 to-orange-500 active:scale-[0.98] text-white text-[15px] font-extrabold shadow-glow-orange transition-all"
              >
                Получить расчет стоимости
              </button>
            </form>
          )}
        </div>
      </RevealOnScroll>
    </section>
  );
}
