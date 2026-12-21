"use client";

// Обёртка над useTranslations: возвращает только строки, нужные Chart.

import { useTranslations } from "./useTranslations";

export function useChartLabels() {
  const t = useTranslations();
  return {
    noData:    t.str("labels.noData")    ?? "Нет данных для отображения",
    resetZoom: t.str("labels.resetZoom") ?? "Сбросить Zoom",
    loading:   t.str("labels.loading")   ?? "Загрузка...",
  };
}