"use client";

import type { MacroBookData, MacroBookTarget } from "../../../types";
import { BookCard } from "../../../components/BookCard";
import { BookPlaceholder } from "../../../components/BookPlaceholder";
import { useMacrosState } from "../../../stores/useMacrosState";
import { moveMacroBook } from "../../../stores/actions/macros.actions";
import { MACRO_SHELF_BG_IMAGE, macroBodyClasses } from "../../../types";
import { cn } from "@/utils/cn";

/**
 * Тело макроса: книги в один ряд с горизонтальным скроллом + BookPlaceholder.
 */

interface Props {
  macroId: string; // ID макроса
  books: MacroBookData[]; // Книги на полке
  selectedBookId?: string; // Выбранная книга
  onBookSelect?: (target: MacroBookTarget) => void; // Выбор/открытие книги
  onMoveBook?: (from: MacroBookTarget, toMacroId: string) => void; // Внешний перенос
}

export function MacroBody({
  macroId,
  books,
  selectedBookId,
  onBookSelect,
  onMoveBook,
}: Props) {
  const movingBook = useMacrosState((s) => s.movingBook);
  const cancelMove = useMacrosState((s) => s.cancelMove);
  const openMenu = useMacrosState((s) => s.openMenu);
  const openPickerAdd = useMacrosState((s) => s.openPickerAdd);

  const isMovingMode = Boolean(movingBook);

  const handlePlaceholderClick = () => {
    if (isMovingMode && movingBook) {
      moveMacroBook(movingBook, macroId, onMoveBook);
      return;
    }
    openPickerAdd(macroId);
  };

  return (
    <div
      className={cn(macroBodyClasses)}
     // style={{ backgroundImage: MACRO_SHELF_BG_IMAGE, backgroundSize: "cover" }}
    >
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          isSelected={book.id === selectedBookId}
          isMoving={movingBook?.macroId === macroId && movingBook?.bookId === book.id}
          onSelect={() => onBookSelect?.({ macroId, bookId: book.id })}
          onOpen={() => onBookSelect?.({ macroId, bookId: book.id })}
          onMenuOpen={(anchor) => openMenu({ macroId, bookId: book.id }, anchor)}
          onCancelMove={cancelMove}
        />
      ))}

      <BookPlaceholder
        hasPlus={!isMovingMode}
        isDropTarget={isMovingMode}
        onClick={handlePlaceholderClick}
      />
    </div>
  );
}