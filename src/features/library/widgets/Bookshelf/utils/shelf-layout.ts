// Чистая логика раскладки книг на полке.

import type { BookData } from "../../../types";

// Размеры книги (px) — должны совпадать с классами Book и BookPlaceholder
export const BOOK_WIDTH = 100;
export const BOOK_HEIGHT = 120;
export const BOOK_GAP = 8;          // gap-2 = 8px
export const SHELF_PADDING = 8;     // p-2

/** Сколько книг помещается в один ряд при данной ширине полки. */
export const booksPerRow = (shelfInnerWidth: number): number => {
  const usable = Math.max(0, shelfInnerWidth - SHELF_PADDING * 2);
  return Math.max(1, Math.floor((usable + BOOK_GAP) / (BOOK_WIDTH + BOOK_GAP)));
};

/** Разбить книги на ряды (используется в тестах/подсчётах; в UI flex-wrap делает это сам). */
export const layoutBooks = (books: BookData[], perRow: number): BookData[][] => {
  if (perRow <= 0) return [];
  const rows: BookData[][] = [];
  for (let i = 0; i < books.length; i += perRow) {
    rows.push(books.slice(i, i + perRow));
  }
  return rows;
};