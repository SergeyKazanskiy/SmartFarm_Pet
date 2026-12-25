"use client";

// Диспатчер контента задачи: traces → TraceList; иначе — пустое состояние.

import type { RoleTask } from "../../../types";
import { useInstallLabels } from "../../../hooks/useInstallLabels";
import { TraceList } from "./TraceList";

interface Props {
  role: RoleTask;
}

export function TaskContent({ role }: Props) {
  const labels = useInstallLabels();

  if (role.task.data.kind === "traces") {
    return <TraceList roleId={role.id} traces={role.task.data.traces} />;
  }
  return (
    <div className="h-full flex items-center justify-center p-6 text-center">
      <span className="text-xs text-muted-foreground">{labels.emptyTask}</span>
    </div>
  );
}