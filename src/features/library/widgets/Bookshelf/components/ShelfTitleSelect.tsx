"use client";

import { useLibraryLabels } from "../../../hooks/useLibraryLabels";
import { SHELF_TITLE_ORDER, type ShelfTitleKey } from "../../../types";
import { renameShelf } from "../../../stores/actions/library.actions";
import { cn } from "@/utils/cn";

/**
 * Dropdown выбора предустановленного названия полки.
 * Содержимое зависит от shelfTitleTarget в useLibraryState.
 */

interface Props {
  bookshelfId: string;       // ID шкафа
  shelfId: string;           // ID полки
  className?: string;        // Доп. классы (позиционирование)
}

export function ShelfTitleSelect({ bookshelfId, shelfId, className }: Props) {
  const labels = useLibraryLabels();

  return (
    <div
      role="menu"
      className={cn(
        "absolute z-30 min-w-[140px] flex flex-col",
        "rounded-[var(--radius-md)] border border-border bg-popover shadow-[var(--shadow-lg)] p-1",
        className,
      )}
      onMouseDown={(e) => e.stopPropagation()}
    >
      {SHELF_TITLE_ORDER.map((key: ShelfTitleKey) => (
        <button
          key={key}
          type="button"
          role="menuitem"
          className="text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] text-foreground hover:bg-accent hover:text-accent-foreground"
          onClick={() => renameShelf(bookshelfId, shelfId, key)}
        >
          {labels.shelfTitles[key]}
        </button>
      ))}
    </div>
  );
}