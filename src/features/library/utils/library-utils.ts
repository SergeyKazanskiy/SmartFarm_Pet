// Чистые утилиты для работы с данными библиотеки.

import type { BookshelfData, ShelfData, ShelfTitleKey, DisciplineKey } from "../types";

/** Генерация уникального ID (упрощённо, для прототипа). */
export const generateId = (prefix: string): string =>
  `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

/** Создать пустую полку. */
export const createEmptyShelf = (titleKey: ShelfTitleKey = "manuals"): ShelfData => ({
  id: generateId("shelf"),
  titleKey,
  collapsed: false,
  books: [],
});

/** Создать пустой шкаф с 3 полками по умолчанию. */
export const createEmptyBookshelf = (titleKey: DisciplineKey = "electric"): BookshelfData => ({
  id: generateId("bookshelf"),
  titleKey,
  shelves: [
    createEmptyShelf("manuals"),
    createEmptyShelf("textbooks"),
    createEmptyShelf("references"),
  ],
});