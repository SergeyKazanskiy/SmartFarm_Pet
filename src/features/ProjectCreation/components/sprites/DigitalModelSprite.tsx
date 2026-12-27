"use client";

import type { MouseEvent } from "react";
import { cn } from "@/utils/cn";
import type { OriginRect, SpriteModalActionId } from "../../types/types";
import { DigitalModelGlyph } from "../icons";

/**
 * Спрайт проекта и цифровой модели с бирюзовым акцентом.
 */

interface Props {
  title: string; // Основной заголовок
  subtitle: string; // Подзаголовок цифровой модели
  disabled?: boolean; // Блокировка во время перехода
  onOpen: (actionId: SpriteModalActionId, origin: OriginRect) => void; // Открытие модалки-заглушки
  className?: string; // Позиционирование и дополнительные классы
}

export function DigitalModelSprite({ title, subtitle, disabled = false, onOpen, className }: Props) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onOpen("project", { left: r.left, top: r.top, width: r.width, height: r.height });
  };

  return (
    <button
      type="button"
      data-interactive
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "rounded-[var(--radius-xl)] border border-indicator-info/45 bg-surface/75 backdrop-blur-md",
        "text-foreground shadow-[var(--shadow-sm)] px-4 flex items-center gap-md text-left cursor-pointer",
        "duration-fast ease-[var(--ease-in-out-soft)] hover:bg-surface/90 hover:border-primary/50",
        className,
      )}
    >
      {/* Модель */}
      <DigitalModelGlyph className="w-[70px] shrink-0 text-indicator-info" />

      {/* Подпись */}
      <span className="text-base leading-snug">
        {title}
        <strong className="block text-sm font-[var(--font-weight-normal)] text-indicator-info">
          {subtitle}
        </strong>
      </span>
    </button>
  );
}