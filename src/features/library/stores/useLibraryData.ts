"use client";

// Данные библиотеки: шкафы, полки, книги. Без персиста — хранение в памяти.
// Начальное состояние пустое; данные грузятся через _loadInitial (см. index.tsx).
// Инвариант после загрузки/мутаций: в конце шкафа всегда одна пустая полка,
// в конце массива шкафов всегда один пустой шкаф, минимум 3 полки / 3 шкафа.

import { create } from "zustand";
import type {
  BookshelfData,
  BookData,
  ShelfData,
  ShelfTitleKey,
  DisciplineKey,
} from "../types";
import { createEmptyBookshelf, createEmptyShelf } from "../utils";

// ─── Нормализация при загрузке ──────────────────────────────────────────────

// Дополняет список полок так, чтобы после последней непустой полки была
// ещё одна пустая (и всего минимум 3). Ничего не удаляет — только добавляет.
const normalizeShelves = (shelves: ShelfData[]): ShelfData[] => {
  let lastWithBooks = -1;
  for (let i = shelves.length - 1; i >= 0; i--) {
    if (shelves[i].books.length > 0) {
      lastWithBooks = i;
      break;
    }
  }
  const targetCount = Math.max(3, lastWithBooks + 2);
  if (shelves.length >= targetCount) return shelves;
  const extra = targetCount - shelves.length;
  const additions = Array.from({ length: extra }, () => createEmptyShelf());
  return [...shelves, ...additions];
};

// Дополняет список шкафов: каждый шкаф нормализуется по полкам, затем массив
// дополняется пустыми шкафами — один пустой после последнего непустого, минимум 3.
const normalizeBookshelves = (bookshelves: BookshelfData[]): BookshelfData[] => {
  const normalized = bookshelves.map((b) => ({
    ...b,
    shelves: normalizeShelves(b.shelves),
  }));

  let lastWithBooks = -1;
  for (let i = normalized.length - 1; i >= 0; i--) {
    if (normalized[i].shelves.some((sh) => sh.books.length > 0)) {
      lastWithBooks = i;
      break;
    }
  }
  const targetCount = Math.max(3, lastWithBooks + 2);
  if (normalized.length >= targetCount) return normalized;
  const extra = targetCount - normalized.length;
  const additions = Array.from({ length: extra }, () => createEmptyBookshelf("electric"));
  return [...normalized, ...additions];
};

// ─── Стор ───────────────────────────────────────────────────────────────────

interface LibraryDataState {
  bookshelves: BookshelfData[];                                                       // Все шкафы
  _initialized: boolean;                                                              // Флаг: исходные данные уже загружены

  _loadInitial: (data: BookshelfData[]) => void;                                      // Загрузить исходные данные (нормализует инвариант)

  bookshelf_add: (titleKey?: DisciplineKey) => void;                                  // Добавить шкаф
  bookshelf_rename: (id: string, titleKey: DisciplineKey) => void;                    // Переименовать шкаф
  bookshelves_trimTrailing: () => void;                                               // Убрать хвостовые пустые шкафы (мин. 3)

  shelf_add: (bookshelfId: string) => void;                                           // Добавить полку
  shelf_rename: (bookshelfId: string, shelfId: string, titleKey: ShelfTitleKey) => void; // Сменить название полки
  shelf_toggleCollapse: (bookshelfId: string, shelfId: string) => void;               // Свернуть/развернуть
  shelves_trimTrailing: (bookshelfId: string) => void;                                // Убрать хвостовые пустые полки в шкафу (мин. 3)

  book_add: (bookshelfId: string, shelfId: string, book: Omit<BookData, "id"> & { id?: string }) => void; // Добавить книгу
  book_duplicate: (bookshelfId: string, shelfId: string, bookId: string) => void;     // Дублировать книгу (вставка после оригинала)
  book_update: (bookshelfId: string, shelfId: string, bookId: string, patch: Partial<BookData>) => void; // Обновить
  book_remove: (bookshelfId: string, shelfId: string, bookId: string) => void;        // Удалить
}

