import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Сцена для слоёв каталога с опциональным фоном перехода (чтобы не мигал bg-background).
 */

interface Props {
  children: ReactNode; // Слои AnimatedLayer
  ariaLabel?: string; // Подпись области для доступности
  backdropStyle?: CSSProperties; // Фон сцены во время переходов (например, градиент категории)
  className?: string; // Дополнительные классы
}

export function StageViewport({ children, ariaLabel, backdropStyle, className }: Props) {
  return (
    <section
      aria-label={ariaLabel}
      style={backdropStyle}
      className={cn(
        "relative w-full h-full min-h-dvh overflow-hidden overscroll-none",
        "bg-background text-foreground",
        className,
      )}
    >
      {children}
    </section>
  );
}