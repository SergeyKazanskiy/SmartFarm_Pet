"use client";

import { useState } from "react";
import { Handle, Position } from "@xyflow/react";
import { CloseIcon } from "../icons";
import { HANDLE_SOURCE_PREFIX, HANDLE_TARGET_PREFIX } from "../../types/constants";
import type { TableField } from "../../types/models";
import { cn } from "@/utils/cn";

/**
 * Строка поля внутри таблицы: handles связей, выбор поля и удаление по hover.
 */

interface Props {
  field: TableField; // Данные поля
  isSelected: boolean; // Выбрано ли поле в панели свойств
  canDelete: boolean; // Можно ли удалить поле в текущем режиме
  deleteAriaLabel: string; // Подпись кнопки удаления
  onSelect: () => void; // Выбрать поле
  onDelete: () => void; // Удалить поле
}

export function TableFieldRow({ field, isSelected, canDelete, deleteAriaLabel, onSelect, onDelete }: Props) {
  const [hovered, setHovered] = useState(false); // Наведение на строку поля

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative flex items-center justify-between gap-sm px-3 py-1.5 text-xs cursor-pointer",
        isSelected ? "bg-accent text-accent-foreground" : "hover:bg-muted",
      )}
    >
      {/* Левый handle */}
      <Handle
        type="target"
        position={Position.Left}
        id={`${HANDLE_TARGET_PREFIX}${field.id}`}
        className="!w-2 !h-2 !bg-primary !border-border"
      />

      {/* Название и тип */}
      <span className="truncate font-[var(--font-weight-medium)]">{field.name}</span>
      <div className="flex items-center gap-xs shrink-0">
        <span className="text-2xs text-muted-foreground">{field.type}</span>
        {canDelete && hovered && (
          <button
            type="button"
            aria-label={deleteAriaLabel}
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="flex items-center justify-center w-4 h-4 rounded-[var(--radius-xs)] text-indicator-danger hover:bg-popover"
          >
            <CloseIcon className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Правый handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${HANDLE_SOURCE_PREFIX}${field.id}`}
        className="!w-2 !h-2 !bg-primary !border-border"
      />
    </div>
  );
}