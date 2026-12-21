"use client";

// Обёртка над useTranslations: возвращает строки, нужные Dashboard.

import { useTranslations } from "./useTranslations";

export function useDashboardLabels() {
  const t = useTranslations();
  return {
    missingConfig:   t.str("dashboard.missingConfig")   ?? "Конфигурация Dashboard отсутствует",
    unknownWidget:   t.str("dashboard.unknownWidget")   ?? "Неизвестный тип виджета",
    loadingData:     t.str("alert.loadingData")         ?? "Загрузка данных...",
    fetching:        t.str("alert.fetching")            ?? "Получение информации с сервера...",
    reasons:         t.str("alert.reasons")             ?? "Причины",
    recommendations: t.str("alert.recommendations")     ?? "Рекомендуемые действия",
    responsibles:    t.str("alert.responsibles")        ?? "Ответственные",
    documents:       t.str("alert.documents")           ?? "Документы",
    close:           t.str("alert.close")               ?? "Закрыть",
    goToTask:        t.str("alert.goToTask")            ?? "Перейти к задаче",
  };
}