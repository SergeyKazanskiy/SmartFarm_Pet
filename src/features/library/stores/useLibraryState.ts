"use client";

// UI-состояние библиотеки: цели действий, popup, dropdown, режим перемещения.
// Открытие модалок — через useOverlayStore.openModal, заголовок — из getT().

import { create } from "zustand";
import { useOverlayStore } from "@/stores/useOverlayStore";
import { getT } from "../hooks/useTranslations";
import { BookConstructorModal } from "../components/BookConstructorModal";
import { ConfirmDeleteDialog } from "../components/ConfirmDeleteDialog";

export interface BookTarget {                 // Цель действия над книгой
  bookshelfId: string;                        // Шкаф
  shelfId: string;                            // Полка
  bookId?: string;                            // Книга (для view/edit/delete/move-source)
}

export interface ShelfTarget {                // Цель действия над полкой
  bookshelfId: string;                        // Шкаф
  shelfId: string;                            // Полка
}

export interface MenuAnchor {                 // Координаты якоря popup-меню (viewport-relative)
  x: number;                                  // left в px
  y: number;                                  // top в px
}

interface LibraryState {
  constructorMode: "create" | "view" | "edit"; // Режим конструктора
  constructorTarget?: BookTarget;             // Цель конструктора (undefined = не открыт)

  menuTarget?: BookTarget;                    // Открытое popup-меню книги (данные)
  menuAnchor?: MenuAnchor;                    // Позиция popup-меню
  confirmTarget?: BookTarget;                 // Данные для ConfirmDeleteDialog
  shelfTitleTarget?: ShelfTarget;             // Открытый dropdown названия полки
  bookshelfTitleTarget?: string;              // ID шкафа, у которого открыт dropdown названия

  movingBook?: BookTarget;                    // Книга в режиме перемещения

  openConstructor: (mode: "create" | "view" | "edit", target: BookTarget) => void; // Открыть конструктор
  openMenu: (target: BookTarget, anchor: MenuAnchor) => void; // Открыть меню книги в точке anchor
  closeMenu: () => void;                      // Закрыть меню
  openConfirm: (target: BookTarget) => void;  // Открыть подтверждение удаления
  openShelfTitle: (target: ShelfTarget) => void; // Открыть dropdown названия полки
  closeShelfTitle: () => void;                // Закрыть dropdown названия полки
  openBookshelfTitle: (bookshelfId: string) => void; // Открыть dropdown названия шкафа
  closeBookshelfTitle: () => void;            // Закрыть dropdown названия шкафа
  startMove: (target: BookTarget) => void;    // Начать перемещение книги
  cancelMove: () => void;                     // Отменить перемещение
}

export const useLibraryState = create<LibraryState>((set) => ({
  constructorMode: "create",

  openConstructor: (mode, target) => {
    const { str } = getT();
    const titleKey =
      mode === "create"
        ? "book.constructor.titleCreate"
        : mode === "edit"
          ? "book.constructor.titleEdit"
          : "book.constructor.titleView";

    set({
      constructorMode: mode,
      constructorTarget: target,
      menuTarget: undefined,
      menuAnchor: undefined,
      shelfTitleTarget: undefined,
      bookshelfTitleTarget: undefined,
    });

    useOverlayStore.getState().openModal(BookConstructorModal, {
      size: "md",
      title: str(titleKey) ?? "Книга",
    });
  },

  openMenu: (target, anchor) =>
    set({
      menuTarget: target,
      menuAnchor: anchor,
      shelfTitleTarget: undefined,
      bookshelfTitleTarget: undefined,
    }),
  closeMenu: () => set({ menuTarget: undefined, menuAnchor: undefined }),

  openConfirm: (target) => {
    const { str } = getT();
    set({
      confirmTarget: target,
      menuTarget: undefined,
      menuAnchor: undefined,
      shelfTitleTarget: undefined,
      bookshelfTitleTarget: undefined,
    });
    useOverlayStore.getState().openModal(ConfirmDeleteDialog, {
      size: "sm",
      title: str("confirm.deleteTitle") ?? "Удалить книгу?",
    });
  },

  openShelfTitle: (target) =>
    set({
      shelfTitleTarget: target,
      bookshelfTitleTarget: undefined,
      menuTarget: undefined,
      menuAnchor: undefined,
    }),
  closeShelfTitle: () => set({ shelfTitleTarget: undefined }),

  openBookshelfTitle: (bookshelfId) =>
    set({
      bookshelfTitleTarget: bookshelfId,
      shelfTitleTarget: undefined,
      menuTarget: undefined,
      menuAnchor: undefined,
    }),
  closeBookshelfTitle: () => set({ bookshelfTitleTarget: undefined }),

  startMove: (target) =>
    set({
      movingBook: target,
      menuTarget: undefined,
      menuAnchor: undefined,
      shelfTitleTarget: undefined,
      bookshelfTitleTarget: undefined,
    }),
  cancelMove: () => set({ movingBook: undefined }),
}));