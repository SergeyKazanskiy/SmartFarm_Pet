"use client";

import { useEffect, useState } from "react";
import { useLanguageStore } from "@/stores/useLanguageStore";
import ru from "../locales/ru.json";
import en from "../locales/en.json";
import uk from "../locales/uk.json";

/** Hydration-safe локальный словарь фичи ProjectCreation (ru / en / uk). */

export type LocaleCode = "ru" | "en" | "uk";

const DEFAULT_LOCALE: LocaleCode = "ru";
const DICTIONARIES: Record<LocaleCode, Record<string, unknown>> = { ru, en, uk };

function resolveLocale(raw?: string | null): LocaleCode {
  const code = raw?.slice(0, 2).toLowerCase();
  if (code === "en" || code === "uk" || code === "ru") return code;
  return DEFAULT_LOCALE;
}

function readByPath(dict: Record<string, unknown>, path: string): string | undefined {
  const value = path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object" && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, dict);

  return typeof value === "string" ? value : undefined;
}

export function useTranslations() {
  const storeLanguage = useLanguageStore((s) => s.language);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const locale = hydrated ? resolveLocale(storeLanguage) : DEFAULT_LOCALE;
  const activeDict = DICTIONARIES[locale];
  const fallbackDict = DICTIONARIES[DEFAULT_LOCALE];

  const str = (path: string, fallback?: string): string =>
    readByPath(activeDict, path) ?? readByPath(fallbackDict, path) ?? fallback ?? path;

  return { str, locale };
}