"use client";

import { ChangeEvent } from "react";
import { Download, Search } from "@/features/dashboard/components/icons";
import { TableJsonConfig, TableRow } from "../types";
import { useTableLabels } from "../hooks/useTableLabels";

/**
 * Шапка таблицы: заголовок, подзаголовок, поиск, кнопка экспорта.
 */

interface Props<T extends TableRow> {
  config: TableJsonConfig<T>;
  search: string;
  onSearch: (value: string) => void;
}

export function TableToolbar<T extends TableRow>({ config, search, onSearch }: Props<T>) {
  const labels = useTableLabels();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => onSearch(e.target.value);

  return (
    <div className="flex items-center justify-between gap-4 border-b border-border bg-secondary px-4 py-3">
      {/* Заголовок */}
      <div>
        {config.title && (
          <h2 className="text-lg font-[var(--font-weight-semibold)] text-foreground">
            {config.title}
          </h2>
        )}
        {config.subtitle && <div className="text-sm text-muted-foreground">{config.subtitle}</div>}
      </div>

      {/* Поиск + Экспорт */}
      <div className="flex items-center gap-2">
        {config.enableSearch && (
          <div className="relative">
            <input
              value={search}
              onChange={handleChange}
              placeholder={labels.search}
              className="rounded-sm border border-border bg-surface py-2 pl-9 pr-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary"
            />
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          </div>
        )}

        {config.enableExport && (
          <button className="flex items-center gap-2 rounded-sm border border-border bg-surface px-3 py-2 text-foreground hover:bg-secondary">
            <Download size={16} />
            {labels.export}
          </button>
        )}
      </div>
    </div>
  );
}