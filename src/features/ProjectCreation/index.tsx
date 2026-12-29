"use client";

import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import type { ProjectCreationProps } from "./types/models";
import { useProjectCreationData } from "./stores/useProjectCreationData";
import { useProjectCreationState } from "./stores/useProjectCreationState";
import {
  closeSpriteModal,
  disposeProjectCreation,
  goBackToLevel1,
  goToStep,
  initProjectCreation,
  nextStep,
  openSpriteModal,
  prevStep,
  scheduleNextAutoplayTick,
  selectRoleForCreation,
  toggleAutoplay,
  updateTransitionConfig,
} from "./stores/actions";
import { MOCK_SLIDES_BY_ROLE } from "./tests/mockData";
import { SpriteActionModal } from "./components/SpriteActionModal";
import { Level1SpriteSelectView } from "./views/Level1SpriteSelectView";
import { Level2SlideDeckView } from "./views/Level2SlideDeckView";
import { prefersReducedMotion } from "./utils/timers";

export { useProjectCreationData } from "./stores/useProjectCreationData";
export { useProjectCreationState } from "./stores/useProjectCreationState";
export type {
  CreationStepSlide,
  ProjectCreationProps,
  SlideLayerItem,
  SlideTransitionConfig,
} from "./types/models";
export type {
  DocId,
  NavDirection,
  OperationId,
  OriginRect,
  ProjectCreationLevel,
  RoleId,
  SlideTransitionKind,
  SpriteModalActionId,
  StageId,
  TransitionPhase,
} from "./types/types";

/**
 * Публичный API и оркестратор фичи ProjectCreation (машина состояний 1 <-> 2).
 */

export function ProjectCreation({ className, clientImageSrc, initialLevel, slidesByRole, transitionConfig, autoplayIntervalMs, onRoleSelect }: ProjectCreationProps) {
  const storedSlidesByRole = useProjectCreationData((s) => s.slidesByRole);
  const initialized = useProjectCreationData((s) => s.initialized);
  const storedTransitionConfig = useProjectCreationData((s) => s.transitionConfig);

  const currentLevel = useProjectCreationState((s) => s.currentLevel);
  const activeRoleId = useProjectCreationState((s) => s.activeRoleId);
  const activeStepIndex = useProjectCreationState((s) => s.activeStepIndex);
  const phase = useProjectCreationState((s) => s.phase);
  const direction = useProjectCreationState((s) => s.direction);
  const originRect = useProjectCreationState((s) => s.originRect);
  const autoplayEnabled = useProjectCreationState((s) => s.autoplayEnabled);
  const modalActionId = useProjectCreationState((s) => s.modalActionId);
  const modalOriginRect = useProjectCreationState((s) => s.modalOriginRect);

  const [reducedMotion, setReducedMotion] = useState(false);

  // Синхронизация prefers-reduced-motion без лишних ререндеров
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Первичная инициализация данных (пропсы или моки)
  useEffect(() => {
    if (slidesByRole) {
      initProjectCreation({ slidesByRole, transitionConfig, autoplayIntervalMs, initialLevel });
    } else if (!initialized) {
      initProjectCreation({
        slidesByRole: MOCK_SLIDES_BY_ROLE,
        transitionConfig,
        autoplayIntervalMs,
        initialLevel,
      });
    }
  }, [slidesByRole, initialized, transitionConfig, autoplayIntervalMs, initialLevel]);

  // Очистка таймеров при размонтировании
  useEffect(() => () => disposeProjectCreation(), []);

  // Управление таймером автоплея на уровне 2
  useEffect(() => {
    if (autoplayEnabled && currentLevel === 2 && phase === "idle") {
      scheduleNextAutoplayTick();
    }
  }, [autoplayEnabled, currentLevel, activeStepIndex, phase]);

  const activeSlidesMap = slidesByRole ?? storedSlidesByRole;
  const roleSlides = activeRoleId ? activeSlidesMap[activeRoleId] ?? [] : [];
  const isBusy = phase !== "idle";

  const isLevel1ZoomingOut = currentLevel === 1 && phase === "exiting" && direction === "forward";
  const isLevel1Returning = currentLevel === 1 && phase === "entering" && direction === "backward";

  return (
    <section className={cn("relative w-full min-h-dvh-[64px] mt-16 overflow-hidden bg-background text-foreground", className)}>
      {/* Уровень 1 */}
      {currentLevel === 1 && (
        <Level1SpriteSelectView
          isZoomingOut={isLevel1ZoomingOut}
          isReturning={isLevel1Returning}
          isBusy={isBusy}
          originRect={originRect}
          clientImageSrc={clientImageSrc}
          onSelectRole={(roleId, origin) => {
            if (prefersReducedMotion()) setReducedMotion(true);
            selectRoleForCreation(roleId, origin);
            onRoleSelect?.(roleId);
          }}
          onOpenModal={openSpriteModal}
        />
      )}

      {/* Уровень 2 */}
      {currentLevel === 2 && activeRoleId && (
        <Level2SlideDeckView
          roleId={activeRoleId}
          slides={roleSlides}
          activeIndex={activeStepIndex}
          phase={phase}
          direction={direction}
          transitionConfig={storedTransitionConfig}
          autoplayEnabled={autoplayEnabled}
          reducedMotion={reducedMotion}
          isBusy={isBusy}
          onBackToLevel1={goBackToLevel1}
          onPrevStep={prevStep}
          onNextStep={nextStep}
          onGoToStep={goToStep}
          onToggleAutoplay={toggleAutoplay}
          onChangeTransition={updateTransitionConfig}
        />
      )}

      {/* Заглушка модального окна */}
      <SpriteActionModal
        actionId={modalActionId}
        originRect={modalOriginRect}
        onClose={closeSpriteModal}
      />
    </section>
  );
}

export default ProjectCreation;