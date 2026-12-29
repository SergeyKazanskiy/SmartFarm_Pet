"use client";

import type { NodeProps } from "@xyflow/react";
import { useModelDesignerState } from "../stores/useModelDesignerState";
import { addFieldToTable, deleteFieldFromTable, renameTable } from "../stores/actions";
import { useTranslations } from "../hooks/useTranslations";
import { TableHeader } from "./table/TableHeader";
import { TableFieldRow } from "./table/TableFieldRow";
import { TableAddFieldButton } from "./table/TableAddFieldButton";
import type { FlowTableNode } from "../types/models";
import { cn } from "@/utils/cn";

/**
 * Нода таблицы ReactFlow (ширина 165px — на четверть уже прежних 220px).
 */

interface Props extends NodeProps<FlowTableNode> {
  // Наследуем стандартные пропсы ноды ReactFlow для таблицы
}

export function TableNode({ id, data }: Props) {
  const { str } = useTranslations();
  const mode = useModelDesignerState((s) => s.mode);
  const selection = useModelDesignerState((s) => s.selection);
  const setSelection = useModelDesignerState((s) => s.setSelection);
  const openMenu = useModelDesignerState((s) => s.openMenu);
  const renameTarget = useModelDesignerState((s) => s.renameTarget);
  const stopRename = useModelDesignerState((s) => s.stopRename);

  const canEdit = mode === "edit";
  const isTableSelected = selection?.kind === "table" && selection.tableId === id;
  const isRenaming = renameTarget?.kind === "table" && renameTarget.id === id;
  const visibleFields = data.fields.filter((f) => f.visible);

  return (
    <div
      data-material="none"
      className={cn(
        "w-[165px] min-w-[165px] rounded-[var(--radius-md)] border bg-surface text-foreground",
        "shadow-[var(--shadow-md)] overflow-visible",
        isTableSelected ? "border-primary" : "border-border",
      )}
    >
      {/* Шапка */}
      <TableHeader
        title={data.title}
        canEdit={canEdit}
        isRenaming={isRenaming}
        menuAriaLabel={str("table.ariaMenu")}
        onSelect={() => setSelection({ kind: "table", tableId: id })}
        onOpenMenu={(anchor) => openMenu({ kind: "table", id }, anchor)}
        onCommitRename={(title) => {
          renameTable(id, title);
          stopRename();
        }}
        onCancelRename={stopRename}
      />

      {/* Тело */}
      <div className="flex flex-col divide-y divide-border">
        {visibleFields.map((field) => (
          <TableFieldRow
            key={field.id}
            field={field}
            isSelected={selection?.kind === "field" && selection.tableId === id && selection.fieldId === field.id}
            canDelete={canEdit && !field.isSystem}
            deleteAriaLabel={str("table.deleteField")}
            onSelect={() => setSelection({ kind: "field", tableId: id, fieldId: field.id })}
            onDelete={() => deleteFieldFromTable(id, field.id)}
          />
        ))}
      </div>

      {/* Подвал */}
      {canEdit && (
        <TableAddFieldButton
          ariaLabel={str("table.addField")}
          onClick={() => addFieldToTable(id)}
        />
      )}
    </div>
  );
}