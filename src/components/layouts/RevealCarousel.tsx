'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

/**
 * RevealCarousel — карусель изображений с плавным переходом.
 * Изображения накладываются друг на друга, старая плавно исчезает, открывая новую.
 */

interface RevealCarouselProps {
  images: string[];
  alt?: string;
  index?: number;
  auto?: boolean;
  interval?: number;
  onNext?: () => void; // Следующая картинка
  onPrev?: () => void; // Предыдущая картинка
  onSet?: (i: number) => void; // Установить картинку по индексу (для точек-индикаторов)
  className?: string;
  sizes?: string;
}

export function RevealCarousel({
  images,
  alt = 'Loading image',
  index = 0,
  auto = false,
  interval = 3000,
  onNext,
  onPrev,
  onSet,
  className = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
}: RevealCarouselProps) {
  const [autoIndex, setAutoIndex] = useState(0);
  const [resetTick, setResetTick] = useState(0);

  const count = images.length;
  const activeIndex = count === 0
    ? 0
    : ((auto ? autoIndex : index) % count + count) % count;

  // ── Автопереключение ──
  useEffect(() => {
    if (!auto || count <= 1) return;

    const timer = window.setInterval(() => {
      setAutoIndex((prev) => (prev + 1) % count);
    }, Math.max(interval, 100));

    return () => window.clearInterval(timer);
  }, [auto, count, interval, resetTick]);

  const goNext = () => {
    if (auto) {
      if (count > 0) setAutoIndex((prev) => (prev + 1) % count);
      setResetTick((t) => t + 1);
      return;
    }
    onNext?.();
  };

  const goPrev = () => {
    if (auto) {
      if (count > 0) setAutoIndex((prev) => (prev - 1 + count) % count);
      setResetTick((t) => t + 1);
      return;
    }
    onPrev?.();
  };

  const goSet = (i: number) => {
    if (auto) {
      if (count > 0) setAutoIndex(((i % count) + count) % count);
      setResetTick((t) => t + 1);
      return;
    }
    onSet?.(i);
  };

  // Мутируем ref во время рендера: prevIndex должен быть доступен
  // в ТОМ ЖЕ рендере, что и новый activeIndex. Иначе старая картинка не получит
  // transition-класс в момент смены — и затухание не сработает.
  const prevIndexRef = useRef<number | null>(null);
  const lastIndexRef = useRef(activeIndex);
  if (lastIndexRef.current !== activeIndex) {
    prevIndexRef.current = lastIndexRef.current;
    lastIndexRef.current = activeIndex;
  }
  const prevIndex = prevIndexRef.current;

  // ── Свайп касанием ──
  const touchStartX = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  // ── Свайп мышью ──
  const mouseStartX = useRef<number | null>(null);
  const handleMouseDown = (e: React.MouseEvent) => {
    mouseStartX.current = e.clientX;
  };
  const handleMouseUp = (e: React.MouseEvent) => {
    if (mouseStartX.current === null) return;
    const delta = e.clientX - mouseStartX.current;
    if (Math.abs(delta) > 50) {
      if (delta < 0) goNext();
      else goPrev();
    }
    mouseStartX.current = null;
  };

  return (
    <div
      className={`isolate relative cursor-grab select-none overflow-hidden active:cursor-grabbing ${className}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {images.map((src, i) => {
        const isCurrent = i === activeIndex;
        const isFadingOut = i === prevIndex && i !== activeIndex;

        // z-20 + transition: старая картинка ПОВЕРХ, плавно уходит в 0,
        // открывая новую (z-10, уже opacity-100) под собой.
        // Все остальные — z-0, opacity-0, без transition.
        let stateClass: string;
        if (isCurrent) {
          stateClass = 'z-10 opacity-100';
        } else if (isFadingOut) {
          stateClass = 'z-20 opacity-0 transition-opacity duration-2000';
        } else {
          stateClass = 'z-0 opacity-0';
        }

        return (
          <Image
            key={src}
            src={src}
            alt={alt}
            fill
            draggable={false}
            sizes={sizes}
            className={`object-cover ${stateClass}`}
          />
        );
      })}

      {/* Точки-индикаторы */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goSet(i);
            }}
            className={`h-2 rounded-full transition-all ${
              i === activeIndex ? 'w-6 bg-white' : 'w-2 bg-white/60 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
}