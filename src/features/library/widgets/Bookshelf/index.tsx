"use client";

import type { BookshelfProps } from "./types";
import { Shelf } from "./components/Shelf";
import { BookshelfBadge } from "./components/BookshelfBadge";
import { cn } from "@/utils/cn";

/**
 * Книжный шкаф: бейджик сверху + скроллящийся контейнер с полками.
 * Полки внутри — flex-col, шапки sticky при скролле.
 */

export function Bookshelf({ bookshelf, className }: BookshelfProps) {
  return (
    <div
      className={cn(
        "flex flex-col h-full min-h-0",
        "rounded-[var(--radius-lg)] border border-border bg-surface",
        "shadow-[var(--shadow-md)]",
        className,
      )}
    >
      {/* Шапка шкафа: бейджик по центру */}
      <div className="flex justify-center py-2 shrink-0">
        <BookshelfBadge title={bookshelf.title} />
      </div>

      {/* Полки (скролл при переполнении) */}
      <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
        {bookshelf.shelves.map((shelf) => (
          <Shelf key={shelf.id} bookshelfId={bookshelf.id} shelf={shelf} />
        ))}
      </div>
    </div>
  );
}

export type { BookshelfProps };