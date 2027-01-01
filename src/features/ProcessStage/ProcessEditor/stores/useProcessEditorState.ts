// ============================================================================
// useProcessEditorState.ts — Zustand-стор UI-состояния редактора
// ============================================================================

import { create } from "zustand";
import type {
  SaveStatus,
  SelectedNode,
  ValidationError,
} from "../types/types";

/** Стор UI-состояния. */
interface StateState {
  selectedNode: SelectedNode;          // Выбранный узел (null — ничего)
  saveStatus: SaveStatus;              // Статус сохранения
  validationErrors: ValidationError[]; // Ошибки последней валидации
  lastFileName: string | null;         // Имя сохранённого файла (для показа)

  setSelectedNode: (n: SelectedNode) => void;
  setSaveStatus: (s: SaveStatus) => void;
  setValidationErrors: (e: ValidationError[]) => void;
  setLastFileName: (f: string | null) => void;

  /** Сброс статусов (например, после правки) */
  resetStatus: () => void;
}

export const useProcessEditorState = create<StateState>((set) => ({
  selectedNode: { kind: "process" },
  saveStatus: "idle",
  validationErrors: [],
  lastFileName: null,

  setSelectedNode: (selectedNode) => set({ selectedNode }),
  setSaveStatus: (saveStatus) => set({ saveStatus }),
  setValidationErrors: (validationErrors) => set({ validationErrors }),
  setLastFileName: (lastFileName) => set({ lastFileName }),

  resetStatus: () => set({ saveStatus: "idle", validationErrors: [] }),
}));