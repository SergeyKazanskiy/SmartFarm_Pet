"use client";

import { ChevronLeft, ChevronRight } from "@/features/dashboard/components/icons";
import { useTableLabels } from "../hooks/useTableLabels";

/**
 * Пагинация таблицы: диапазон строк, счётчик страниц, кнопки навигации.
 */

interface Props {
  page: number;
  totalPages: number;
  totalRows: number;
  pageSize: number;
  onPageChange: (p: number) => void;
}

export function TablePagination({ page, totalPages, totalRows, pageSize, onPageChange }: Props) {
  const labels = useTableLabels();
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalRows);

  return (
    <div className="flex items-center justify-between border-t border-border px-4 py-2 text-xs text-muted-foreground">
      {/* Диапазон */}
      <span>
        {totalRows === 0 ? labels.noRows : `${start}–${end} ${labels.range} ${totalRows}`}
      </span>

      {/* Навигация */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="p-1 rounded-sm border border-border bg-surface hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="font-mono">{page} / {totalPages}</span>
        <button
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="p-1 rounded-sm border border-border bg-surface hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}