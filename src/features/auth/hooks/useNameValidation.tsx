import { useMemo } from 'react';
import { useTranslations } from '../hooks/useTranslations';

export const useNameValidation = (name: string) => {
  // Добавьте ключ name в локализацию (например: { "invalid": "Введите корректное имя" })
  const t = useTranslations().validation.name;

  return useMemo(() => {
    if (!name) return null;

    const trimmedName = name.trim();

    // 1. Проверка минимальной длины
    if (trimmedName.length < 2) {
      return t.invalid;
    }

    // 2. Регулярное выражение: разрешает буквы (включая кириллицу с ё/Ё), дефисы и пробелы
    const nameRegex = /^[a-zA-Zа-яА-ЯёЁ\s-]+$/;

    return nameRegex.test(trimmedName) ? null : t.invalid;
  }, [name, t]);
};
