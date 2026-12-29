"use client";

import { PlusIcon } from "../icons";

/**
 * Кнопка «+» внизу таблицы для добавления нового поля.
 */

interface Props {
  ariaLabel: string; // Подпись кнопки
  onClick: () => void; // Добавить поле
}

export function TableAddFieldButton({ ariaLabel, onClick }: Props) {
  return (
    <div className="p-1.5 border-t border-border">
      <button
        type="button"
        aria-label={ariaLabel}
        data-interactive
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        className="raised-button w-full flex items-center justify-center py-1 rounded-[var(--radius-sm)] bg-secondary text-secondary-foreground border border-border"
      >
        <PlusIcon className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}