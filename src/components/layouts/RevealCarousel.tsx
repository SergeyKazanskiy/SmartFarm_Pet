'use client';

import { useRef } from 'react';
import Image from 'next/image';

/**
 * RevealCarousel — карусель изображений с плавным переходом.
 * Изображения накладываются друг на друга, старая плавно исчезает, открывая новую.
 */

interface RevealCarouselProps {
  images: string[];
  alt?: string;
  index: number;
  onNext: () => void;
  onPrev: () => void;
  onSet: (i: number) => void;
  className?: string;
  sizes?: string;
}

export function RevealCarousel({
  images,
  alt="Loading image",
  index,
  onNext,
  onPrev,
  onSet,
  className = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
}: RevealCarouselProps) {
  // Мутируем ref во время рендера: prevIndex должен быть доступен
  // в ТОМ ЖЕ рендере, что и новый index. Иначе старая картинка не получит
  // transition-класс в момент смены — и затухание не сработает.
  const prevIndexRef = useRef<number | null>(null);
  const lastIndexRef = useRef(index);
  if (lastIndexRef.current !== index) {
    prevIndexRef.current = lastIndexRef.current;
    lastIndexRef.current = index;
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
      if (delta < 0) onNext();
      else onPrev();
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
      if (delta < 0) onNext();
      else onPrev();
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
        const isCurrent = i === index;
        const isFadingOut = i === prevIndex && i !== index;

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
            alt={`${alt} — изображение ${i + 1}`}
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
            aria-label={`Показать изображение ${i + 1}`}
            onClick={(e) => {
              e.stopPropagation();
              onSet(i);
            }}
            className={`h-2 rounded-full transition-all ${
              i === index ? 'w-6 bg-white' : 'w-2 bg-white/60 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
}