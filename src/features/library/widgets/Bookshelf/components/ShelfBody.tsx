"use client";

import type { BookData } from "../../../types";
import { Book } from "../../../components/Book";
import { BookPlaceholder } from "../../../components/BookPlaceholder";
import { useLibraryState } from "../../../stores/useLibraryState";
import { moveBook } from "../../../stores/actions/library.actions";
import { SHELF_BG_IMAGE, shelfBodyClasses } from "../types";
import { cn } from "@/utils/cn";

/**
 * Тело полки: книги (flex-wrap) + BookPlace в конце.
 * BookPlace есть на КАЖДОЙ полке (add / drop target).
 * Тело имеет min-h-[152px] ≈ 120px книга + паддинги, чтобы пустая полка
 * держала стабильную высоту ~180px (вместе с шапкой).
 */

interface Props {
  bookshelfId: string;       // ID шкафа
  shelfId: string;           // ID полки
  books: BookData[];         // Книги на полке
}

export function ShelfBody({ bookshelfId, shelfId, books }: Props) {
  const openConstructor = useLibraryState((s) => s.openConstructor);
  const openMenu = useLibraryState((s) => s.openMenu);
  const movingBook = useLibraryState((s) => s.movingBook);
  const cancelMove = useLibraryState((s) => s.cancelMove);

  const isMovingMode = !!movingBook;

  const handleBookPlaceClick = () => {
    if (isMovingMode && movingBook) {
      moveBook(movingBook, { bookshelfId, shelfId });
    } else {
      openConstructor("create", { bookshelfId, shelfId });
    }
  };

  return (
    <div
      className={cn(shelfBodyClasses, "relative min-h-[152px]")}
      style={{ backgroundImage: SHELF_BG_IMAGE, backgroundSize: "cover" }}
    >
      {/* Книги */}
      {books.map((bk) => (
        <Book
          key={bk.id}
          book={bk}
          isMoving={
            movingBook?.bookshelfId === bookshelfId &&
            movingBook?.shelfId === shelfId &&
            movingBook?.bookId === bk.id
          }
          onOpen={() => openConstructor("view", { bookshelfId, shelfId, bookId: bk.id })}
          onMenuOpen={(anchor) =>
            openMenu({ bookshelfId, shelfId, bookId: bk.id }, anchor)
          }
          onCancelMove={cancelMove}
        />
      ))}

      {/* BookPlace в конце — всегда */}
      <BookPlaceholder
        hasPlus={!isMovingMode}
        isDropTarget={isMovingMode}
        onClick={handleBookPlaceClick}
      />
    </div>
  );
}