"use client";

import type { MouseEvent } from "react";
import { cn } from "@/utils/cn";
import type { OriginRect, SpriteModalActionId, StageId } from "../../types/types";

/**
 * Кнопка этапа жизненного цикла 01–05 в виде стрелочного сегмента.
 */

interface Props {
  stageId: StageId; // Идентификатор этапа
  code: string; // Номер 01–05
  label: string; // Название этапа
  index: number; // Позиция в дорожке (0..4)
  disabled?: boolean; // Блокировка во время перехода
  onOpen: (actionId: SpriteModalActionId, origin: OriginRect) => void; // Открытие модалки-заглушки
}

export function LifecycleStageButton({ stageId, code, label, index, disabled = false, onOpen }: Props) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onOpen(stageId, { left: r.left, top: r.top, width: r.width, height: r.height });
  };

  const pathD =
    index === 0
      ? "M1 1H167L189 25 167 49H1Z"
      : index === 4
        ? "M1 1H189V49H1L23 25Z"
        : "M1 1H167L189 25 167 49H1L23 25Z";

  return (
    <button
      type="button"
      data-interactive
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "relative flex-1 h-[51px] flex items-center justify-center gap-xs cursor-pointer",
        index > 0 && "-ml-2 pl-3",
      )}
    >
      {/* Контур */}
      <svg viewBox="0 0 190 50" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 w-full h-full">
        <path d={pathD} className="fill-indicator-info/18 stroke-indicator-info/60" strokeWidth="1.35" />
      </svg>

      {/* Подпись */}
      <span className="relative text-xs font-[var(--font-weight-medium)] text-indicator-info">{code}</span>
      <span className="relative text-sm text-foreground">{label}</span>
    </button>
  );
}