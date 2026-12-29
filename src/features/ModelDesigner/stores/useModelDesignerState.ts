"use client";

import { create } from "zustand";
import type {
  ClipboardItem,
  DesignerMode,
  MenuAnchor,
  MenuTarget,
  RenameTarget,
  SelectionTarget,
} from "../types/types";

/**
 * Стор UI-состояния ModelDesigner (без persist).
 */

interface ModelDesignerUIState {
  mode: DesignerMode; // Текущий режим (edit | view)
  selection: SelectionTarget; // Выбранная таблица или поле
  menuTarget: MenuTarget | null; // Цель открытого popup-меню
  menuAnchor: MenuAnchor | null; // Координаты popup-меню
  renameTarget: RenameTarget; // Активное inline-переименование
  clipboard: ClipboardItem | null; // Вырезанная таблица для вставки
  setMode: (mode: DesignerMode) => void; // Переключить режим
  setSelection: (selection: SelectionTarget) => void; // Выбрать таблицу/поле
  openMenu: (target: MenuTarget, anchor: MenuAnchor) => void; // Открыть popup-меню
  closeMenu: () => void; // Закрыть popup-меню
  startRename: (target: MenuTarget) => void; // Начать переименование
  stopRename: () => void; // Завершить переименование
  setClipboard: (item: ClipboardItem | null) => void; // Положить/сбросить буфер обмена
}

export const useModelDesignerState = create<ModelDesignerUIState>((set) => ({
  mode: "edit",
  selection: null,
  menuTarget: null,
  menuAnchor: null,
  renameTarget: null,
  clipboard: null,
  setMode: (mode) =>
    set({
      mode,
      menuTarget: null,
      menuAnchor: null,
      renameTarget: null,
      clipboard: null,
    }),
  setSelection: (selection) => set({ selection }),
  openMenu: (menuTarget, menuAnchor) => set({ menuTarget, menuAnchor }),
  closeMenu: () => set({ menuTarget: null, menuAnchor: null }),
  startRename: (renameTarget) => set({ renameTarget, menuTarget: null, menuAnchor: null }),
  stopRename: () => set({ renameTarget: null }),
  setClipboard: (clipboard) => set({ clipboard, menuTarget: null, menuAnchor: null }),
}));