"use client";

import { cn } from "@/utils/cn";
import type { CreationStepSlide } from "../types/models";
import { useTranslations } from "../hooks/useTranslations";

/**
 * Индикатор шагов презентации уровня 2 с возможностью прямого перехода.
 */

interface Props {
  slides: CreationStepSlide[]; // Список слайдов текущего сценария
  activeIndex: number; // Текущий индекс шага
  disabled?: boolean; // Блокировка во время анимации
  onSelectStep: (index: number) => void; // Переход к выбранному шагу
}

export function StepIndicator({ slides, activeIndex, disabled = false, onSelectStep }: Props) {
  const t = useTranslations();

  return (
    <nav aria-label={t.str("labels.stageAria")} className="flex items-center gap-xs">
      {/* Шаги */}
      {slides.map((slide, idx) => {
        const isCurrent = idx === activeIndex;
        return (
          <button
            key={slide.id}
            type="button"
            data-interactive
            disabled={disabled || isCurrent}
            aria-current={isCurrent ? "step" : undefined}
            onClick={() => onSelectStep(idx)}
            className={cn(
              "h-[var(--spacing-control-xs)] px-3 rounded-[var(--radius-sm)] border text-xs",
              "duration-fast ease-[var(--ease-in-out-soft)] cursor-pointer",
              isCurrent
                ? "bg-primary text-primary-foreground border-primary font-[var(--font-weight-semibold)]"
                : "bg-surface/70 text-muted-foreground border-border hover:text-foreground hover:border-primary/50",
              disabled && "opacity-60 cursor-not-allowed",
            )}
          >
            {slide.stepCode}
          </button>
        );
      })}
    </nav>
  );
}