"use client";

// Список трасс задачи «Трассы». Без кнопки «+» (read-only).

import type { Trace } from "../../../types";
import { useInstallState } from "../../../stores/useInstallState";
import { useInstallLabels } from "../../../hooks/useInstallLabels";
import { TraceRow } from "./TraceRow";

interface Props {
  roleId: string;
  traces: Trace[];
}

export function TraceList({ roleId, traces }: Props) {
  const selectedTraceId = useInstallState((s) => s.selectedTraceId);
  const labels = useInstallLabels();

  return (
    <div className="flex flex-col gap-1 p-2">
      {traces.map((t) => (
        <TraceRow
          key={t.id}
          roleId={roleId}
          trace={t}
          isSelected={t.id === selectedTraceId}
        />
      ))}
      {traces.length === 0 && (
        <div className="px-2 py-4 text-center text-xs text-muted-foreground">
          {labels.noTraces}
        </div>
      )}
    </div>
  );
}