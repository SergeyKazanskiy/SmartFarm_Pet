/* Локальный словарь фичи Workpieces (ru / en / uk) */

import ru from "../locales/ru.json";
import en from "../locales/en.json";
import uk from "../locales/uk.json";

type Locale = "ru" | "en" | "uk";
type Dict = Record<string, unknown>;

const dicts: Record<Locale, Dict> = { ru, en, uk };

function getByPath(obj: Dict, path: string): string | undefined {
  const parts = path.split(".");
  let current: unknown = obj;

  for (const part of parts) {
    if (!current || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[part];
  }

  return typeof current === "string" ? current : undefined;
}

export function useTranslations(locale: Locale = "ru") {
  const dict = dicts[locale] ?? ru;

  return {
    str: (key: string, fallback = key): string => getByPath(dict, key) ?? fallback,
  };
}