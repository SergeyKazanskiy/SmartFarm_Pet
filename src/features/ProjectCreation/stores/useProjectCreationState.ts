import { create } from "zustand";
import type {
  NavDirection,
  OriginRect,
  ProjectCreationLevel,
  RoleId,
  SpriteModalActionId,
  TransitionPhase,
} from "../types/types";

/** Хранилище UI-состояний и машины переходов фичи ProjectCreation (без persist). */

interface ProjectCreationState {
  currentLevel: ProjectCreationLevel; // Текущий уровень (1 или 2)
  activeRoleId: RoleId | null; // Роль, по которой выполнен вход на уровень 2
  activeStepIndex: number; // Индекс текущего слайда на уровне 2
  phase: TransitionPhase; // Фаза анимации перехода
  direction: NavDirection; // Направление перехода
  originRect: OriginRect | null; // Координаты клика для zoom
  autoplayEnabled: boolean; // Включён ли автоплей на уровне 2
  modalActionId: SpriteModalActionId | null; // Активное действие заглушки модального окна
  modalOriginRect: OriginRect | null; // Координаты кнопки, открывшей модалку
  patchState: (patch: Partial<ProjectCreationState>) => void; // Точечное обновление состояния
  resetState: () => void; // Полный сброс состояния
}

const INITIAL_STATE = {
  currentLevel: 1 as ProjectCreationLevel, // Старт с уровня 1
  activeRoleId: null as RoleId | null, // Роль не выбрана
  activeStepIndex: 0, // Первый слайд
  phase: "idle" as TransitionPhase, // Анимация не идёт
  direction: "forward" as NavDirection, // Направление вперёд
  originRect: null as OriginRect | null, // Координаты zoom отсутствуют
  autoplayEnabled: false, // Автоплей выключен по умолчанию
  modalActionId: null as SpriteModalActionId | null, // Модалка закрыта
  modalOriginRect: null as OriginRect | null, // Координаты модалки отсутствуют
};

export const useProjectCreationState = create<ProjectCreationState>((set) => ({
  ...INITIAL_STATE,
  patchState: (patch) => set(patch),
  resetState: () => set({ ...INITIAL_STATE }),
}));