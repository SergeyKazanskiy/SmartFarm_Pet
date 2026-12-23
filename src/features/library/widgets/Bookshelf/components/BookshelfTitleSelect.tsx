"use client";

import { useLibraryLabels } from "../../../hooks/useLibraryLabels";
import { DISCIPLINE_ORDER, type DisciplineKey } from "../../../types";
import { renameBookshelf } from "../../../stores/actions/library.actions";
import { cn } from "@/utils/cn";

/**
 * Dropdown выбора дисциплины для названия шкафа.
 * Текущее название выделено фоном. Клик по пункту — renameBookshelf + закрытие.
 * Клик не всплывает наружу (stopPropagation).
 *
 * ВАЖНО: позиционирование/z-index — на обёртке в BookshelfBadge (там z-50),
 * здесь классы position не задаём.
 */

interface Props {
  bookshelfId: string;                    // ID шкафа
  currentTitleKey: DisciplineKey;         // Текущий ключ (для подсветки)
}

export function BookshelfTitleSelect({ bookshelfId, currentTitleKey }: Props) {
  const labels = useLibraryLabels();

  return (
    <div
      role="menu"
      className={cn(
        "min-w-[180px] flex flex-col",
        "rounded-[var(--radius-md)] border border-border bg-popover",
        "shadow-[var(--shadow-lg)] p-1",
      )}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
    >
      {DISCIPLINE_ORDER.map((key: DisciplineKey) => (
        <button
          key={key}
          type="button"
          role="menuitem"
          className={cn(
            "text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)]",
            "text-foreground hover:bg-accent hover:text-accent-foreground",
            key === currentTitleKey && "bg-accent text-accent-foreground",
          )}
          onClick={() => renameBookshelf(bookshelfId, key)}
        >
          {labels.disciplineTitles[key]}
        </button>
      ))}
    </div>
  );
}