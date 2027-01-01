"use client";

import type { ReactNode } from "react";
import { PlusIcon, TrashIcon } from "../../../ProcessShared/components/icons";
import { cn } from "@/utils/cn";

/**
 * Универсальный редактор списка: add / remove + кастомный рендер строки.
 */

interface Props<T> {
  items: T[];                                  // Текущие элементы
  onAdd: () => void;                           // Добавить пустой элемент
  onRemove: (index: number) => void;           // Удалить по индексу
  renderItem: (item: T, index: number) => ReactNode; // Рендер строки
  addLabel: string;                            // Подпись кнопки «добавить»
  emptyLabel?: string;                         // Подпись, если список пуст
  className?: string;                          // Доп. классы
}

export function ListEditor<T>({
  items,
  onAdd,
  onRemove,
  renderItem,
  addLabel,
  emptyLabel = "—",
  className,
}: Props<T>) {
  return (
    <div className={cn("flex flex-col gap-sm", className)}>
      {items.length === 0 && <div className="text-xs text-muted-foreground">{emptyLabel}</div>}
      {items.map((item, idx) => (
        <div
          key={idx}
          className="flex items-start gap-sm p-2 rounded-[var(--radius-sm)] border border-border bg-background"
        >
          <div className="flex-1 min-w-0 flex flex-col gap-xs">{renderItem(item, idx)}</div>
          <button
            type="button"
            onClick={() => onRemove(idx)}
            className="shrink-0 p-1 rounded-[var(--radius-sm)] text-indicator-danger hover:bg-secondary transition-colors"
            title="Удалить"
            aria-label="Удалить"
          >
            <TrashIcon className="w-[1em] h-[1em] text-xs" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={onAdd}
        className={cn(
          "flex items-center justify-center gap-xs px-2.5 py-1.5 rounded-[var(--radius-sm)]",
          "border border-dashed border-border text-xs text-muted-foreground",
          "hover:border-primary hover:text-primary transition-colors",
        )}
      >
        <PlusIcon className="w-[1em] h-[1em]" />
        <span>{addLabel}</span>
      </button>
    </div>
  );
}