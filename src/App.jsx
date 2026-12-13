import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import WarmthLayers from './components/WarmthLayers';
import CustomOrderForm from './components/CustomOrderForm';
import Advantages from './components/Advantages';
import QuickOrderModal from './components/QuickOrderModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MobileBottomBar from './components/MobileBottomBar';
import Footer from './components/Footer';

// Примечание: переменная WHATSAPP_NUMBER ('77779721703') и массив товаров PRODUCTS
// вынесены в файл src/data/products.js для быстрой замены номера, цен и реальных фото.

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sand-200/70 via-sand-100 to-sand-200/70 flex justify-center">
      {/* Мобильный App-контейнер: 100% экрана на смартфонах и аккуратный мобильный вид на ПК */}
      <div className="w-full max-w-[460px] min-h-screen flex flex-col bg-sand-50 text-stone-900 sm:shadow-2xl sm:border-x sm:border-sand-300/80 relative">
        {/* 1. Бегущая акционная строка + Мобильная шапка */}
        <Header />

        <main className="flex-1">
          {/* 2. Первый экран (Hero) */}
          <Hero />

          {/* 3. Каталог «В наличии» со свайп-фильтрами */}
          <Catalog onSelectProduct={(product) => setSelectedProduct(product)} />

          {/* Интерактивный аккордеон 4 слоев тепла */}
          <WarmthLayers />

          {/* 4. Конструктор «Заказать по своим размерам» */}
          <CustomOrderForm />

          {/* 5. Блок преимуществ (компактная сетка 2×2) */}
          <Advantages />
        </main>

        {/* Подвал */}
        <Footer />

        {/* 6. Модальное окно «Быстрый заказ» (формат mobile bottom-sheet) */}
        <QuickOrderModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />

        {/* 7. Плавающая кнопка WhatsApp + Нижнее мобильное меню быстрого заказа */}
        <FloatingWhatsApp hidden={Boolean(selectedProduct)} />
        <MobileBottomBar hidden={Boolean(selectedProduct)} />
      </div>
    </div>
  );
}
