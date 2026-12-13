import { WHATSAPP_NUMBER } from '../data/products.js';

/**
 * Форматирует цену в тенге: 98000 -> "98 000 ₸"
 */
export function formatPrice(price) {
  return `${Number(price).toLocaleString('ru-RU')} ₸`;
}

/**
 * Формирует готовую ссылку для перехода в WhatsApp с предзаполненным текстом
 */
export function buildWhatsAppLink(message, whatsappNumber = WHATSAPP_NUMBER) {
  const cleanNumber = String(whatsappNumber).replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Очищает и проверяет номер телефона (Казахстан / СНГ и международные номера).
 * Возвращает { isValid: boolean, normalized: string, error: string }
 */
export function validatePhone(rawPhone) {
  const trimmed = (rawPhone || '').trim();
  if (!trimmed) {
    return {
      isValid: false,
      normalized: '',
      error: 'Укажите номер телефона или WhatsApp',
    };
  }

  // Оставляем только цифры
  const digits = trimmed.replace(/\D/g, '');

  // Проверка длины (10 цифр без кода страны, 11 цифр для +7 / 8, до 15 для международных)
  if (digits.length < 10) {
    return {
      isValid: false,
      normalized: '',
      error: 'Номер слишком короткий — введите 10 или 11 цифр (например, +7 700 123-45-67)',
    };
  }

  if (digits.length > 15) {
    return {
      isValid: false,
      normalized: '',
      error: 'Проверьте номер телефона — слишком много цифр',
    };
  }

  // Проверка на одинаковые повторяющиеся цифры вроде 00000000000
  const tail = digits.slice(-9);
  if (/^(\d)\1{8}$/.test(tail)) {
    return {
      isValid: false,
      normalized: '',
      error: 'Пожалуйста, введите реальный номер телефона',
    };
  }

  // Приводим казахстанские номера (87... или 77... или 70...) к читаемому виду +7 (XXX) XXX-XX-XX
  let normalized = trimmed;
  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
    const code = digits.slice(1, 4);
    const p1 = digits.slice(4, 7);
    const p2 = digits.slice(7, 9);
    const p3 = digits.slice(9, 11);
    normalized = `+7 (${code}) ${p1}-${p2}-${p3}`;
  } else if (digits.length === 10 && digits.startsWith('7')) {
    const code = digits.slice(0, 3);
    const p1 = digits.slice(3, 6);
    const p2 = digits.slice(6, 8);
    const p3 = digits.slice(8, 10);
    normalized = `+7 (${code}) ${p1}-${p2}-${p3}`;
  }

  return {
    isValid: true,
    normalized,
    error: '',
  };
}
