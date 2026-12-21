"use client";

// Обёртка над useTranslations: возвращает только строки, нужные Table.

import { useTranslations } from "./useTranslations";

export function useTableLabels() {
  const t = useTranslations();
  return {
    search:  t.str("labels.search")  ?? "Поиск...",
    export:  t.str("labels.export")  ?? "Экспорт",
    noData:  t.str("labels.noData")  ?? "Нет данных",
    noRows:  t.str("labels.noRows")  ?? "0 строк",
    range:   t.str("labels.range")   ?? "из",
    loading: t.str("labels.loading") ?? "Загрузка...",
  };
}