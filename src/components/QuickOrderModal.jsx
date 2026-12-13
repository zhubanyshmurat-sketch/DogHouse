import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
  ShoppingBag,
  Check,
  Snowflake,
  Sun,
} from 'lucide-react';
import { buildWhatsAppLink, formatPrice, validatePhone } from '../utils/whatsapp';
import { AnimatedPrice } from './RevealOnScroll';

export default function QuickOrderModal({ product, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [isInsulated, setIsInsulated] = useState(true);
  const [errors, setErrors] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);

  useEffect(() => {
    if (!product) return undefined;

    setName('');
    setPhone('');
    setAddress('');
    setIsInsulated(
      typeof product.selectedInsulated === 'boolean'
        ? product.selectedInsulated
        : Boolean(product.defaultInsulated)
    );
    setErrors({});
    setSubmittedOrder(null);

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const currentPrice = isInsulated ? product.priceInsulated : product.priceBase;
  const variantLabel = isInsulated ? 'с зимним утеплением' : 'без утепления';

  const buildDirectWhatsAppText = () => {
    const base = `Здравствуйте! Хочу купить домик ${product.name} в наличии (${variantLabel}, ${formatPrice(currentPrice)})`;
    const extras = [];
    if (name.trim()) extras.push(`Имя: ${name.trim()}`);
    const phoneCheck = validatePhone(phone);
    if (phoneCheck.isValid) extras.push(`Телефон: ${phoneCheck.normalized}`);
    if (address.trim()) extras.push(`Адрес доставки: ${address.trim()}`);

    return extras.length > 0 ? `${base}\n${extras.join('\n')}` : base;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Пожалуйста, укажите ваше имя';
    }

    const phoneCheck = validatePhone(phone);
    if (!phoneCheck.isValid) {
      nextErrors.phone = phoneCheck.error;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const orderMessageLines = [
      `Здравствуйте! Хочу купить домик ${product.name} в наличии.`,
      `• Модель: ${product.name} (${product.dimensions})`,
      `• Вариант: ${isInsulated ? 'С зимним утеплением' : 'Без утепления'}`,
      `• Цена: ${formatPrice(currentPrice)}`,
      `• Имя: ${name.trim()}`,
      `• Телефон / WhatsApp: ${phoneCheck.normalized}`,
    ];

    if (address.trim()) {
      orderMessageLines.push(`• Адрес доставки: ${address.trim()}`);
    }

    const waUrl = buildWhatsAppLink(orderMessageLines.join('\n'));

    setSubmittedOrder({
      name: name.trim(),
      phone: phoneCheck.normalized,
      address: address.trim(),
      waUrl,
    });

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-order-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-sheet-up w-full max-w-[460px] bg-white rounded-t-[28px] border-t border-sand-200 shadow-2xl max-h-[92vh] overflow-y-auto pb-safe">
        {/* Мобильная ручка bottom-sheet */}
        <div className="pt-2.5 pb-1 flex justify-center">
          <span className="w-11 h-1.5 rounded-full bg-stone-300" />
        </div>

        {/* Шапка модального окна */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm px-4 py-3 border-b border-sand-200 flex items-center justify-between">
          <h3 id="quick-order-title" className="text-base font-extrabold text-stone-900">
            Быстрый заказ
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="w-9 h-9 rounded-full bg-sand-100 active:scale-95 flex items-center justify-center text-stone-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4">
          {/* Карточка выбранной модели + переключатель утепления */}
          <div className="p-3 rounded-2xl bg-sand-50 border border-sand-200 mb-4">
            <div className="flex items-center gap-3">
              <img
                src={product.image}
                alt={product.name}
                className="w-[72px] h-14 rounded-xl object-cover shrink-0 bg-sand-100 border border-sand-200"
              />
              <div className="min-w-0 flex-1">
                <div className="inline-flex items-center gap-1 text-[11px] font-extrabold text-forest-700">
                  <Check className="w-3 h-3 stroke-[2.5]" />
                  <span>В наличии</span>
                </div>
                <div className="text-sm font-extrabold text-stone-900 truncate">
                  {product.name}
                </div>
                <div className="text-[11px] text-stone-500">{product.dimensions}</div>
              </div>
              <div className="text-right shrink-0">
                <AnimatedPrice
                  value={currentPrice}
                  className="text-base font-extrabold text-wood-900"
                />
              </div>
            </div>

            {!submittedOrder && (
              <div className="mt-2.5 p-1 rounded-xl bg-sand-200/70 grid grid-cols-2 gap-1">
                <button
                  type="button"
                  onClick={() => setIsInsulated(false)}
                  className={`flex items-center justify-center gap-1 py-2 px-2 rounded-lg text-xs font-extrabold transition-all active:scale-95 ${
                    !isInsulated
                      ? 'bg-white text-wood-900 shadow-sm'
                      : 'text-stone-600'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>{formatPrice(product.priceBase)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsInsulated(true)}
                  className={`flex items-center justify-center gap-1 py-2 px-2 rounded-lg text-xs font-extrabold transition-all active:scale-95 ${
                    isInsulated
                      ? 'bg-forest-700 text-white shadow-sm'
                      : 'text-stone-600'
                  }`}
                >
                  <Snowflake className="w-3.5 h-3.5 text-sky-200" />
                  <span>Утепл. {formatPrice(product.priceInsulated)}</span>
                </button>
              </div>
            )}
          </div>

          {submittedOrder ? (
            <div className="text-center py-2 animate-pop-in">
              <div className="w-14 h-14 rounded-full bg-forest-700 text-white flex items-center justify-center mx-auto mb-3 shadow-glow-green">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-extrabold text-stone-900">
                Заявка готова к отправке!
              </h4>
              <p className="mt-1 text-xs text-stone-600">
                {submittedOrder.name}, нажмите кнопку ниже, чтобы подтвердить заказ в WhatsApp:
              </p>

              <a
                href={submittedOrder.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine mt-4 w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-forest-700 active:bg-forest-800 text-white text-[15px] font-extrabold shadow-glow-green"
              >
                <MessageCircle className="w-5 h-5 fill-white/15" />
                <span>Отправить заказ в WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="mt-2.5 w-full py-3 rounded-xl text-xs font-bold text-stone-500"
              >
                Вернуться в каталог
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div>
                <label
                  htmlFor="modal-name"
                  className="block text-xs font-bold text-stone-700 mb-1"
                >
                  Ваше имя <span className="text-orange-600">*</span>
                </label>
                <input
                  id="modal-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                  }}
                  placeholder="Как к вам обращаться"
                  className={`w-full px-3.5 py-3.5 rounded-xl bg-sand-50 border text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:bg-white ${
                    errors.name
                      ? 'border-red-400 focus:ring-red-200'
                      : 'border-sand-300 focus:border-wood-600 focus:ring-amber-200/60'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-red-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modal-phone"
                  className="block text-xs font-bold text-stone-700 mb-1"
                >
                  Телефон / WhatsApp <span className="text-orange-600">*</span>
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                  }}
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

              <div>
                <label
                  htmlFor="modal-address"
                  className="block text-xs font-bold text-stone-700 mb-1"
                >
                  Адрес доставки{' '}
                  <span className="text-stone-400 font-normal">(необязательно)</span>
                </label>
                <input
                  id="modal-address"
                  type="text"
                  autoComplete="street-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Город, район или улица"
                  className="w-full px-3.5 py-3.5 rounded-xl bg-sand-50 border border-sand-300 text-base text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:border-wood-600 focus:ring-amber-200/60 focus:bg-white"
                />
              </div>

              <div className="pt-1.5 space-y-2">
                <button
                  type="submit"
                  className="btn-shine w-full min-h-[52px] inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-orange-600 to-orange-500 active:scale-[0.98] text-white text-[15px] font-extrabold shadow-glow-orange transition-all"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Оформить заказ</span>
                </button>

                <a
                  href={buildWhatsAppLink(buildDirectWhatsAppText())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-forest-700 active:bg-forest-800 active:scale-[0.98] text-white text-sm font-extrabold transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-white/15" />
                  <span>Заказать через WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
