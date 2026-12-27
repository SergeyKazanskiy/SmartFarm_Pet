import type { CreationStepSlide, SlideTransitionConfig } from "../../types/models";
import type { ProjectCreationLevel, RoleId } from "../../types/types";
import { useProjectCreationData } from "../useProjectCreationData";
import { useProjectCreationState } from "../useProjectCreationState";
import { clearAllTimers } from "../../utils/timers";

/** Инициализирует данные фичи из пропсов или моков. */
export function initProjectCreation(params: {
  slidesByRole: Partial<Record<RoleId, CreationStepSlide[]>>; // Сценарии слайдов
  transitionConfig?: Partial<SlideTransitionConfig>; // Переопределение переходов
  autoplayIntervalMs?: number; // Интервал автоплея
  initialLevel?: ProjectCreationLevel; // Начальный уровень
}): void {
  const data = useProjectCreationData.getState();
  data.setSlidesByRole(params.slidesByRole);
  if (params.transitionConfig) data.setTransitionConfig(params.transitionConfig);
  if (params.autoplayIntervalMs) data.setAutoplayIntervalMs(params.autoplayIntervalMs);
  if (params.initialLevel && params.initialLevel !== 1) {
    useProjectCreationState.getState().patchState({ currentLevel: params.initialLevel });
  }
}

/** Очищает таймеры и сбрасывает активные фазы при размонтировании. */
export function disposeProjectCreation(): void {
  clearAllTimers();
  useProjectCreationState.getState().patchState({
    phase: "idle",
    autoplayEnabled: false,
  });
}