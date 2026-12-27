"use client";

import type { MouseEvent } from "react";
import { cn } from "@/utils/cn";
import type { OperationId, OriginRect, SpriteModalActionId } from "../../types/types";
import { OperationIcon } from "../icons";

/**
 * Кнопка нижнего блока эксплуатации фиксированной высоты.
 */

interface Props {
  operationId: OperationId; // Идентификатор действия
  label: string; // Текст кнопки
  disabled?: boolean; // Блокировка во время перехода
  onOpen: (actionId: SpriteModalActionId, origin: OriginRect) => void; // Открытие модалки-заглушки
}

export function OperationActionButton({ operationId, label, disabled = false, onOpen }: Props) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onOpen(operationId, { left: r.left, top: r.top, width: r.width, height: r.height });
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "raised-button h-[var(--spacing-control-lg)] px-4",
        "rounded-[var(--radius-md)] border border-indicator-success/50 bg-surface/80",
        "text-foreground text-base flex items-center justify-center gap-sm",
        "hover:bg-indicator-success/15 cursor-pointer",
      )}
    >
      {/* Иконка */}
      <OperationIcon id={operationId} className="w-5 h-5 shrink-0 text-indicator-success" />

      {/* Подпись */}
      <span>{label}</span>
    </button>
  );
}