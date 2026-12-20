"use client";

// Обёртка над useTranslations: возвращает только те строки, что нужны Indicator.

import { useTranslations } from "./useTranslations";

export function useIndicatorLabels() {
  const t = useTranslations();
  return {
    inRange:      t.str("labels.inRange")      ?? "В диапазоне",
    outOfRange:   t.str("labels.outOfRange")   ?? "Вне диапазона",
    targetMet:    t.str("labels.targetMet")    ?? "Цель достигнута",
    targetMissed: t.str("labels.targetMissed") ?? "Ниже цели",
    target:       t.str("labels.target")       ?? "Цель",
    ariaLabel:    t.str("labels.ariaLabel")    ?? "Показатель",
  };
}