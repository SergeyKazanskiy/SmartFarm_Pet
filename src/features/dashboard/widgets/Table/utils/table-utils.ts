// Чистые утилиты Table: фильтрация по поиску, сортировка, пагинация,
// выравнивание колонок, расчёт сводных значений (SUM / AVG / ...).

import { ALIGN_CLASSES, SORT_LOCALE } from "../types";
import { ColumnAlign, RowKey, SummaryType, TableColumnConfig, TableRow } from "../types";

// Фильтр по подстроке через все searchable-колонки
export function filterRows<T extends TableRow>(
  rows: T[],
  columns: TableColumnConfig<T>[],
  search: string,
): T[] {
  const query = search.trim().toLowerCase();
  if (!query) return rows;

  const searchable = columns.filter((c) => c.searchable !== false);

  return rows.filter((row) =>
    searchable.some((col) => {
      const value = row[col.field];
      return value != null && String(value).toLowerCase().includes(query);
    }),
  );
}

// Сортировка по полю: числа → числа, Date → Date, остальное → localeCompare
export function sortRows<T extends TableRow>(
  rows: T[],
  field: RowKey<T> | null,
  dir: "asc" | "desc",
): T[] {
  if (!field) return rows;

  return [...rows].sort((a, b) => {
    const av = a[field];
    const bv = b[field];

    if (av == null && bv == null) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;

    if (typeof av === "number" && typeof bv === "number") {
      return dir === "asc" ? av - bv : bv - av;
    }

    if (av instanceof Date && bv instanceof Date) {
      return dir === "asc" ? av.getTime() - bv.getTime() : bv.getTime() - av.getTime();
    }

    const cmp = String(av).localeCompare(String(bv), SORT_LOCALE, {
      numeric: true,
      sensitivity: "base",
    });
    return dir === "asc" ? cmp : -cmp;
  });
}

// Пагинация: срез строк для текущей страницы
export function paginateRows<T>(rows: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return rows.slice(start, start + pageSize);
}

// Класс выравнивания для колонки
export function getAlignClass(align: ColumnAlign = "left"): string {
  return ALIGN_CLASSES[align];
}

// Сводное значение по колонке (для tfoot)
export function calcSummary<T extends TableRow>(
  rows: T[],
  field: keyof T,
  type: SummaryType,
): number | string {
  const values = rows.map((r) => r[field]).filter((v) => v != null);

  switch (type) {
    case "COUNT": return values.length;
    case "SUM":   return values.reduce((s, v) => s + Number(v), 0);
    case "AVG":   return values.length
      ? values.reduce((s, v) => s + Number(v), 0) / values.length
      : 0;
    case "MIN":   return values.length ? Math.min(...values.map(Number)) : "";
    case "MAX":   return values.length ? Math.max(...values.map(Number)) : "";
    case "FIRST": return String(values[0] ?? "");
    case "LAST":  return String(values.at(-1) ?? "");
    default:      return "";
  }
}