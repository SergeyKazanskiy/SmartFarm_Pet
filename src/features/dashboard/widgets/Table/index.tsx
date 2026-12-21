"use client";

import { useEffect, useState } from "react";
import { RowKey, TableProps, TableRow } from "./types";
import { DEFAULT_PAGE_SIZE } from "./types";
import { filterRows, paginateRows, sortRows } from "./utils";

// Side-effect импорт: регистрирует дефолтные форматтеры и виджеты ячеек
import "./utils/table-default-renderers";
import { TableToolbar } from "./components/TableToolbar";
import { TableHeader } from "./components/TableHeader";
import { TableBody } from "./components/TableBody";
import { TableSummary } from "./components/TableSummary";
import { TablePagination } from "./components/TablePagination";
import { TableLoading } from "./components/TableLoading";
import { TableError } from "./components/TableError";
import { useTableLabels } from "./hooks/useTableLabels";
import { cn } from "@/utils/cn";

// Публичный API виджета: компонент Table + реэкспорт типов/утилит.
export type {
  TableProps, TableJsonConfig, TableRow, TableColumnConfig, TableRowAction,
  TableRowCondition, ColumnAlign, ColumnFormatter, ColumnWidget, SummaryType,
  WidgetStatus, RowKey,
} from "./types";
export { registerFormatter, registerWidget, renderTableCell } from "./utils";
export { filterRows, sortRows, paginateRows, getAlignClass, calcSummary } from "./utils";

/**
 * Виджет Table: шапка (поиск/экспорт) + сортируемая/пагинируемая таблица
 * + сводка по колонкам + раскрывающиеся строки.
 */

export function Table<T extends TableRow>({ config, dataSources, loading, error, className, style }: TableProps<T>) {
  const labels = useTableLabels();

  // ─── Локальное состояние ───
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<RowKey<T> | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [expandedRows, setExpandedRows] = useState(new Set<unknown>());

  // ─── Сброс страницы при изменении поиска ───
  useEffect(() => { setPage(1); }, [search]);

  // ─── Состояния ───
  if (loading) return <TableLoading className={className} />;
  if (error)   return <TableError error={error} />;

  // ─── Данные ───
  const rows = dataSources[config.dataSource] ?? [];
  const filteredRows = filterRows(rows, config.columns, search);
  const sortedRows = sortRows(filteredRows, sortField, sortDir);

  const pageSize = config.pageSize ?? DEFAULT_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageRows = paginateRows(sortedRows, currentPage, pageSize);

  // ─── Обработчики ───
  const handleSort = (field: RowKey<T>) => {
    if (sortField === field) {
      setSortDir((v) => (v === "asc" ? "desc" : "asc"));
      return;
    }
    setSortField(field);
    setSortDir("asc");
  };

  const toggleExpand = (key: unknown) => {
    setExpandedRows((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] border border-border bg-surface shadow-[var(--shadow-sm)]",
        className,
      )}
      style={style}
    >
      {/* Шапка: заголовок, поиск, экспорт */}
      <TableToolbar config={config} search={search} onSearch={setSearch} />

      {/* Таблица */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-fixed border-collapse">
          <TableHeader
            columns={config.columns}
            sortField={sortField}
            sortDir={sortDir}
            onSort={handleSort}
          />
          <TableBody
            config={config}
            rows={pageRows}
            expandedRows={expandedRows}
            onToggleExpand={toggleExpand}
            emptyMessage={labels.noData}
          />
          <TableSummary columns={config.columns} rows={sortedRows} />
        </table>
      </div>

      {/* Пагинация */}
      <TablePagination
        page={currentPage}
        totalPages={totalPages}
        totalRows={sortedRows.length}
        pageSize={pageSize}
        onPageChange={setPage}
      />
    </div>
  );
}

export default Table;