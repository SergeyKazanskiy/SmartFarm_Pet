// features/ProcessStage/components/ProgressFooter.tsx
"use client";

import { useTranslations } from "../../ProcessShared/hooks/useTranslations";

/**
 * Футер телефона: «Шагов: X/Y» слева, «Время: A/B мин» справа.
 */

interface Props {
  stepsDone: number;      // Отмечено пунктов формы
  stepsTotal: number;     // Всего пунктов формы
  actualMin: number;      // Факт, мин
  normMinTotal: number;   // Норма × план, мин
}

export function ProgressFooter({ stepsDone, stepsTotal, actualMin, normMinTotal }: Props) {
  const { str } = useTranslations();
  return (
    <div className="flex items-center justify-between text-xs text-muted-foreground">
      <span>{str("phone.steps")}: {stepsDone}/{stepsTotal}</span>
      <span>{str("phone.time")}: {actualMin}/{normMinTotal} {str("phone.minutesShort")}</span>
    </div>
  );
}