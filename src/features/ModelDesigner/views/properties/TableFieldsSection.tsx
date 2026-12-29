"use client";

import { updateField } from "../../stores/actions";
import { useTranslations } from "../../hooks/useTranslations";
import type { TableNodeData } from "../../types/models";

/**
 * Список полей выбранной таблицы с галочками видимости на схеме.
 */

interface Props {
  tableId: string; // ID таблицы
  data: TableNodeData; // Данные таблицы
  isReadOnly: boolean; // Режим просмотра
}

export function TableFieldsSection({ tableId, data, isReadOnly }: Props) {
  const { str } = useTranslations();

  return (
    <div className="flex flex-col gap-sm">
      {/* Шапка */}
      <div className="text-xs font-[var(--font-weight-semibold)] text-secondary-foreground">
        {str("properties.table.heading")}: {data.title}
      </div>
      <div className="text-xs text-muted-foreground">{str("properties.table.fieldsList")}</div>

      {/* Тело */}
      <div className="flex flex-col gap-xs">
        {data.fields.map((field) => (
          <label
            key={field.id}
            className="flex items-center justify-between gap-sm px-2.5 py-1.5 rounded-[var(--radius-sm)] border border-border bg-background text-xs cursor-pointer"
          >
            <div className="flex items-center gap-sm min-w-0">
              <input
                type="checkbox"
                checked={field.visible}
                disabled={isReadOnly}
                aria-label={str("properties.table.visibleAria")}
                onChange={(e) => updateField(tableId, field.id, { visible: e.target.checked })}
                className="accent-primary"
              />
              <span className="truncate font-[var(--font-weight-medium)]">{field.name}</span>
            </div>
            <span className="text-2xs text-muted-foreground shrink-0">{field.type}</span>
          </label>
        ))}
      </div>
    </div>
  );
}