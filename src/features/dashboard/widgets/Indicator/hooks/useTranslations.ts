// Словарь виджета: ru/en/uk из ./locales.
// Возвращает { str } — доступ к вложенным ключам по точечному пути ("labels.inRange").

import ru from "../locales/ru.json";
import en from "../locales/en.json";
import uk from "../locales/uk.json";
import { useLanguageStore } from "@/stores/useLanguageStore";

const translations = { ru, en, uk } as const;

export const useTranslations = () => {
  const { language } = useLanguageStore();
  const dict = translations[language] ?? translations.ru;
  const str = (path: string): string | undefined =>
    path.split(".").reduce<unknown>(
      (acc, part) => acc && typeof acc === "object" ? (acc as Record<string, unknown>)[part] : undefined,
      dict,
    ) as string | undefined;
  return { str };
};