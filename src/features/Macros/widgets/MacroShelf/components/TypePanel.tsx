"use client";

import type { MacroBookData } from "../../../types";
import { useMacrosLabels } from "../../../hooks/useMacrosLabels";
import { TypePlaceholder } from "../../../components/TypePlaceholder";
import { MACRO_TYPE_PANEL_HEIGHT_PX } from "../../../types";
import { cn } from "@/utils/cn";

/**
 * Дополнительная панель высотой 60px под полкой макроса.
 * Слева мелким шрифтом «type:», под каждой книгой — TypePlaceholder шириной 96px.
 */

interface Props {
  books: MacroBookData[]; // Книги макроса
  selectedBookId?: string; // Выбранная книга
  onTypeSlotClick?: (bookId: string) => void; // Клик по слоту зависимости
}

export function TypePanel({ books, selectedBookId, onTypeSlotClick }: Props) {
  const labels = useMacrosLabels();

  return (
    <div
      style={{ minHeight: MACRO_TYPE_PANEL_HEIGHT_PX }}
      className={cn(
        "flex items-center gap-2 px-4 py-2",
        "border-t border-border bg-muted text-foreground",
      )}
    >
      {/* Локализованное слово «type:» */}
      <span className="text-xs lowercase text-muted-foreground w-[64px] shrink-0">
        {labels.typeLabel}
      </span>

      {/* Слоты под каждой книгой */}
      <div className="flex flex-wrap items-center gap-2">
        {books.map((book) => (
          <TypePlaceholder
            key={book.id}
            value={book.typeDependency}
            isSelected={book.id === selectedBookId}
            onClick={() => onTypeSlotClick?.(book.id)}
          />
        ))}
      </div>
    </div>
  );
}