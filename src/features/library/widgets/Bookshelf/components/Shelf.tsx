"use client";

import type { ShelfData } from "../../../types";
import { useLibraryLabels } from "../../../hooks/useLibraryLabels";
import { useLibraryData } from "../../../stores/useLibraryData";
import { ShelfHeader } from "./ShelfHeader";
import { ShelfBody } from "./ShelfBody";
import { cn } from "@/utils/cn";

/**
 * Полка: шапка + тело. Сворачивается плавно через grid-template-rows (1fr → 0fr).
 * Высота тела фиксирована (min 152px ≈ 120px книга + паддинги), растёт по контенту
 * при нескольких рядах. Шапка sticky при внутреннем скролле шкафа.
 */

interface Props {
  bookshelfId: string;       // ID шкафа
  shelf: ShelfData;          // Данные полки
}

export function Shelf({ bookshelfId, shelf }: Props) {
  const labels = useLibraryLabels();
  const toggleCollapse = useLibraryData((s) => s.shelf_toggleCollapse);

  const title = labels.shelfTitles[shelf.titleKey];

  return (
    <div className="flex flex-col shrink-0 border-b border-border last:border-b-0">
      {/* Шапка (sticky) */}
      <ShelfHeader
        bookshelfId={bookshelfId}
        shelfId={shelf.id}
        title={title}
        collapsed={shelf.collapsed}
        onToggle={() => toggleCollapse(bookshelfId, shelf.id)}
      />

      {/* Тело: плавное сворачивание через grid-template-rows */}
      <div
        style={{
          display: "grid",
          gridTemplateRows: shelf.collapsed ? "0fr" : "1fr",
          transition: "grid-template-rows var(--duration-normal) var(--ease-in-out-soft)",
        }}
      >
        <div style={{ minHeight: 0, overflow: "hidden" }}>
          <ShelfBody bookshelfId={bookshelfId} shelfId={shelf.id} books={shelf.books} />
        </div>
      </div>
    </div>
  );
}