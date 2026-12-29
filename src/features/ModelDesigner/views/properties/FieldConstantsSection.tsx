"use client";

import {
  addConstantToField,
  deleteConstantFromField,
  updateConstantValue,
} from "../../stores/actions";
import { useTranslations } from "../../hooks/useTranslations";
import { CloseIcon, PlusIcon } from "../../components/icons";
import type { ConstantItem } from "../../types/models";

/**
 * Блок значений констант для поля типа constants.
 */

interface Props {
  tableId: string; // ID таблицы
  fieldId: string; // ID поля
  items: ConstantItem[]; // Список констант
  isReadOnly: boolean; // Режим просмотра
}

export function FieldConstantsSection({ tableId, fieldId, items, isReadOnly }: Props) {
  const { str } = useTranslations();

  return (
    <div className="flex flex-col gap-sm pt-2 border-t border-border">
      {/* Шапка */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-[var(--font-weight-semibold)]">
          {str("properties.field.constants.title")}
        </span>
        {!isReadOnly && (
          <button
            type="button"
            data-interactive
            onClick={() => addConstantToField(tableId, fieldId)}
            className="raised-button flex items-center gap-xs px-2 py-1 text-2xs rounded-[var(--radius-sm)] bg-secondary text-secondary-foreground border border-border"
          >
            <PlusIcon className="w-3 h-3" />
            <span>{str("properties.field.constants.add")}</span>
          </button>
        )}
      </div>

      {/* Тело */}
      <div className="flex flex-col gap-xs">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-xs">
            <input
              type="text"
              value={item.value}
              disabled={isReadOnly}
              placeholder={str("properties.field.constants.placeholder")}
              onChange={(e) => updateConstantValue(tableId, fieldId, item.id, e.target.value)}
              className="flex-1 px-2 py-1 text-xs rounded-[var(--radius-sm)] border border-border bg-background text-foreground outline-none disabled:opacity-60"
            />
            {!isReadOnly && (
              <button
                type="button"
                aria-label={str("properties.field.constants.delete")}
                onClick={() => deleteConstantFromField(tableId, fieldId, item.id)}
                className="flex items-center justify-center w-6 h-6 rounded-[var(--radius-sm)] text-indicator-danger hover:bg-muted"
              >
                <CloseIcon className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}