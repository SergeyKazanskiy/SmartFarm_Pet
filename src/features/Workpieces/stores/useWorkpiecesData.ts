/* Хранилище данных каталога (без персиста) */

import { create } from "zustand";
import type { WorkpieceCategory } from "../types";

interface WorkpiecesDataState {
  categories: WorkpieceCategory[]; // Список категорий первого уровня
  initialized: boolean; // Флаг первичной инициализации
  setCategories: (categories: WorkpieceCategory[]) => void; // Загрузка или обновление категорий
}

export const useWorkpiecesData = create<WorkpiecesDataState>((set) => ({
  categories: [],
  initialized: false,
  setCategories: (categories) => set({ categories, initialized: true }),
}));