"use client";

import { useLibraryLabels } from "../../../hooks/useLibraryLabels";
import { useLibraryState } from "../../../stores/useLibraryState";
import { BookshelfTitleSelect } from "./BookshelfTitleSelect";
import type { DisciplineKey } from "../../../types";
import { BOOKSHELF_HEADER_LABEL_IMAGE, bookshelfBadgeClasses } from "../types";
import { cn } from "@/utils/cn";

/**
 * Бейджик с названием шкафа (по центру сверху).
 * Клик по названию — открывает dropdown выбора дисциплины под бейджиком.
 *
 * ВАЖНО: обёртка dropdown'а имеет z-50 — она должна быть выше контейнера полок
 * (тот идёт в DOM позже и раньше перекрывал dropdown; клики «проходили сквозь»
 * на sticky-шапку полки и сворачивали её).
 */

interface Props {
  bookshelfId: string;              // ID шкафа
  titleKey: DisciplineKey;          // Ключ локализации названия (дисциплина)
  className?: string;               // Доп. классы
}

export function BookshelfBadge({ bookshelfId, titleKey, className }: Props) {
  const labels = useLibraryLabels();
  const title = labels.disciplineTitles[titleKey];

  const openBookshelfTitle = useLibraryState((s) => s.openBookshelfTitle);
  const closeBookshelfTitle = useLibraryState((s) => s.closeBookshelfTitle);
  const target = useLibraryState((s) => s.bookshelfTitleTarget);
  const isOpen = target === bookshelfId;

  return (
    <div className="relative">
      {/* Кнопка-название */}
      <button
        type="button"
        onClick={() => (isOpen ? closeBookshelfTitle() : openBookshelfTitle(bookshelfId))}
        className={cn(
          bookshelfBadgeClasses,
          "shadow-[var(--shadow-sm)] cursor-pointer hover:brightness-110",
          className,
        )}
        style={{ backgroundImage: BOOKSHELF_HEADER_LABEL_IMAGE, backgroundSize: "cover" }}
      >
        <span className="text-foreground font-[var(--font-weight-semibold)] whitespace-nowrap">
          {title}
        </span>
      </button>

      {/* Dropdown — z-50, чтобы не перекрывался контейнером полок */}
      {isOpen && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-1 z-50">
          <BookshelfTitleSelect bookshelfId={bookshelfId} currentTitleKey={titleKey} />
        </div>
      )}
    </div>
  );
}