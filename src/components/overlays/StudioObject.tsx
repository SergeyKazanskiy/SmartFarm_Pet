import React from 'react';

interface StudioObjectProps {
  /** Путь к файлу из папки public, например: "/images/silos-black.png" */
  src: string;
  /** Включает мягкий расфокус отражения на полу */
  isBlurred?: boolean;
  /** Включает режим наложения screen (убирает черный фон картинки) */
  blendScreen?: boolean;
  /** Описание изображения для доступности */
  alt?: string;
  /** Дополнительные классы для позиционирования и размеров */
  className?: string;
  /** Сдвиг отражения вверх (в px), чтобы убрать пустое нижнее поле */
  reflectionOffset?: number;
}

export const StudioObject: React.FC<StudioObjectProps> = ({
  src,
  isBlurred = true,
  blendScreen = true,
  alt = '',
  className = '',
  reflectionOffset = 28,
}) => {
  const blendClass = blendScreen ? 'mix-blend-screen' : '';

  return (
    <div
      className={`relative select-none ${className}`}
      // drop-shadow применяем только для прозрачных PNG; для картинок на черном фоне он не нужен
      style={
        !blendScreen
          ? {
              filter:
                'drop-shadow(0 10px 16px oklch(calc(var(--bg-l, 0.62) - 0.25) var(--bg-c, 0.14) var(--p-h, 255) / 0.4))',
            }
          : undefined
      }
    >
      {/* Основное изображение */}
      <img
        src={src}
        alt={alt}
        className={`relative z-10 block h-auto w-full ${blendClass}`}
      />

      {/* Кроссбраузерное отражение на полу */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none absolute top-full left-0 z-0 h-auto w-full opacity-40 transition-all duration-300 ${blendClass} ${
          isBlurred ? 'blur-[2.5px]' : 'blur-none'
        }`}
        style={{
          transform: `scaleY(-1) translateY(${reflectionOffset}px)`,
          maskImage:
            'linear-gradient(to top, rgba(0, 0, 0, 1) 0%, transparent 45%)',
          WebkitMaskImage:
            'linear-gradient(to top, rgba(0, 0, 0, 1) 0%, transparent 45%)',
        }}
      />
    </div>
  );
};

/**

<section className="studio-scene">
  <StudioObject
    src="/images/silos-black.png"
    alt="Зерновой элеватор"
    isBlurred={true}
    blendScreen={true}
    reflectionOffset={36}
    className="absolute right-[6%] bottom-[16%] w-[min(720px,65vw)]"
  />
</section>
 */