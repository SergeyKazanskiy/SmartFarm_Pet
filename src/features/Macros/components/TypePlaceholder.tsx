"use client";

import { useMacrosLabels } from "../hooks/useMacrosLabels";
import { cn } from "@/utils/cn";

/**
 * Слот зависимости от type шириной 96px под каждой книгой на полке макроса.
 * По умолчанию пустой и реагирует на нажатие.
 */

interface Props {
  value?: string; // Значение зависимости (если задано из свойств страницы)
  isSelected?: boolean; // Выделен ли слот
  onClick?: () => void; // Клик по слоту
}

export function TypePlaceholder({ value, isSelected = false, onClick }: Props) {
  const labels = useMacrosLabels();

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-[96px] min-h-[28px] px-1.5 py-1 shrink-0",
        "rounded-[var(--radius-sm)] border border-dashed border-border",
        "bg-surface text-muted-foreground text-xs truncate",
        "cursor-pointer hover:bg-accent hover:text-accent-foreground",
        isSelected && "border-primary bg-accent text-accent-foreground",
      )}
      data-interactive
    >
      {value || labels.typeEmpty}
    </button>
  );
}