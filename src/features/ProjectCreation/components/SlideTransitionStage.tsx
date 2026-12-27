"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";
import type { SlideTransitionConfig } from "../types/models";
import type { NavDirection, TransitionPhase } from "../types/types";

/**
 * Контейнер анимированных переходов слайдов уровня 2 (fade | slide | zoom).
 */

interface Props {
  stepKey: string; // Ключ активного слайда
  phase: TransitionPhase; // Фаза перехода
  direction: NavDirection; // Направление перехода
  config: SlideTransitionConfig; // Тип, длительность и easing
  reducedMotion: boolean; // Флаг prefers-reduced-motion
  children: ReactNode; // Содержимое слайда
}

function resolveTransform(phase: TransitionPhase, direction: NavDirection, kind: SlideTransitionConfig["kind"]): string {
  if (phase === "idle") return "translate3d(0, 0, 0) scale(1)";

  const sign = direction === "forward" ? 1 : -1;
  if (kind === "slide") {
    return phase === "exiting"
      ? `translate3d(${-48 * sign}px, 0, 0)`
      : `translate3d(${48 * sign}px, 0, 0)`;
  }
  if (kind === "zoom") {
    return phase === "exiting" ? "scale(0.95)" : "scale(1.03)";
  }
  return "translate3d(0, 0, 0)";
}

export function SlideTransitionStage({ stepKey, phase, direction, config, reducedMotion, children }: Props) {
  const isBusy = phase !== "idle";

  const style: CSSProperties = reducedMotion
    ? { opacity: 1, transform: "none" }
    : {
        opacity: phase === "exiting" ? 0 : 1,
        transform: resolveTransform(phase, direction, config.kind),
        transitionProperty: "opacity, transform",
        transitionDuration: `${config.durationMs}ms`,
        transitionTimingFunction: config.easing,
      };

  return (
    <div
      key={stepKey}
      style={style}
      className={cn(
        "w-full h-full flex flex-col justify-between",
        "motion-reduce:transition-none",
        isBusy && "pointer-events-none",
      )}
    >
      {/* Слайд */}
      {children}
    </div>
  );
}