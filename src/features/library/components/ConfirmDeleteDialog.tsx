"use client";

import { useLibraryState } from "../stores/useLibraryState";
import { useLibraryLabels } from "../hooks/useLibraryLabels";
import { removeBook } from "../stores/actions/library.actions";
import { useOverlayStore } from "@/stores/useOverlayStore";
import { cn } from "@/utils/cn";

/**
 * Содержимое подтверждения удаления книги. Рендерится через openModal.
 * Кнопка «Отмена» → closeOverlay. Кнопка «Удалить» → removeBook + closeOverlay.
 *
 * ВАЖНО: не сбрасываем confirmTarget в unmount-cleanup (StrictMode).
 */

interface Props {
  // Пусто — всё берём из useLibraryState
}

export function ConfirmDeleteDialog(_: Props) {
  const labels = useLibraryLabels();
  const target = useLibraryState((s) => s.confirmTarget);
  const closeOverlay = useOverlayStore((s) => s.closeOverlay);

  const handleConfirm = () => {
    if (target?.bookshelfId && target?.shelfId && target?.bookId) {
      removeBook(target.bookshelfId, target.shelfId, target.bookId);
    }
    closeOverlay();
  };

  const handleCancel = () => {
    closeOverlay();
  };

  return (
    <div className="flex flex-col gap-3 p-4">
      {/* Описание */}
      <p className="text-sm text-foreground">{labels.confirmDeleteDescription}</p>

      {/* Кнопки */}
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={handleCancel}
          className={cn(
            "px-3 py-1.5 text-xs rounded-[var(--radius-md)]",
            "border border-border bg-secondary text-secondary-foreground",
            "hover:bg-accent hover:text-accent-foreground",
          )}
        >
          {labels.confirmCancel}
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          className={cn(
            "px-3 py-1.5 text-xs rounded-[var(--radius-md)]",
            "bg-primary text-primary-foreground",
            "hover:opacity-90",
          )}
        >
          {labels.confirmConfirm}
        </button>
      </div>
    </div>
  );
}