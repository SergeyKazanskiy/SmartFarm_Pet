"use client";

import type { CSSProperties } from "react";
import { cn } from "@/utils/cn";
import type { CreationStepSlide, SlideTransitionConfig } from "../types/models";
import type { NavDirection, RoleId, TransitionPhase } from "../types/types";
import { DocumentGlyph, OperationIcon, RoleIcon } from "../components/icons";
import { PlaybackControls } from "../components/PlaybackControls";
import { SlideTransitionStage } from "../components/SlideTransitionStage";
import { StepIndicator } from "../components/StepIndicator";
import { useTranslations } from "../hooks/useTranslations";

/**
 * Уровень 2: слайд-сцена процесса создания проекта в стиле PowerPoint.
 */

interface Props {
  roleId: RoleId; // Выбранная роль сценария
  slides: CreationStepSlide[]; // Слайды роли
  activeIndex: number; // Текущий индекс шага
  phase: TransitionPhase; // Фаза перехода
  direction: NavDirection; // Направление перехода
  transitionConfig: SlideTransitionConfig; // Параметры анимации слайдов
  autoplayEnabled: boolean; // Активен ли автоплей
  reducedMotion: boolean; // Системный prefers-reduced-motion
  isBusy: boolean; // Блокировка повторных кликов
  onBackToLevel1: () => void; // Возврат на уровень 1
  onPrevStep: () => void; // Предыдущий шаг или уровень 1
  onNextStep: () => void; // Следующий шаг
  onGoToStep: (index: number) => void; // Переход к конкретному шагу
  onToggleAutoplay: () => void; // Переключение автоплея
  onChangeTransition: (patch: Partial<SlideTransitionConfig>) => void; // Смена параметров перехода
}

export function Level2SlideDeckView({ roleId, slides, activeIndex, phase, direction, transitionConfig, autoplayEnabled, reducedMotion, isBusy, onBackToLevel1, onPrevStep, onNextStep, onGoToStep, onToggleAutoplay, onChangeTransition }: Props) {
  const t = useTranslations();

  const currentSlide = slides[activeIndex] ?? slides[0];
  const isLastStep = activeIndex >= slides.length - 1;

  const backdropStyle: CSSProperties = {
    background:
      "radial-gradient(ellipse 70% 60% at 50% 42%, color-mix(in oklch, var(--color-primary) 14%, var(--color-surface)) 0%, var(--color-background) 100%)",
  };

  return (
    <div style={backdropStyle} className="relative w-full h-full min-h-dvh flex items-center justify-center p-8 text-foreground">
      <div className="w-full max-w-[1144px] h-[768px] rounded-[var(--radius-xl)] border border-border/70 bg-surface/75 backdrop-blur-md shadow-[var(--shadow-lg)] p-8 flex flex-col justify-between">
        {/* Шапка */}
        <header className="flex items-center justify-between gap-md pb-4 border-b border-border/60">
          <div className="flex items-center gap-md">
            <button
              type="button"
              data-interactive
              disabled={isBusy}
              onClick={onBackToLevel1}
              className={cn(
                "raised-button h-[var(--spacing-control-md)] px-4 rounded-[var(--radius-md)]",
                "border border-border bg-surface text-sm font-[var(--font-weight-medium)] cursor-pointer",
                isBusy && "opacity-50 cursor-not-allowed",
              )}
            >
              {t.str("labels.backToLevel1")}
            </button>
            <div className="flex items-center gap-sm">
              <RoleIcon id={roleId} className="w-8 h-8 text-primary" />
              <span className="text-base font-[var(--font-weight-medium)]">{t.str(`roles.${roleId}`)}</span>
            </div>
          </div>

          <PlaybackControls
            config={transitionConfig}
            autoplayEnabled={autoplayEnabled}
            disabled={isBusy}
            onToggleAutoplay={onToggleAutoplay}
            onChangeTransition={onChangeTransition}
          />
        </header>

        {/* Тело */}
        <main className="flex-1 py-6 overflow-hidden">
          {currentSlide ? (
            <SlideTransitionStage
              stepKey={currentSlide.id}
              phase={phase}
              direction={direction}
              config={transitionConfig}
              reducedMotion={reducedMotion}
            >
              {/* Заголовок слайда */}
              <div className="flex flex-col gap-sm">
                <span className="text-xs font-[var(--font-weight-semibold)] text-indicator-info">
                  {currentSlide.stepCode} / {String(slides.length).padStart(2, "0")}
                </span>
                <h2 className="text-3xl font-[var(--font-weight-semibold)] leading-tight">
                  {t.str(currentSlide.titleKey, currentSlide.fallbackTitle)}
                </h2>
                <p className="text-lg text-muted-foreground max-w-[780px]">
                  {t.str(currentSlide.descriptionKey, currentSlide.fallbackDescription)}
                </p>
              </div>

              {/* Слойная сцена */}
              <div className="grid grid-cols-2 gap-lg my-auto py-4">
                {currentSlide.layers.map((layer) => (
                  <div
                    key={layer.id}
                    data-material={layer.material ?? "none"}
                    className={cn(
                      "min-h-[210px] p-6 rounded-[var(--radius-xl)] border border-border/70",
                      "bg-popover/85 shadow-[var(--shadow-sm)] flex flex-col items-center justify-center gap-md",
                    )}
                  >
                    {layer.docId && <DocumentGlyph id={layer.docId} className="w-24 h-20 text-indicator-warning" />}
                    {layer.operationId && <OperationIcon id={layer.operationId} className="w-12 h-12 text-indicator-success" />}
                    {layer.roleId && <RoleIcon id={layer.roleId} className="w-14 h-14 text-primary" />}
                    <span className="text-lg font-[var(--font-weight-medium)]">
                      {t.str(layer.labelKey, layer.fallbackLabel)}
                    </span>
                  </div>
                ))}
              </div>
            </SlideTransitionStage>
          ) : null}
        </main>

        {/* Подвал */}
        <footer className="flex items-center justify-between gap-md pt-4 border-t border-border/60">
          <button
            type="button"
            data-interactive
            disabled={isBusy}
            onClick={onPrevStep}
            className={cn(
              "raised-button h-[var(--spacing-control-md)] px-5 rounded-[var(--radius-md)]",
              "border border-border bg-surface text-sm font-[var(--font-weight-medium)] cursor-pointer",
              isBusy && "opacity-50 cursor-not-allowed",
            )}
          >
            {t.str("labels.prevStep")}
          </button>

          <StepIndicator
            slides={slides}
            activeIndex={activeIndex}
            disabled={isBusy}
            onSelectStep={onGoToStep}
          />

          <button
            type="button"
            data-interactive
            disabled={isBusy || isLastStep}
            onClick={onNextStep}
            className={cn(
              "raised-button h-[var(--spacing-control-md)] px-5 rounded-[var(--radius-md)]",
              "border border-primary bg-primary text-primary-foreground text-sm font-[var(--font-weight-medium)] cursor-pointer",
              (isBusy || isLastStep) && "opacity-50 cursor-not-allowed",
            )}
          >
            {t.str("labels.nextStep")}
          </button>
        </footer>
      </div>
    </div>
  );
}