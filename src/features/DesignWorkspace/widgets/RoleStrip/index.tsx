"use client";

// Виджет горизонтального ряда ролей (верхняя зона левой колонки).
// Рендерит карточки ролей, placeholder (edit) и пикер добавления.

import { useState } from "react";
import type { RoleTask } from "../../types";
import { useDesignerState } from "../../stores/useDesignerState";
import { useDesignerLabels } from "../../hooks/useDesignerLabels";
import { RoleCard } from "./components/RoleCard";
import { RolePlaceholder } from "./components/RolePlaceholder";
import { RolePicker } from "./components/RolePicker";
import { cn } from "@/utils/cn";

/**
 * Горизонтальный ряд ролей. Прокрутка по X при переполнении.
 * В edit показывает RolePlaceholder + открывает RolePicker.
 */

interface Props {
  roles: RoleTask[];  // Список ролей
  className?: string; // Доп. классы
}

export function RoleStrip({ roles, className }: Props) {
  const selectedRoleId = useDesignerState((s) => s.selectedRoleId);
  const labels = useDesignerLabels();
  const [pickerAnchor, setPickerAnchor] = useState<{ x: number; y: number } | null>(null);

  return (
    <div className={cn("flex items-center h-full gap-1 px-2 overflow-x-auto", className)}>
      {/* Роли */}
      {roles.map((role) => (
        <RoleCard key={role.id} role={role} isSelected={role.id === selectedRoleId} />
      ))}

      {/* Пустое состояние — если ролей нет */}
      {roles.length === 0 && (
        <span className="text-xs text-muted-foreground px-2">{labels.emptyRole}</span>
      )}

      {/* Плейсхолдер добавления (только edit) */}
      <RolePlaceholder onClick={(anchor) => setPickerAnchor(anchor)} />

      {/* Пикер roleKey */}
      {pickerAnchor && (
        <RolePicker anchor={pickerAnchor} onClose={() => setPickerAnchor(null)} />
      )}
    </div>
  );
}

export type { Props as RoleStripProps };