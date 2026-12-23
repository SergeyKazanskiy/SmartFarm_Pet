"use client";

// UI-состояние фичи «Макросы»: меню, перемещение, выезжающий шкаф-пикер, подтверждение.

import { create } from "zustand";
import type { MacroBookTarget, MenuAnchor, PickerSession } from "../types";

interface MacrosState {
  menuTarget?: MacroBookTarget; // Открытое меню книги
  menuAnchor?: MenuAnchor; // Координаты меню
  movingBook?: MacroBookTarget; // Книга в режиме перемещения
  picker?: PickerSession; // Состояние правого шкафа-пикера
  confirmTarget?: MacroBookTarget; // Цель удаления

  openMenu: (target: MacroBookTarget, anchor: MenuAnchor) => void; // Открыть меню
  closeMenu: () => void; // Закрыть меню
  startMove: (target: MacroBookTarget) => void; // Начать перемещение
  cancelMove: () => void; // Отменить перемещение
  openPickerAdd: (macroId: string) => void; // Открыть пикер в режиме добавления
  openPickerReplace: (macroId: string, bookId: string) => void; // Открыть пикер в режиме замены
  selectPickerBook: (bookId: string) => void; // Выбрать книгу в пикере
  closePicker: () => void; // Закрыть пикер
  openConfirm: (target: MacroBookTarget) => void; // Открыть подтверждение удаления
  closeConfirm: () => void; // Закрыть подтверждение
}

export const useMacrosState = create<MacrosState>((set) => ({
  openMenu: (target, anchor) => set({ menuTarget: target, menuAnchor: anchor }),
  closeMenu: () => set({ menuTarget: undefined, menuAnchor: undefined }),

  startMove: (target) =>
    set({
      movingBook: target,
      menuTarget: undefined,
      menuAnchor: undefined,
      picker: undefined,
    }),
  cancelMove: () => set({ movingBook: undefined }),

  openPickerAdd: (macroId) =>
    set({
      picker: { mode: "add", macroId },
      menuTarget: undefined,
      menuAnchor: undefined,
    }),
  openPickerReplace: (macroId, bookId) =>
    set({
      picker: { mode: "replace", macroId, targetBookId: bookId },
      menuTarget: undefined,
      menuAnchor: undefined,
    }),
  selectPickerBook: (bookId) =>
    set((s) => (s.picker ? { picker: { ...s.picker, selectedBookId: bookId } } : s)),
  closePicker: () => set({ picker: undefined }),

  openConfirm: (target) =>
    set({ confirmTarget: target, menuTarget: undefined, menuAnchor: undefined }),
  closeConfirm: () => set({ confirmTarget: undefined }),
}));