"use client";

// Данные фичи «Макросы» (без персиста).

import { create } from "zustand";
import type { MacroBookData, MacroIndent, MacroShelfData, PickerCatalogData } from "../types";
import { cloneBookForMacro } from "../utils";

interface MacrosDataState {
  macros: MacroShelfData[]; // Список шагов-макросов
  catalog: PickerCatalogData; // Каталог для правого шкафа-пикера
  _initialized: boolean; // Флаг первичной загрузки

  _loadInitial: (macros: MacroShelfData[], catalog: PickerCatalogData) => void; // Загрузка моков
  macro_toggleCollapse: (macroId: string) => void; // Свернуть/развернуть макрос
  macro_toggleTypePanel: (macroId: string) => void; // Открыть/скрыть панель type: (60px)
  macro_setIndent: (macroId: string, indent: MacroIndent) => void; // Задать сдвиг 0/1
  book_addClone: (macroId: string, book: MacroBookData) => void; // Добавить копию книги
  book_replace: (macroId: string, oldBookId: string, book: MacroBookData) => void; // Заменить книгу
  book_remove: (macroId: string, bookId: string) => void; // Удалить книгу
  book_move: (fromMacroId: string, bookId: string, toMacroId: string) => void; // Переместить книгу
}

export const useMacrosData = create<MacrosDataState>((set) => ({
  macros: [],
  catalog: { shelfId: "picker_shelf", shelfTitle: "Учебники", books: [] },
  _initialized: false,

  _loadInitial: (macros, catalog) => set({ macros, catalog, _initialized: true }),

  macro_toggleCollapse: (macroId) =>
    set((s) => ({
      macros: s.macros.map((m) => (m.id === macroId ? { ...m, collapsed: !m.collapsed } : m)),
    })),

  macro_toggleTypePanel: (macroId) =>
    set((s) => ({
      macros: s.macros.map((m) =>
        m.id === macroId ? { ...m, typePanelOpen: !m.typePanelOpen } : m,
      ),
    })),

  macro_setIndent: (macroId, indent) =>
    set((s) => ({
      macros: s.macros.map((m) => (m.id === macroId ? { ...m, indent } : m)),
    })),

  book_addClone: (macroId, book) =>
    set((s) => ({
      macros: s.macros.map((m) =>
        m.id === macroId ? { ...m, books: [...m.books, cloneBookForMacro(book)] } : m,
      ),
    })),

  book_replace: (macroId, oldBookId, book) =>
    set((s) => ({
      macros: s.macros.map((m) =>
        m.id === macroId
          ? {
              ...m,
              books: m.books.map((b) =>
                b.id === oldBookId ? { ...cloneBookForMacro(book), id: oldBookId } : b,
              ),
            }
          : m,
      ),
    })),

  book_remove: (macroId, bookId) =>
    set((s) => ({
      macros: s.macros.map((m) =>
        m.id === macroId ? { ...m, books: m.books.filter((b) => b.id !== bookId) } : m,
      ),
    })),

  book_move: (fromMacroId, bookId, toMacroId) =>
    set((s) => {
      const fromMacro = s.macros.find((m) => m.id === fromMacroId);
      const book = fromMacro?.books.find((b) => b.id === bookId);
      if (!book) return s;

      return {
        macros: s.macros.map((m) => {
          if (m.id === fromMacroId && fromMacroId === toMacroId) return m;
          if (m.id === fromMacroId) {
            return { ...m, books: m.books.filter((b) => b.id !== bookId) };
          }
          if (m.id === toMacroId) {
            return { ...m, books: [...m.books, book] };
          }
          return m;
        }),
      };
    }),
}));