"use client";

import { Fragment } from "react";
import { TableJsonConfig, TableRow } from "../types";
import { renderTableCell, getAlignClass } from "../utils";
import { cn } from "@/utils/cn";

/**
 * Тело таблицы: строки + опциональные раскрывающиеся подстроки.
 * Пустое состояние — если rows пуст.
 */

interface Props<T extends TableRow> {
  config: TableJsonConfig<T>;
  rows: T[];
  expandedRows: Set<unknown>;
  onToggleExpand: (key: unknown) => void;
  emptyMessage: string;
}

export function TableBody<T extends TableRow>({ config, rows, expandedRows, onToggleExpand, emptyMessage }: Props<T>) {
  const columns = config.columns.filter((c) => c.visible !== false);
  const rowKey = config.rowKey;

  // Пустое состояние
  if (rows.length === 0) {
    return (
      <tbody>
        <tr>
          <td colSpan={columns.length} className="px-4 py-8 text-center text-muted-foreground">
            {emptyMessage}
          </td>
        </tr>
      </tbody>
    );
  }

  return (
    <tbody>
      {rows.map((row, idx) => {
        // Ключ строки: row[rowKey] или индекс, если rowKey не задан
        const key = rowKey ? (row as Record<string, unknown>)[rowKey] : idx;
        const expanded = expandedRows.has(key);
        // Класс по условию (rowConditions)
        const rowClassName = config.rowConditions?.find((c) => c.when(row))?.className;

        return (
          <Fragment key={String(key)}>
            {/* Строка */}
            <tr
              className={cn(
                "border-t border-border transition-colors hover:bg-secondary cursor-pointer",
                config.striped && "odd:bg-surface even:bg-secondary",
                rowClassName,
              )}
              onClick={() => config.rowExpandRenderer && onToggleExpand(key)}
            >
              {columns.map((col) => (
                <td
                  key={String(col.field)}
                  className={`${getAlignClass(col.align)} px-3 py-2 text-foreground`}
                >
                  {renderTableCell(col, row)}
                </td>
              ))}
            </tr>

            {/* Раскрытая подстрока */}
            {expanded && config.rowExpandRenderer && (
              <tr className="border-b border-border bg-secondary">
                <td colSpan={columns.length} className="p-4">
                  {config.rowExpandRenderer(row)}
                </td>
              </tr>
            )}
          </Fragment>
        );
      })}
    </tbody>
  );
}