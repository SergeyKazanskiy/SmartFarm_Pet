"use client";

import type { MouseEvent } from "react";
import { cn } from "@/utils/cn";
import type { OriginRect, SpriteModalActionId } from "../../types/types";

/**
 * Спрайт карточки клиента с фоновым изображением и плашкой подписи.
 */

interface Props {
  label: string; // Подпись спрайта
  imageSrc: string; // Путь к изображению клиента
  disabled?: boolean; // Блокировка во время перехода
  onOpen: (actionId: SpriteModalActionId, origin: OriginRect) => void; // Открытие модалки-заглушки
  className?: string; // Позиционирование и дополнительные классы
}

export function ClientSprite({ label, imageSrc, disabled = false, onOpen, className }: Props) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onOpen("client", { left: r.left, top: r.top, width: r.width, height: r.height });
  };

  return (
    <button
      type="button"
      data-interactive
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "rounded-[var(--radius-xl)] border border-indicator-success/40 bg-surface/75 backdrop-blur-md",
        "text-foreground shadow-[var(--shadow-sm)] overflow-hidden cursor-pointer",
        "duration-fast ease-[var(--ease-in-out-soft)] hover:bg-surface/90 hover:border-primary/50",
        className,
      )}
    >
      {/* Изображение */}
      <img src={imageSrc} alt="" className="w-full h-full object-cover opacity-80" />

      {/* Подпись */}
      <span className="absolute inset-x-0 bottom-0 py-3 px-sm bg-surface/85 backdrop-blur-sm border-t border-border/50 text-base font-[var(--font-weight-medium)]">
        {label}
      </span>
    </button>
  );
}