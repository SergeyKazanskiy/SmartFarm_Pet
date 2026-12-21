"use client";

import { TableColumnConfig, TableRow } from "../types";
import { calcSummary, getAlignClass } from "../utils";

/**
 * Подвал таблицы: сводные значения по колонкам (SUM / AVG / COUNT / ...).
 * Если ни у одной колонки нет summary — не рендерится.
 */

interface Props<T extends TableRow> {
  columns: TableColumnConfig<T>[];
  rows: T[];
}

export function TableSummary<T extends TableRow>({ columns, rows }: Props<T>) {
  const visibleColumns = columns.filter((c) => c.visible !== false);
  if (!visibleColumns.some((c) => c.summary)) return null;

  return (
    <tfoot className="bg-secondary border-t border-border font-[var(--font-weight-semibold)]">
      <tr>
        {visibleColumns.map((col) => (
          <td
            key={String(col.field)}
            className={`${getAlignClass(col.align)} px-3 py-2 text-foreground`}
          >
            {col.summary ? String(calcSummary(rows, col.field, col.summary)) : ""}
          </td>
        ))}
      </tr>
    </tfoot>
  );
}