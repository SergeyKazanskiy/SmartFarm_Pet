import type { SlideTransitionConfig } from "../../types/models";
import { useProjectCreationData } from "../useProjectCreationData";
import { useProjectCreationState } from "../useProjectCreationState";
import { clearAutoplayTimer, scheduleAutoplay } from "../../utils/timers";
import { goToStep } from "./navigation.actions";

/** Переключает автоплей на уровне 2. */
export function toggleAutoplay(): void {
  const state = useProjectCreationState.getState();
  const nextEnabled = !state.autoplayEnabled;
  state.patchState({ autoplayEnabled: nextEnabled });

  if (!nextEnabled) {
    clearAutoplayTimer();
    return;
  }
  scheduleNextAutoplayTick();
}

/** Планирует следующий шаг автоплея (зацикливает на начало после последнего слайда). */
export function scheduleNextAutoplayTick(): void {
  const state = useProjectCreationState.getState();
  if (!state.autoplayEnabled || state.currentLevel !== 2 || !state.activeRoleId) {
    clearAutoplayTimer();
    return;
  }

  const intervalMs = useProjectCreationData.getState().autoplayIntervalMs;
  scheduleAutoplay(() => {
    const current = useProjectCreationState.getState();
    if (!current.autoplayEnabled || current.currentLevel !== 2 || !current.activeRoleId) return;

    const slides = useProjectCreationData.getState().slidesByRole[current.activeRoleId] ?? [];
    if (slides.length <= 1) return;

    const nextIdx = (current.activeStepIndex + 1) % slides.length;
    if (current.phase === "idle") {
      goToStep(nextIdx);
    }
    scheduleNextAutoplayTick();
  }, intervalMs);
}

/** Обновляет настройки перехода между слайдами (fade | slide | zoom, длительность, easing). */
export function updateTransitionConfig(patch: Partial<SlideTransitionConfig>): void {
  useProjectCreationData.getState().setTransitionConfig(patch);
}