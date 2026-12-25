"use client";

// Строка трассы: [цвет-полоска] A → B · 100мм [☑].
// Клик по полоске — выбрать (подсветка на плане). Чекбокс — тоггл done (work).

import type { Trace } from "../../../types";
import { TRACE_COLOR_VARS } from "../../../types";
import { formatTraceLabel } from "../../../utils";
import { useInstallState } from "../../../stores/useInstallState";
import {
  handleSelectTrace,
  handleToggleTraceDone,
} from "../../../stores/actions/install.actions";
import { CheckIcon } from "../../../components/icons";
import { cn } from "@/utils/cn";

interface Props {
  roleId: string;
  trace: Trace;
  isSelected: boolean;
}

export function TraceRow({ roleId, trace, isSelected }: Props) {
  const mode = useInstallState((s) => s.mode);
  const canToggle = mode === "work";
  const color = TRACE_COLOR_VARS[trace.colorIndex] ?? TRACE_COLOR_VARS[0];

  return (
    <div
      className={cn(
        "flex items-center gap-2 px-2 py-1.5",
        "rounded-[var(--radius-sm)] border border-border",
        "bg-surface transition-colors duration-fast",
        isSelected ? "border-primary bg-accent/20" : "hover:bg-accent/10",
      )}
    >
      {/* Полоска цвета — хит-зона выбора */}
      <span
        onClick={() => handleSelectTrace(trace.id)}
        style={{ backgroundColor: color }}
        className={cn("w-2 h-5 rounded-[var(--radius-xs)] shrink-0 cursor-pointer", trace.done && "opacity-100")}
      />

      {/* Подпись */}
      <span className={cn("flex-1 text-xs font-[var(--font-weight-medium)] truncate", trace.done ? "text-foreground" : "text-muted-foreground")}>
        {formatTraceLabel(trace)}
      </span>

      {/* Чекбокс (только work) */}
      {canToggle && (
        <button
          type="button"
          onClick={() => handleToggleTraceDone(roleId, trace.id)}
          className={cn(
            "w-4 h-4 flex items-center justify-center shrink-0",
            "rounded-[var(--radius-xs)] border border-border transition-colors duration-fast",
            trace.done ? "bg-primary text-primary-foreground" : "bg-transparent",
          )}
          aria-label="Отметить выполненной"
        >
          {trace.done && <CheckIcon className="w-3 h-3" />}
        </button>
      )}
    </div>
  );
}