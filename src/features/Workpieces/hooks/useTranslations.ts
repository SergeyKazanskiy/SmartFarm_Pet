"use client";

import { useEffect, useState } from "react";
import { useLanguageStore } from "@/stores/useLanguageStore";
import type { WorkpieceCategory } from "../types";
import ru from "../locales/ru.json";
import en from "../locales/en.json";
import uk from "../locales/uk.json";

export type LocaleCode = "ru" | "en" | "uk";

const DEFAULT_LOCALE: LocaleCode = "ru";
const translations: Record<LocaleCode, Record<string, unknown>> = { ru, en, uk };

function resolveLanguage(raw?: string | null): LocaleCode {
  const code = raw?.slice(0, 2).toLowerCase();
  if (code === "en" || code === "uk" || code === "ru") return code;
  return DEFAULT_LOCALE;
}

function strFrom(dict: Record<string, unknown>, path: string): string | undefined {
  const current = path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object" && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, dict);

  return typeof current === "string" ? current : undefined;
}

export const useTranslations = () => {
  const storeLanguage = useLanguageStore((s) => s.language);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const activeLocale = hydrated ? resolveLanguage(storeLanguage) : DEFAULT_LOCALE;
  const dict = translations[activeLocale];
  const fallbackDict = translations[DEFAULT_LOCALE];

  const str = (path: string): string =>
    strFrom(dict, path) ?? strFrom(fallbackDict, path) ?? path;

  const categoryTitle = (category: WorkpieceCategory): string =>
    strFrom(dict, `categories.${category.id}`) ??
    strFrom(fallbackDict, `categories.${category.id}`) ??
    category.title ??
    category.id;

  return { str, categoryTitle, locale: activeLocale };
};