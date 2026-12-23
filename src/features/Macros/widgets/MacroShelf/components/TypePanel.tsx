"use client";

import type { MacroBookData } from "../../../types";
import { useMacrosLabels } from "../../../hooks/useMacrosLabels";
import { TypePlaceholder } from "../../../components/TypePlaceholder";
import { MACRO_TYPE_PANEL_HEIGHT_PX } from "../../../types";
import { cn } from "@/utils/cn";

/**
 * Компактная выдвижная панель type: под полкой макроса.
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
        "flex items-center gap-2 px-3 py-1 overflow-x-auto",
        "border-t border-border bg-muted text-foreground",
      )}
    >
      {/* Локализованное слово «type:» */}
      <span className="text-xs lowercase text-muted-foreground w-[52px] shrink-0">
        {labels.typeLabel}
      </span>

      {/* Слоты под каждой книгой (в один ряд, синхронно с полкой) */}
      <div className="flex flex-nowrap items-center gap-2 shrink-0">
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