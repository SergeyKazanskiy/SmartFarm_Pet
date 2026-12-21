"use client";

import { ArrowUp, ArrowDown, ChevronsUpDown } from "@/features/dashboard/components/icons";
import { RowKey, TableColumnConfig, TableRow } from "../types";
import { getAlignClass } from "../utils";

/**
 * Шапка таблицы: заголовки колонок + иконки сортировки.
 */

interface Props<T extends TableRow> {
  columns: TableColumnConfig<T>[];
  sortField: RowKey<T> | null;
  sortDir: "asc" | "desc";
  onSort: (field: RowKey<T>) => void;
}

export function TableHeader<T extends TableRow>({ columns, sortField, sortDir, onSort }: Props<T>) {
  const visibleColumns = columns.filter((c) => c.visible !== false);

  return (
    <thead className="bg-secondary border-b border-border">
      <tr>
        {visibleColumns.map((col) => (
          <th
            key={String(col.field)}
            style={{ width: col.width }}
            className={`${getAlignClass(col.align)} px-3 py-2 font-[var(--font-weight-medium)] text-muted-foreground`}
          >
            {col.sortable ? (
              <button className="inline-flex items-center gap-1" onClick={() => onSort(col.field)}>
                {col.title}
                <span className="text-muted-foreground">
                  {sortField === col.field
                    ? (sortDir === "asc" ? <ArrowUp size={14} /> : <ArrowDown size={14} />)
                    : <ChevronsUpDown size={14} />}
                </span>
              </button>
            ) : (
              col.title
            )}
          </th>
        ))}
      </tr>
    </thead>
  );
}