// features/ProcessStage/utils/formatDate.ts

/**
 * Форматирует ISO-дату "YYYY-MM-DD" в "DD.MM.YY".
 * При невалидном входе возвращает исходную строку.
 */
export function formatDate(iso: string): string {
    const parts = iso.split("-");
    if (parts.length !== 3) return iso;
    const [y, m, d] = parts;
    if (!y || !m || !d) return iso;
    return `${d}.${m}.${y.slice(2)}`;
  }