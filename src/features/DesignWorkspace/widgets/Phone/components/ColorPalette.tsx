"use client";

// Палитра из 6 цветов — вертикальный столбец квадратиков.
// Клик — выбрать цвет выбранной трассы.

import type { Trace } from "../../../types";
import { TRACE_COLOR_BG_CLASSES } from "../../../types";
import { useDesignerState } from "../../../stores/useDesignerState";
import { handleSetTraceColor } from "../../../stores/actions/designer.actions";
import { cn } from "@/utils/cn";

/**
 * Вертикальная палитра: 6 квадратов друг под другом.
 */

interface Props {
  trace: Trace; // Выбранная трасса
}

export function ColorPalette({ trace }: Props) {
  const selectedRoleId = useDesignerState((s) => s.selectedRoleId);
  if (!selectedRoleId) return null;

  return (
    <div className="flex flex-col items-center gap-1">
      {TRACE_COLOR_BG_CLASSES.map((bg, i) => (
        <button
          key={bg}
          type="button"
          onClick={() => handleSetTraceColor(selectedRoleId, trace.id, i)}
          className={cn(
            "w-5 h-5 rounded-[var(--radius-xs)] border border-border",
            bg,
            "transition-transform duration-fast hover:scale-110",
            i === trace.colorIndex && "ring-2 ring-primary ring-offset-1 ring-offset-surface",
          )}
          data-interactive
        />
      ))}
    </div>
  );
}