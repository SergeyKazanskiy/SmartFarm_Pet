import { create } from "zustand";
import type { DetailViewMode, OriginRect, TransitionDirection, TransitionPhase, WorkpiecesLevel } from "../types";

/**
 * Хранилище состояний
 */ 

export interface WorkpiecesStateStore {
  currentLevel: WorkpiecesLevel; // Текущий уровень
  incomingLevel: WorkpiecesLevel | null; // Следующий уровень
  selectedCategoryId: string | null; // Id выбранной категории
  selectedTypeId: string | null; // Id выбранного типа
  selectedProductId: string | null; // Id выбранного продукта
  detailViewMode: DetailViewMode; // 2d/3d режим просмотра продукта
  originRect: OriginRect | null;
  phase: TransitionPhase; // Текущая фаза анимации
  direction: TransitionDirection; // Текущее направление для анимации

  setPatch: (patch: Partial<Omit<WorkpiecesStateStore, "setPatch" | "reset">>) => void;
  reset: () => void;
}

const initialState = {
  currentLevel: 1 as WorkpiecesLevel,
  incomingLevel: null as WorkpiecesLevel | null,
  selectedCategoryId: null as string | null,
  selectedTypeId: null as string | null,
  selectedProductId: null as string | null,
  detailViewMode: "2d" as DetailViewMode,
  originRect: null as OriginRect | null,
  phase: "idle" as TransitionPhase,
  direction: "forward" as TransitionDirection,
};

export const useWorkpiecesState = create<WorkpiecesStateStore>((set) => ({
  ...initialState,
  
  setPatch: (patch) => set((state) => ({ ...state, ...patch })),
  reset: () => set(initialState),
}));