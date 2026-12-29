"use client";

import { useModelDesignerData } from "../stores/useModelDesignerData";
import { useModelDesignerState } from "../stores/useModelDesignerState";
import { TableFieldsSection } from "./properties/TableFieldsSection";
import { FieldEditorSection } from "./properties/FieldEditorSection";
import { useTranslations } from "../hooks/useTranslations";
import { cn } from "@/utils/cn";

/**
 * Правая панель свойств: диспетчер между списком полей таблицы и редактором поля.
 */

interface Props {
  className?: string; // Дополнительные классы панели
}

export function PropertiesView({ className }: Props) {
  const { str } = useTranslations();
  const tables = useModelDesignerData((s) => s.tables);
  const mode = useModelDesignerState((s) => s.mode);
  const selection = useModelDesignerState((s) => s.selection);

  const isReadOnly = mode === "view";
  const selectedTable = selection ? tables.find((t) => t.id === selection.tableId) : undefined;
  const selectedField =
    selection?.kind === "field"
      ? selectedTable?.data.fields.find((f) => f.id === selection.fieldId)
      : undefined;

  return (
    <aside
      data-material="none"
      className={cn(
        "w-[300px] shrink-0 h-full border-l border-border bg-surface text-foreground",
        "flex flex-col gap-md p-4 overflow-y-auto",
        className,
      )}
    >
      {/* Шапка */}
      <div className="flex items-center justify-between border-b border-border pb-2">
        <h2 className="text-sm font-[var(--font-weight-semibold)]">{str("properties.title")}</h2>
      </div>

      {/* Тело */}
      {!selectedTable && <p className="text-xs text-muted-foreground">{str("properties.empty")}</p>}

      {selectedTable && selection?.kind === "table" && (
        <TableFieldsSection tableId={selectedTable.id} data={selectedTable.data} isReadOnly={isReadOnly} />
      )}

      {selectedTable && selectedField && (
        <FieldEditorSection
          tableId={selectedTable.id}
          tableTitle={selectedTable.data.title}
          field={selectedField}
          isReadOnly={isReadOnly}
        />
      )}
    </aside>
  );
}