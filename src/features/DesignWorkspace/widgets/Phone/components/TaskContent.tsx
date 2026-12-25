"use client";

// Диспатчер контента задачи по kind. В edit-режиме — заглушка «настройка формы».

import type { RoleTask } from "../../../types";
import { useDesignerState } from "../../../stores/useDesignerState";
import { useDesignerLabels } from "../../../hooks/useDesignerLabels";
import { TraceList } from "./TraceList";
import { cn } from "@/utils/cn";

/**
 * Содержимое задачи: для traces — список трасс; иначе — заглушка.
 * В edit-режиме — заглушка «настройка формы» (сам UI конфига — позже).
 */

interface Props {
  role: RoleTask; // Роль-задача
}

export function TaskContent({ role }: Props) {
  const mode = useDesignerState((s) => s.mode);
  const labels = useDesignerLabels();

  // В edit — конфиг-заглушка
  if (mode === "edit") {
    return (
      <div className={cn("h-full flex items-center justify-center p-6 text-center")}>
        <span className="text-xs text-muted-foreground">{labels.editPanelStub}</span>
      </div>
    );
  }

  // traces → список трасс
  if (role.task.data.kind === "traces") {
    return <TraceList roleId={role.id} traces={role.task.data.traces} />;
  }

  // прочее → пустое состояние
  return (
    <div className="h-full flex items-center justify-center p-6 text-center">
      <span className="text-xs text-muted-foreground">{labels.emptyTask}</span>
    </div>
  );
}