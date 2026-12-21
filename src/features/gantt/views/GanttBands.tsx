"use client";

import type { GanttStageBand } from "../types/types";
import type { GanttLabels } from "../types/labels";
import { cn } from "@/utils/cn";

/**
 * Полосы этапов оплаты: номер, вес, диапазон недель. Чередующийся фон.
 */

interface Props {
  bands: GanttStageBand[]; // Полосы этапов оплаты, вычисленные в селекторе.
  totalWeeks: number; // Количество недель в графике, нужно для вычисления ширины полосы.
  labels: GanttLabels; // Локализованные подписи для тултипов и префиксов.
}

export function GanttBands({ bands, labels }: Props) {
  return (
    <div className="relative h-14 border-b border-[var(--color-border)] bg-[var(--color-muted)]/30">
      {bands.map((band, i) => (
        <div
          key={band.stageId}
          title={`${labels.stagePrefix} ${band.stage.order}. ${band.stage.title} · ${band.stage.weekStart}–${band.stage.weekEnd} ${labels.weekSuffix} · ${band.stage.weightPct}%`}
          className={cn(
            "absolute inset-y-0 flex flex-col justify-between gap-0.5 px-1.5 py-1.5",
            "border-l border-[var(--color-border)]",
            i % 2 === 1 && "bg-[var(--color-muted)]/40",
          )}
          style={{ left: `${band.leftPct}%`, width: `${band.widthPct}%` }}
        >
          <div className="flex items-baseline gap-1 overflow-hidden">
            <b className="text-xs font-[var(--font-weight-semibold)]">{band.stage.order}</b>
            <i className="text-2xs not-italic text-[var(--color-muted-foreground)]">
              {band.stage.weightPct}%
            </i>
          </div>
          <span className="truncate text-2xs text-[var(--color-muted-foreground)]">
            {band.stage.weekStart}–{band.stage.weekEnd}
          </span>
        </div>
      ))}
    </div>
  );
}