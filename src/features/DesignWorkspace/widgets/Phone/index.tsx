"use client";

// Виджет «Телефон»: корпус-смартфон фиксированной высоты (заполняет пространство
// от панели ролей до низа). Внутри: спикер, шапка, описание, скролл-контент,
// панель инструментов (прижата к низу), нижний индикатор.

import type { RoleTask, DesignAsset } from "../../types";
import { useDesignerState } from "../../stores/useDesignerState";
import { useDesignerLabels } from "../../hooks/useDesignerLabels";
import { PhoneHeader } from "./components/PhoneHeader";
import { TaskDescription } from "./components/TaskDescription";
import { TaskContent } from "./components/TaskContent";
import { EditPanel } from "./components/EditPanel";
import { cn } from "@/utils/cn";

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
        // Корпус: фикс. высота (flex-1), скруглённые углы, двойной бордер
        "flex-1 flex flex-col min-h-0 overflow-hidden",
        "rounded-[28px] border-2 border-border",
        "bg-surface shadow-[var(--shadow-lg)]",
        "mx-2 my-2",
        className,
      )}
    >
      {/* Спикер (декоративный) */}
      <div className="flex items-center justify-center pt-2 pb-1 shrink-0">
        <div className="w-14 h-1 rounded-full bg-border" />
      </div>

      {/* Шапка */}
      <PhoneHeader role={role} onSave={onSave} />

      {/* Описание */}
      <TaskDescription roleId={role.id} description={role.task.description} />

      {/* Контент — скролл (занимает всё до панели) */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <TaskContent role={role} />
      </div>

      {/* Панель инструментов — прижата к низу, всегда открыта в work */}
      {mode === "work" && <EditPanel trace={trace} />}

      {/* Нижний индикатор (декоративный) */}
      <div className="flex items-center justify-center pt-1 pb-2 shrink-0">
        <div className="w-24 h-1 rounded-full bg-border" />
      </div>
    </div>
  );
}

export type { Props as PhoneProps };