export const useLibraryData = create<LibraryDataState>((set) => ({
  // Изначально пусто — данные придут через _loadInitial (mockData пока нет API)
  bookshelves: [],
  _initialized: false,

  _loadInitial: (data) =>
    set({
      bookshelves: normalizeBookshelves(data),
      _initialized: true,
    }),

  bookshelf_add: (titleKey = "electric") =>
    set((s) => ({ bookshelves: [...s.bookshelves, createEmptyBookshelf(titleKey)] })),

  bookshelf_rename: (id, titleKey) =>
    set((s) => ({
      bookshelves: s.bookshelves.map((b) => (b.id === id ? { ...b, titleKey } : b)),
    })),

  bookshelves_trimTrailing: () =>
    set((s) => {
      // Ищем последний шкаф с книгами
      let lastWithBooks = -1;
      for (let i = s.bookshelves.length - 1; i >= 0; i--) {
        if (s.bookshelves[i].shelves.some((sh) => sh.books.length > 0)) {
          lastWithBooks = i;
          break;
        }
      }
      // Оставляем шкафы до lastWithBooks + один пустой правее, но не меньше 3
      const keepCount = Math.max(3, lastWithBooks + 2);
      const finalKeep = Math.min(s.bookshelves.length, keepCount);
      if (finalKeep === s.bookshelves.length) return s;
      return { bookshelves: s.bookshelves.slice(0, finalKeep) };
    }),

  shelf_add: (bookshelfId) =>
    set((s) => ({
      bookshelves: s.bookshelves.map((b) =>
        b.id === bookshelfId ? { ...b, shelves: [...b.shelves, createEmptyShelf()] } : b,
      ),
    })),

  shelf_rename: (bookshelfId, shelfId, titleKey) =>
    set((s) => ({
      bookshelves: s.bookshelves.map((b) =>
        b.id === bookshelfId
          ? {
              ...b,
              shelves: b.shelves.map((sh) =>
                sh.id === shelfId ? { ...sh, titleKey } : sh,
              ),
            }
          : b,
      ),
    })),

  shelf_toggleCollapse: (bookshelfId, shelfId) =>
    set((s) => ({
      bookshelves: s.bookshelves.map((b) =>
        b.id === bookshelfId
          ? {
              ...b,
              shelves: b.shelves.map((sh) =>
                sh.id === shelfId ? { ...sh, collapsed: !sh.collapsed } : sh,
              ),
            }
          : b,
      ),
    })),

  shelves_trimTrailing: (bookshelfId) =>
    set((s) => ({
      bookshelves: s.bookshelves.map((b) => {
        if (b.id !== bookshelfId) return b;
        // Ищем последнюю полку с книгами
        let lastWithBooks = -1;
        for (let i = b.shelves.length - 1; i >= 0; i--) {
          if (b.shelves[i].books.length > 0) {
            lastWithBooks = i;
            break;
          }
        }
        // Оставляем полки до lastWithBooks + одна пустая ниже, но не меньше 3
        const keepCount = Math.max(3, lastWithBooks + 2);
        const finalKeep = Math.min(b.shelves.length, keepCount);
        if (finalKeep === b.shelves.length) return b;
        return { ...b, shelves: b.shelves.slice(0, finalKeep) };
      }),
    })),

  book_add: (bookshelfId, shelfId, book) =>
    set((s) => ({
      bookshelves: s.bookshelves.map((b) =>
        b.id === bookshelfId
          ? {
              ...b,
              shelves: b.shelves.map((sh) =>
                sh.id === shelfId
                  ? {
                      ...sh,
                      books: [
                        ...sh.books,
                        {
                          ...book,
                          id: book.id ?? `book_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
                        },
                      ],
                    }
                  : sh,
              ),
            }
          : b,
      ),
    })),

  book_duplicate: (bookshelfId, shelfId, bookId) =>
    set((s) => ({
      bookshelves: s.bookshelves.map((b) =>
        b.id === bookshelfId
          ? {
              ...b,
              shelves: b.shelves.map((sh) => {
                if (sh.id !== shelfId) return sh;
                const idx = sh.books.findIndex((bk) => bk.id === bookId);
                if (idx === -1) return sh;

                const original = sh.books[idx];
                const copy: BookData = {
                  ...original,
                  id: `book_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
                  title: `${original.title} -v2`,
                };
                // Вставляем копию сразу после оригинала
                const next = [...sh.books];
                next.splice(idx + 1, 0, copy);
                return { ...sh, books: next };
              }),
            }
          : b,
      ),
    })),

  book_update: (bookshelfId, shelfId, bookId, patch) =>
    set((s) => ({
      bookshelves: s.bookshelves.map((b) =>
        b.id === bookshelfId
          ? {
              ...b,
              shelves: b.shelves.map((sh) =>
                sh.id === shelfId
                  ? {
                      ...sh,
                      books: sh.books.map((bk) =>
                        bk.id === bookId ? { ...bk, ...patch } : bk,
                      ),
                    }
                  : sh,
              ),
            }
          : b,
      ),
    })),

  book_remove: (bookshelfId, shelfId, bookId) =>
    set((s) => ({
      bookshelves: s.bookshelves.map((b) =>
        b.id === bookshelfId
          ? {
              ...b,
              shelves: b.shelves.map((sh) =>
                sh.id === shelfId
                  ? { ...sh, books: sh.books.filter((bk) => bk.id !== bookId) }
                  : sh,
              ),
            }
          : b,
      ),
    })),
}));