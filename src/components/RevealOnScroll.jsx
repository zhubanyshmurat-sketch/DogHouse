import React, { useEffect, useRef, useState } from 'react';

/**
 * Плавное появление блоков при скролле на телефоне и ПК
 */
export function RevealOnScroll({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'left'
      ? '-translate-x-5 opacity-0'
      : direction === 'right'
      ? 'translate-x-5 opacity-0'
      : 'translate-y-6 opacity-0';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? 'translate-y-0 translate-x-0 opacity-100' : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Анимированный счетчик цены (плавно перелистывает цифры при переключении утепления)
 */
export function AnimatedPrice({ value, prefix = '', className = '' }) {
  const [displayValue, setDisplayValue] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    if (start === end) return undefined;

    const duration = 320;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round((start + (end - start) * eased) / 100) * 100;
      setDisplayValue(progress === 1 ? end : current);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        prevRef.current = end;
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <span className={className}>
      {prefix}
      {Number(displayValue).toLocaleString('ru-RU')} ₸
    </span>
  );
}
