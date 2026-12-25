"use client";

import type { MacroBookTarget } from "../types";
import { useMacrosData } from "../stores/useMacrosData";
import { useMacrosLabels } from "../hooks/useMacrosLabels";
import { cn } from "@/utils/cn";

/**
 * View подтверждения удаления книги: выполняет мутацию через хранилище данных
 * (или внешний колбэк) и уведомляет оркестратор о завершении.
 */

interface Props {
  target: MacroBookTarget; // Цель удаления
  onRemoveBook?: (macroId: string, bookId: string) => void; // Внешний колбэк удаления
  onDone: () => void; // Закрыть диалог после действия/отмены
}

export function ConfirmDeleteView({ target, onRemoveBook, onDone }: Props) {
  const labels = useMacrosLabels();
  const removeBookStore = useMacrosData((s) => s.book_remove);

  const handleConfirm = () => {
    if (target.bookId) {
      if (onRemoveBook) onRemoveBook(target.macroId, target.bookId);
      else removeBookStore(target.macroId, target.bookId);
    }
    onDone();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/70"
      onMouseDown={(e) => e.stopPropagation()}
    >
      <div className="w-[340px] rounded-[var(--radius-md)] border border-border bg-popover text-popover-foreground shadow-[var(--shadow-lg)] p-4 flex flex-col gap-3">
        {/* Заголовок */}
        <div className="text-sm font-[var(--font-weight-semibold)]">
          {labels.confirmDeleteTitle}
        </div>

        {/* Описание */}
        <p className="text-xs text-muted-foreground">{labels.confirmDeleteDescription}</p>

        {/* Кнопки */}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onDone}
            className="px-3 py-1.5 text-xs rounded-[var(--radius-sm)] border border-border bg-secondary text-secondary-foreground cursor-pointer"
          >
            {labels.confirmCancel}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-3 py-1.5 text-xs rounded-[var(--radius-sm)] bg-primary text-primary-foreground cursor-pointer"
          >
            {labels.confirmConfirm}
          </button>
        </div>
      </div>
    </div>
  );
}