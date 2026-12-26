/* Хранилище состояния машины переходов уровней (без персиста) */

import { create } from "zustand";
import type {
  OriginRect,
  TransitionDirection,
  TransitionPhase,
  WorkpiecesLevel,
} from "../types";

interface WorkpiecesUIState {
  currentLevel: WorkpiecesLevel; // Активный уровень на верхнем слое
  incomingLevel: WorkpiecesLevel | null; // Готовящийся уровень под текущим слоем
  selectedCategoryId: string | null; // Выбранная категория для 2-го уровня
  selectedTypeId: string | null; // Выбранный тип продукта (задел под 3-й уровень)
  phase: TransitionPhase; // Текущая фаза машины состояний
  direction: TransitionDirection; // Направление перехода (вперёд / назад)
  originRect: OriginRect | null; // Геометрия выбранной ячейки для морфинга
  setPatch: (patch: Partial<WorkpiecesUIState>) => void; // Атомарное обновление среза состояния
  reset: () => void; // Сброс к начальному состоянию 1-го уровня
}

const initialState = {
  currentLevel: 1 as WorkpiecesLevel,
  incomingLevel: null as WorkpiecesLevel | null,
  selectedCategoryId: null as string | null,
  selectedTypeId: null as string | null,
  phase: "idle" as TransitionPhase,
  direction: "forward" as TransitionDirection,
  originRect: null as OriginRect | null,
};

export const useWorkpiecesState = create<WorkpiecesUIState>((set) => ({
  ...initialState,
  setPatch: (patch) => set((state) => ({ ...state, ...patch })),
  reset: () => set(initialState),
}));