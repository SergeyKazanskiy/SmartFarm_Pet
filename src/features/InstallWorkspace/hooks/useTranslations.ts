"use client";

// Локальный словарь фичи «DesignWorkspace» (ru/en/uk).

import ru from "../locales/ru.json";
import en from "../locales/en.json";
import uk from "../locales/uk.json";
import { useLanguageStore } from "@/stores/useLanguageStore";

const translations = { ru, en, uk } as const;
export type Language = keyof typeof translations;

export const strFrom = (dict: unknown, path: string): string | undefined =>
  path.split(".").reduce<unknown>(
    (acc, part) =>
      acc && typeof acc === "object" ? (acc as Record<string, unknown>)[part] : undefined,
    dict,
  ) as string | undefined;

const resolveLanguage = (raw: unknown): Language =>
  typeof raw === "string" && raw in translations ? (raw as Language) : "ru";

export const useTranslations = () => {
  const { language } = useLanguageStore();
  const dict = translations[resolveLanguage(language)];
  const str = (path: string) => strFrom(dict, path);
  return { str };
};

export const getT = (lang?: Language) => {
  const raw = lang ?? useLanguageStore.getState().language;
  const dict = translations[resolveLanguage(raw)];
  const str = (path: string) => strFrom(dict, path);
  return { str };
};