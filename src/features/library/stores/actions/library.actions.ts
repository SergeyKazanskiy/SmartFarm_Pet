"use client";

// Составные действия библиотеки: добавление/дублирование/удаление/перемещение книги,
// переименование шкафа/полки с авто-расширением и авто-обрезкой полок/шкафов.

import { useLibraryData } from "../useLibraryData";
import { useLibraryState, type BookTarget, type ShelfTarget } from "../useLibraryState";
import type { BookData, ShelfTitleKey, DisciplineKey } from "../../types";

/** Добавить книгу и авто-расширить полку/шкаф. */
export const addBook = (bookshelfId: string, shelfId: string, book: Omit<BookData, "id">) => {
  const data = useLibraryData.getState();
  data.book_add(bookshelfId, shelfId, book);

  // Автодобавление полки, если книга попала на последнюю полку шкафа
  const bookshelves = useLibraryData.getState().bookshelves;
  const shelves = bookshelves.find((b) => b.id === bookshelfId)?.shelves ?? [];
  const lastShelf = shelves[shelves.length - 1];
  if (lastShelf && lastShelf.id === shelfId && lastShelf.books.length > 0) {
    data.shelf_add(bookshelfId);
  }

  // Автодобавление шкафа, если книга попала в последний шкаф
  const lastBookshelf = bookshelves[bookshelves.length - 1];
  if (
    lastBookshelf &&
    lastBookshelf.id === bookshelfId &&
    lastBookshelf.shelves.some((sh) => sh.books.length > 0)
  ) {
    data.bookshelf_add();
  }
};

/** Дублировать книгу (копия встаёт сразу после оригинала) + закрыть меню. */
export const duplicateBook = (bookshelfId: string, shelfId: string, bookId: string) => {
  if (!bookId) return;

  const data = useLibraryData.getState();
  data.book_duplicate(bookshelfId, shelfId, bookId);

  // Защитные проверки авто-расширения — идентичны addBook.
  // По инварианту копия не может попасть на последнюю (пустую) полку,
  // но если инвариант нарушен — самовосстановимся.
  const bookshelves = useLibraryData.getState().bookshelves;
  const shelves = bookshelves.find((b) => b.id === bookshelfId)?.shelves ?? [];
  const lastShelf = shelves[shelves.length - 1];
  if (lastShelf && lastShelf.id === shelfId && lastShelf.books.length > 0) {
    data.shelf_add(bookshelfId);
  }
  const lastBookshelf = bookshelves[bookshelves.length - 1];
  if (
    lastBookshelf &&
    lastBookshelf.id === bookshelfId &&
    lastBookshelf.shelves.some((sh) => sh.books.length > 0)
  ) {
    data.bookshelf_add();
  }

  // Закрыть popup-меню
  useLibraryState.getState().closeMenu();
};

/** Удалить книгу и подчистить хвостовые пустые полки/шкафы (мин. 3). */
export const removeBook = (bookshelfId: string, shelfId: string, bookId: string) => {
  const data = useLibraryData.getState();
  data.book_remove(bookshelfId, shelfId, bookId);

  data.shelves_trimTrailing(bookshelfId);
  data.bookshelves_trimTrailing();
};

/** Переместить книгу в конец указанной полки (возможно — в другой шкаф). */
export const moveBook = (from: BookTarget, to: ShelfTarget) => {
  if (!from.bookId) return;

  const data = useLibraryData.getState();
  const sourceShelf = data.bookshelves
    .find((b) => b.id === from.bookshelfId)
    ?.shelves.find((s) => s.id === from.shelfId);
  const book = sourceShelf?.books.find((bk) => bk.id === from.bookId);
  if (!book) {
    useLibraryState.getState().cancelMove();
    return;
  }

  // Удаляем из источника
  data.book_remove(from.bookshelfId, from.shelfId, from.bookId);

  // Добавляем в цель (в конец полки), сохраняя id
  data.book_add(to.bookshelfId, to.shelfId, {
    id: book.id,
    title: book.title,
    color: book.color,
    textColor: book.textColor,
    createdAt: book.createdAt,
  });

  // Автодобавление полки/шкафа, если книга попала в последнюю полку/шкаф цели
  const bookshelves = useLibraryData.getState().bookshelves;
  const targetShelves = bookshelves.find((b) => b.id === to.bookshelfId)?.shelves ?? [];
  const lastTargetShelf = targetShelves[targetShelves.length - 1];
  if (lastTargetShelf && lastTargetShelf.id === to.shelfId && lastTargetShelf.books.length > 0) {
    data.shelf_add(to.bookshelfId);
  }
  const lastTargetBookshelf = bookshelves[bookshelves.length - 1];
  if (
    lastTargetBookshelf &&
    lastTargetBookshelf.id === to.bookshelfId &&
    lastTargetBookshelf.shelves.some((sh) => sh.books.length > 0)
  ) {
    data.bookshelf_add();
  }

  // Подчистка хвостов
  data.shelves_trimTrailing(from.bookshelfId);
  if (to.bookshelfId !== from.bookshelfId) {
    data.shelves_trimTrailing(to.bookshelfId);
  }
  data.bookshelves_trimTrailing();

  // Сброс режима перемещения
  useLibraryState.getState().cancelMove();
};

/** Сменить название полки и закрыть dropdown. */
export const renameShelf = (bookshelfId: string, shelfId: string, titleKey: ShelfTitleKey) => {
  useLibraryData.getState().shelf_rename(bookshelfId, shelfId, titleKey);
  useLibraryState.getState().closeShelfTitle();
};

/** Сменить название шкафа (дисциплину) и закрыть dropdown. */
export const renameBookshelf = (bookshelfId: string, titleKey: DisciplineKey) => {
  useLibraryData.getState().bookshelf_rename(bookshelfId, titleKey);
  useLibraryState.getState().closeBookshelfTitle();
};