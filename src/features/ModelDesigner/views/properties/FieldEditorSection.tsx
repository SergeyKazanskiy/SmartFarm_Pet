"use client";

import { updateField } from "../../stores/actions";
import { useTranslations } from "../../hooks/useTranslations";
import { FieldConstantsSection } from "./FieldConstantsSection";
import { EDITABLE_FIELD_TYPES } from "../../types/constants";
import type { FieldType, TableField } from "../../types/models";

/**
 * Редактор выбранного поля: имя, тип, nullable, константы и заглушка request.
 */

interface Props {
  tableId: string; // ID таблицы
  tableTitle: string; // Заголовок таблицы
  field: TableField; // Данные поля
  isReadOnly: boolean; // Режим просмотра
}

export function FieldEditorSection({ tableId, tableTitle, field, isReadOnly }: Props) {
  const { str } = useTranslations();
  const locked = isReadOnly || Boolean(field.isSystem);

  return (
    <div className="flex flex-col gap-md">
      {/* Шапка */}
      <div className="text-xs font-[var(--font-weight-semibold)] text-secondary-foreground">
        {str("properties.field.heading")} — {tableTitle}
      </div>
      {field.isSystem && (
        <p className="text-2xs text-indicator-info">{str("properties.field.systemHint")}</p>
      )}

      {/* Тело */}
      <label className="flex flex-col gap-xs text-xs">
        <span className="text-muted-foreground">{str("properties.field.name")}</span>
        <input
          type="text"
          value={field.name}
          disabled={locked}
          onChange={(e) => updateField(tableId, field.id, { name: e.target.value })}
          className="px-2.5 py-1.5 rounded-[var(--radius-sm)] border border-border bg-background text-foreground outline-none disabled:opacity-60"
        />
      </label>

      <label className="flex flex-col gap-xs text-xs">
        <span className="text-muted-foreground">{str("properties.field.type")}</span>
        <select
          value={field.type}
          disabled={locked}
          onChange={(e) => updateField(tableId, field.id, { type: e.target.value as FieldType })}
          className="px-2.5 py-1.5 rounded-[var(--radius-sm)] border border-border bg-background text-foreground outline-none disabled:opacity-60"
        >
          {field.isSystem ? (
            <option value="int">{str("fieldTypes.int")}</option>
          ) : (
            EDITABLE_FIELD_TYPES.map((t) => (
              <option key={t} value={t}>
                {str(`fieldTypes.${t}`)}
              </option>
            ))
          )}
        </select>
      </label>

      <label className="flex items-center gap-sm text-xs cursor-pointer">
        <input
          type="checkbox"
          checked={field.nullable}
          disabled={locked}
          onChange={(e) => updateField(tableId, field.id, { nullable: e.target.checked })}
        />
        <span>{str("properties.field.nullable")}</span>
      </label>

      {/* Подвал */}
      {field.type === "constants" && (
        <FieldConstantsSection
          tableId={tableId}
          fieldId={field.id}
          items={field.constants ?? []}
          isReadOnly={isReadOnly}
        />
      )}

      {field.type === "request" && (
        <div className="flex flex-col gap-xs pt-2 border-t border-border">
          <span className="text-xs font-[var(--font-weight-semibold)]">
            {str("properties.field.request.title")}
          </span>
          <p className="text-xs text-muted-foreground">{str("properties.field.request.stub")}</p>
        </div>
      )}
    </div>
  );
}