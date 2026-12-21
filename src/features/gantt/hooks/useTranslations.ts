"use client";

// Словарь фичи: ru/en/uk. Два входа:
//   useTranslations() — хук для React-компонентов
//   getT()            — для использования вне React (утилиты, тесты, дефолты)
// Чтение — по точечному пути через strFrom.

import ru from "../locales/ru.json";
import en from "../locales/en.json";
import uk from "../locales/uk.json";
import { useLanguageStore } from "@/stores/useLanguageStore";

const translations = { ru, en, uk } as const;
export type Language = keyof typeof translations;

/** Чистая утилита: достаёт значение по точечному пути из словаря. */
export const strFrom = (dict: unknown, path: string): string | undefined =>
  path.split(".").reduce<unknown>(
    (acc, part) =>
      acc && typeof acc === "object" ? (acc as Record<string, unknown>)[part] : undefined,
    dict,
  ) as string | undefined;

/** Нормализует язык из стора: если значение не из словаря — падаем на "ru". */
const resolveLanguage = (raw: unknown): Language =>
  typeof raw === "string" && raw in translations ? (raw as Language) : "ru";

/** Хук для использования внутри React-компонентов. */
export const useTranslations = () => {
  const { language } = useLanguageStore();
  const dict = translations[resolveLanguage(language)];
  const str = (path: string) => strFrom(dict, path);
  return { str };
};

/**
 * Для использования вне React-компонента (утилиты, тесты, дефолтные значения).
 * Читает язык из стора напрямую через getState().
 * Можно передать язык явно — например, getT("ru") для базового фолбэка.
 */
export const getT = (lang?: Language) => {
  const raw = lang ?? useLanguageStore.getState().language;
  const dict = translations[resolveLanguage(raw)];
  const str = (path: string) => strFrom(dict, path);
  return { str };
};