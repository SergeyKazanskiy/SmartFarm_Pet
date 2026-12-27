import { create } from "zustand";
import type { CreationStepSlide, SlideTransitionConfig } from "../types/models";
import { DEFAULT_TRANSITION_CONFIG } from "../types/constants";
import type { RoleId } from "../types/types";

/** Хранилище данных фичи ProjectCreation (без persist). */

interface ProjectCreationDataState {
  slidesByRole: Partial<Record<RoleId, CreationStepSlide[]>>; // Сценарии слайдов по ролям
  transitionConfig: SlideTransitionConfig; // Конфиг переходов уровня 2
  autoplayIntervalMs: number; // Интервал автоплея в мс
  initialized: boolean; // Флаг первичной инициализации данных
  setSlidesByRole: (slidesByRole: Partial<Record<RoleId, CreationStepSlide[]>>) => void; // Запись словаря слайдов
  setTransitionConfig: (patch: Partial<SlideTransitionConfig>) => void; // Обновление конфига переходов
  setAutoplayIntervalMs: (intervalMs: number) => void; // Обновление интервала автоплея
}

export const useProjectCreationData = create<ProjectCreationDataState>((set) => ({
  slidesByRole: {}, // Пусто до моков или пропсов
  transitionConfig: DEFAULT_TRANSITION_CONFIG, // Конфиг по умолчанию
  autoplayIntervalMs: 4500, // 4.5 сек между слайдами
  initialized: false, // Ещё не инициализировано
  setSlidesByRole: (slidesByRole) => set({ slidesByRole, initialized: true }),
  setTransitionConfig: (patch) =>
    set((s) => ({ transitionConfig: { ...s.transitionConfig, ...patch } })),
  setAutoplayIntervalMs: (autoplayIntervalMs) => set({ autoplayIntervalMs }),
}));