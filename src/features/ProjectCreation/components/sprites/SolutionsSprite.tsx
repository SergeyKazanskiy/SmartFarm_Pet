"use client";

import type { MouseEvent } from "react";
import { cn } from "@/utils/cn";
import type { OriginRect, SpriteModalActionId } from "../../types/types";
import { SolutionsGlyph } from "../icons";

/**
 * Спрайт готовых параметрических решений с нижней акцентной полосой.
 */

interface Props {
  prefix: string; // Надстрочный текст
  title: string; // Основной заголовок
  disabled?: boolean; // Блокировка во время перехода
  onOpen: (actionId: SpriteModalActionId, origin: OriginRect) => void; // Открытие модалки-заглушки
  className?: string; // Позиционирование и дополнительные классы
}

export function SolutionsSprite({ prefix, title, disabled = false, onOpen, className }: Props) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onOpen("solutions", { left: r.left, top: r.top, width: r.width, height: r.height });
  };

  return (
    <button
      type="button"
      data-interactive
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "rounded-[var(--radius-xl)] border border-indicator-success/40 bg-surface/75 backdrop-blur-md",
        "text-foreground shadow-[var(--shadow-sm)] overflow-hidden flex flex-col items-center pt-2 cursor-pointer",
        "duration-fast ease-[var(--ease-in-out-soft)] hover:bg-surface/90 hover:border-primary/50",
        className,
      )}
    >
      {/* Иллюстрация */}
      <SolutionsGlyph className="w-12 h-8 text-indicator-success" />

      {/* Текст */}
      <span className="text-sm text-muted-foreground">{prefix}</span>

      {/* Полоса */}
      <strong className="mt-auto w-full py-1 bg-indicator-success/15 border-t border-indicator-success/35 text-sm font-[var(--font-weight-medium)] text-foreground">
        {title}
      </strong>
    </button>
  );
}