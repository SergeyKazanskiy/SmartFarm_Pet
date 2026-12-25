"use client";

// Список трасс под описанием. Кнопка «+» внизу (work). Подсветка дублей.

import type { Trace } from "../../../types";
import { findDuplicateTraceIds } from "../../../utils";
import { useDesignerState } from "../../../stores/useDesignerState";
import { useDesignerLabels } from "../../../hooks/useDesignerLabels";
import { handleAddTrace } from "../../../stores/actions/designer.actions";
import { TraceRow } from "./TraceRow";
import { PlusIcon } from "../../../components/icons";
import { cn } from "@/utils/cn";

/**
 * Список трасс задачи «Трассы». Клик — выбор. «+» внизу — добавить.
 */

interface Props {
  roleId: string;    // ID роли
  traces: Trace[];   // Список трасс
}

export function TraceList({ roleId, traces }: Props) {
  const mode = useDesignerState((s) => s.mode);
  const selectedTraceId = useDesignerState((s) => s.selectedTraceId);
  const labels = useDesignerLabels();
  const canEdit = mode === "work";

  const dupIds = findDuplicateTraceIds(traces);

  const handleAdd = () => {
    const vp = useDesignerState.getState().viewport;
    const cx = vp.x + vp.w / 2;
    const cy = vp.y + vp.h / 2;
    handleAddTrace(roleId, cx, cy);
  };

  return (
    <div className="flex flex-col gap-1 p-2">
      {/* Список трасс */}
      {traces.map((t) => (
        <TraceRow
          key={t.id}
          roleId={roleId}
          trace={t}
          isSelected={t.id === selectedTraceId}
          isDuplicate={dupIds.has(t.id)}
        />
      ))}

      {/* Пустое состояние */}
      {traces.length === 0 && (
        <div className="px-2 py-4 text-center text-xs text-muted-foreground">
          {labels.noTraces}
          <div className="mt-1 opacity-80">{labels.emptyTracesHint}</div>
        </div>
      )}

      {/* Кнопка «+» (work) */}
      {canEdit && (
        <button
          type="button"
          onClick={handleAdd}
          className={cn(
            "mt-1 w-full h-7 flex items-center justify-center gap-1",
            "rounded-[var(--radius-sm)] border border-dashed border-border",
            "text-muted-foreground hover:text-foreground hover:bg-accent/20",
            "transition-colors duration-fast",
          )}
          aria-label={labels.addTrace}
          data-interactive
        >
          <PlusIcon className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}