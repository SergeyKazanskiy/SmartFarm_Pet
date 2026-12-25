"use client";

// Виджет «Телефон»: шапка, описание, контент, панель инструментов (всегда в work).

import type { RoleTask, DesignAsset } from "../../types";
import { useDesignerState } from "../../stores/useDesignerState";
import { useDesignerLabels } from "../../hooks/useDesignerLabels";
import { PhoneHeader } from "./components/PhoneHeader";
import { TaskDescription } from "./components/TaskDescription";
import { TaskContent } from "./components/TaskContent";
import { EditPanel } from "./components/EditPanel";
import { cn } from "@/utils/cn";

/**
 * «Телефон»: шапка + описание + скролл-контент + панель инструментов внизу.
 */

interface Props {
  role?: RoleTask;
  onSave?: (asset: DesignAsset) => void;
  className?: string;
}

export function Phone({ role, onSave, className }: Props) {
  const mode = useDesignerState((s) => s.mode);
  const selectedTraceId = useDesignerState((s) => s.selectedTraceId);
  const labels = useDesignerLabels();

  if (!role) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-xs text-muted-foreground">
        {labels.selectRole}
      </div>
    );
  }

  const trace =
    role.task.data.kind === "traces" && selectedTraceId
      ? role.task.data.traces.find((t) => t.id === selectedTraceId)
      : undefined;

  return (
    <div
      className={cn(
        "flex-1 flex flex-col min-h-0 overflow-hidden",
        "rounded-[var(--radius-lg)] border border-border",
        "bg-surface shadow-[var(--shadow-md)]",
        className,
      )}
    >
      {/* Шапка */}
      <PhoneHeader role={role} onSave={onSave} />

      {/* Описание */}
      <TaskDescription roleId={role.id} description={role.task.description} />

      {/* Контент (скролл) */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <TaskContent role={role} />
      </div>

      {/* Панель инструментов (всегда открыта в work) */}
      {mode === "work" && <EditPanel trace={trace} />}
    </div>
  );
}

export type { Props as PhoneProps };