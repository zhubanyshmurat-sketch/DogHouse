// ============================================================================
// ГЛАВНЫЕ НАСТРОЙКИ САЙТА (легкая замена контактов и товаров)
// ============================================================================

// Номер WhatsApp в международном формате БЕЗ знака "+" и пробелов
export const WHATSAPP_NUMBER = '77779721703';

// Отображаемый номер телефона в шапке и подвале
export const PHONE_DISPLAY = '+7 (777) 972-17-03';

// Название бренда
export const BRAND_NAME = 'УютБудка';

// Минимальные стартовые цены (для первого экрана и конструктора)
export const MIN_PRICE_BASE = 30000;      // Без утепления — от 30 000 ₸
export const MIN_PRICE_INSULATED = 40000; // С утеплением — от 40 000 ₸

// Фильтры каталога по размеру собаки
export const SIZE_FILTERS = [
  { id: 'all', label: 'Все модели', mobileLabel: 'Все', emoji: '🏡' },
  { id: 'small', label: 'Маленькие (до 10 кг)', mobileLabel: 'До 10 кг', emoji: '🐕' },
  { id: 'medium', label: 'Средние (10–25 кг)', mobileLabel: '10–25 кг', emoji: '🦮' },
  { id: 'large', label: 'Крупные (алабай, овчарка, хаски)', mobileLabel: 'Алабай • Овчарка • Хаски', emoji: '🐺' },
];

// ============================================================================
// КАТАЛОГ ДОМИКОВ В НАЛИЧИИ
// priceBase — цена без утепления (начинается от 30 000 ₸)
// priceInsulated — цена с зимним утеплением (начинается от 40 000 ₸)
// Чтобы заменить фото на реальное:
// 1) Положите фото в папку public/images/ (например, public/images/budka-1.jpg)
// 2) Укажите путь в поле image: '/images/budka-1.jpg'
// ============================================================================
export const PRODUCTS = [
  {
    id: 'comfort-s',
    name: 'Комфорт S',
    sizeCategory: 'small',
    inStock: true,
    isHit: false,
    badge: 'Для маленьких пород',
    dimensions: '65×50×55 см',
    breeds: 'Шпиц, такса, джек-рассел, мопс, йорк',
    insulationSpec: 'Пенополистирол 30–50 мм (стены + пол + крыша)',
    roofMaterial: 'Мягкая черепица Shinglas',
    priceBase: 30000,
    priceInsulated: 40000,
    defaultInsulated: false,
    image: '/images/comfort-s.svg',
  },
  {
    id: 'zima-mini-s',
    name: 'Зима Мини S+',
    sizeCategory: 'small',
    inStock: true,
    isHit: true,
    badge: 'Шторка в подарок',
    dimensions: '75×55×60 см',
    breeds: 'Корги, французский бульдог, бигль, цвергшнауцер',
    insulationSpec: 'Зимнее утепление 50 мм вкруг + термошторка',
    roofMaterial: 'Гибкая кровля (открывающаяся)',
    priceBase: 34000,
    priceInsulated: 44000,
    defaultInsulated: true,
    image: '/images/zima-mini-s.svg',
  },
  {
    id: 'standart-termo-m',
    name: 'Стандарт Термо M',
    sizeCategory: 'medium',
    inStock: true,
    isHit: true,
    badge: 'Хит в TikTok 🔥',
    dimensions: '90×70×75 см',
    breeds: 'Спаниель, сиба-ину, бультерьер, бордер-колли',
    insulationSpec: 'Зимнее утепление 50 мм со всех 6 сторон',
    roofMaterial: 'Мягкая кровля (лесной изумруд)',
    priceBase: 44000,
    priceInsulated: 56000,
    defaultInsulated: true,
    image: '/images/standart-termo-m.svg',
  },
  {
    id: 'skandi-lux-m',
    name: 'Сканди Люкс M',
    sizeCategory: 'medium',
    inStock: true,
    isHit: false,
    badge: 'Стильный дизайн',
    dimensions: '95×75×75 см',
    breeds: 'Стаффорд, шарпей, аусси, миттельшнауцер',
    insulationSpec: 'Утепление 50 мм + ветрозащитная мембрана',
    roofMaterial: 'Односкатная мягкая кровля на петлях',
    priceBase: 50000,
    priceInsulated: 63000,
    defaultInsulated: true,
    image: '/images/skandi-lux-m.svg',
  },
  {
    id: 'arktika-tambour-m',
    name: 'Арктика M+ с тамбуром',
    sizeCategory: 'medium',
    inStock: true,
    isHit: false,
    badge: 'Теплый тамбур • До −35°C',
    dimensions: '110×75×80 см',
    breeds: 'Чау-чау, самоед, хаски (средний), боксер',
    insulationSpec: 'Двойной контур 50 мм + внутренняя перегородка',
    roofMaterial: 'Откидная утепленная крыша Shinglas',
    priceBase: 58000,
    priceInsulated: 72000,
    defaultInsulated: true,
    image: '/images/arktika-tambour-m.svg',
  },
  {
    id: 'zima-lux-l',
    name: 'Зима Люкс L',
    sizeCategory: 'large',
    inStock: true,
    isHit: true,
    badge: 'Выбор для овчарки и хаски',
    dimensions: '115×85×90 см',
    breeds: 'Немецкая овчарка, хаски, лабрадор, ротвейлер',
    insulationSpec: 'Усиленное утепление 50 мм со всех сторон',
    roofMaterial: 'Двускатная мягкая черепица',
    priceBase: 65000,
    priceInsulated: 82000,
    defaultInsulated: true,
    image: '/images/zima-lux-l.svg',
  },
  {
    id: 'alabai-veranda-xl',
    name: 'Алабай XL с верандой',
    sizeCategory: 'large',
    inStock: true,
    isHit: true,
    badge: 'Крытая терраса',
    dimensions: '165×100×100 см',
    breeds: 'Алабай (САО), кавказская овчарка, маламут, кане-корсо',
    insulationSpec: 'Зимний термо-блок 50 мм + террасный настил',
    roofMaterial: 'Единая мягкая кровля над будкой и верандой',
    priceBase: 89000,
    priceInsulated: 109000,
    defaultInsulated: true,
    image: '/images/alabai-veranda-xl.svg',
  },
  {
    id: 'sever-maxi-xxl',
    name: 'Север Макси XXL',
    sizeCategory: 'large',
    inStock: true,
    isHit: false,
    badge: 'Максимум тепла • Тамбур',
    dimensions: '150×105×105 см',
    breeds: 'Крупный алабай, тибетский мастиф, сенбернар',
    insulationSpec: 'Арктическое утепление 50–70 мм + спальный отсек',
    roofMaterial: 'Откидная усиленная кровля на газовых упорах',
    priceBase: 98000,
    priceInsulated: 120000,
    defaultInsulated: true,
    image: '/images/sever-maxi-xxl.svg',
  },
];

// Популярные варианты пород для быстрого выбора в конструкторе (с базовым коэффициентом размера для ориентировочного расчета)
export const BREED_PRESETS = [
  { label: 'Шпиц / Такса (до 10 кг)', extraPrice: 0 },
  { label: 'Корги / Бигль / Бульдог', extraPrice: 4000 },
  { label: 'Дворняжка (средняя, 15–25 кг)', extraPrice: 14000 },
  { label: 'Хаски / Маламут', extraPrice: 32000 },
  { label: 'Лабрадор / Ретривер', extraPrice: 32000 },
  { label: 'Немецкая овчарка', extraPrice: 35000 },
  { label: 'Алабай (САО) / Кавказец', extraPrice: 55000 },
];
