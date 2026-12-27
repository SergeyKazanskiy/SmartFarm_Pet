import type { OriginRect, RoleId, SpriteModalActionId } from "../../types/types";
import { ZOOM_EXIT_DURATION_MS, ZOOM_RETURN_DURATION_MS } from "../../types/constants";
import { useProjectCreationData } from "../useProjectCreationData";
import { useProjectCreationState } from "../useProjectCreationState";
import { clearAutoplayTimer, prefersReducedMotion, scheduleTransition } from "../../utils/timers";

/** Переход с уровня 1 на уровень 2 по клику на роль с zoom в точку клика. */
export function selectRoleForCreation(roleId: RoleId, origin: OriginRect): void {
  const state = useProjectCreationState.getState();
  if (state.phase !== "idle") return;

  clearAutoplayTimer();
  const duration = prefersReducedMotion() ? 0 : ZOOM_EXIT_DURATION_MS;

  state.patchState({
    activeRoleId: roleId,
    activeStepIndex: 0,
    originRect: origin,
    direction: "forward",
    phase: "exiting",
    modalActionId: null,
  });

  scheduleTransition(() => {
    useProjectCreationState.getState().patchState({
      currentLevel: 2,
      phase: "entering",
    });
    scheduleTransition(() => {
      useProjectCreationState.getState().patchState({ phase: "idle" });
    }, duration > 0 ? 120 : 0);
  }, duration);
}

/** Возврат с уровня 2 на уровень 1 без белых вспышек и полос. */
export function goBackToLevel1(): void {
  const state = useProjectCreationState.getState();
  if (state.phase !== "idle" || state.currentLevel !== 2) return;

  clearAutoplayTimer();
  const duration = prefersReducedMotion() ? 0 : ZOOM_RETURN_DURATION_MS;

  state.patchState({
    autoplayEnabled: false,
    direction: "backward",
    phase: "exiting",
  });

  scheduleTransition(() => {
    useProjectCreationState.getState().patchState({
      currentLevel: 1,
      phase: "entering",
    });
    scheduleTransition(() => {
      useProjectCreationState.getState().patchState({ phase: "idle" });
    }, duration > 0 ? 120 : 0);
  }, duration);
}

/** Переход на конкретный шаг уровня 2 с блокировкой на время анимации. */
export function goToStep(targetIndex: number): void {
  const state = useProjectCreationState.getState();
  if (state.phase !== "idle" || state.currentLevel !== 2 || !state.activeRoleId) return;

  const slides = useProjectCreationData.getState().slidesByRole[state.activeRoleId] ?? [];
  if (slides.length === 0) return;

  const clamped = Math.max(0, Math.min(slides.length - 1, targetIndex));
  if (clamped === state.activeStepIndex) return;

  const direction = clamped > state.activeStepIndex ? "forward" : "backward";
  const { durationMs } = useProjectCreationData.getState().transitionConfig;
  const duration = prefersReducedMotion() ? 0 : durationMs;

  state.patchState({ direction, phase: "exiting" });

  scheduleTransition(() => {
    useProjectCreationState.getState().patchState({
      activeStepIndex: clamped,
      phase: "entering",
    });
    scheduleTransition(() => {
      useProjectCreationState.getState().patchState({ phase: "idle" });
    }, duration > 0 ? 80 : 0);
  }, duration);
}

/** Следующий шаг уровня 2. */
export function nextStep(): void {
  const { activeStepIndex, activeRoleId } = useProjectCreationState.getState();
  if (!activeRoleId) return;
  const total = (useProjectCreationData.getState().slidesByRole[activeRoleId] ?? []).length;
  if (activeStepIndex + 1 < total) goToStep(activeStepIndex + 1);
}

/** Предыдущий шаг уровня 2 (либо возврат на уровень 1 с первого шага). */
export function prevStep(): void {
  const { activeStepIndex } = useProjectCreationState.getState();
  if (activeStepIndex > 0) {
    goToStep(activeStepIndex - 1);
    return;
  }
  goBackToLevel1();
}

/** Открывает заглушку модального окна для элементов уровня 1, не ведущих на уровень 2. */
export function openSpriteModal(actionId: SpriteModalActionId, origin: OriginRect): void {
  const state = useProjectCreationState.getState();
  if (state.phase !== "idle") return;
  state.patchState({ modalActionId: actionId, modalOriginRect: origin });
}

/** Закрывает заглушку модального окна. */
export function closeSpriteModal(): void {
  useProjectCreationState.getState().patchState({ modalActionId: null, modalOriginRect: null });
}