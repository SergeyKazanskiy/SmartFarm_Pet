"use client";

import type { MouseEvent } from "react";
import { cn } from "@/utils/cn";
import type { OriginRect, SpriteModalActionId } from "../../types/types";
import { KnowledgeGlyph } from "../icons";

/**
 * Спрайт базы технических знаний (книга без двойной красной рамки).
 */

interface Props {
  label: string; // Подпись карточки
  disabled?: boolean; // Блокировка во время перехода
  onOpen: (actionId: SpriteModalActionId, origin: OriginRect) => void; // Открытие модалки-заглушки
  className?: string; // Позиционирование и дополнительные классы
}

export function KnowledgeSprite({ label, disabled = false, onOpen, className }: Props) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onOpen("knowledge", { left: r.left, top: r.top, width: r.width, height: r.height });
  };

  return (
    <button
      type="button"
      data-interactive
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "rounded-[var(--radius-xl)] border border-indicator-success/40 bg-surface/75 backdrop-blur-md",
        "text-foreground shadow-[var(--shadow-sm)] p-3 pl-4 flex flex-col justify-between text-left cursor-pointer",
        "duration-fast ease-[var(--ease-in-out-soft)] hover:bg-surface/90 hover:border-primary/50",
        className,
      )}
    >
      {/* Корешок */}
      <span aria-hidden="true" className="absolute left-2 top-0 bottom-0 w-px bg-border/60" />

      {/* Заголовок */}
      <span className="text-xs leading-snug text-foreground">{label}</span>

      {/* Иконка */}
      <KnowledgeGlyph className="w-9 h-6 mx-auto text-indicator-success" />
    </button>
  );
}