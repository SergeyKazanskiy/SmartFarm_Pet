"use client";

import type { GanttStageBand } from "../model/gantt.types";
import type { GanttLabels } from "../types/labels";
import { cn } from "@/utils/cn";

/*
Компонент GanttBands отображает полосы этапов оплаты на графике Ганта.
Каждая полоса представляет этап с его порядковым номером, весом и диапазоном недель.
Полосы окрашиваются в чередующиеся цвета для лучшей читаемости.
При наведении на полосу отображается подсказка с подробной информацией об этапе.
*/

interface Props {
  bands: GanttStageBand[];
  totalWeeks: number;
  labels: GanttLabels;
}

// Полосы этапов оплаты: номер, вес, диапазон недель.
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
            <i className="text-[10px] not-italic text-[var(--color-muted-foreground)]">
              {band.stage.weightPct}%
            </i>
          </div>
          <span className="truncate text-[10px] text-[var(--color-muted-foreground)]">
            {band.stage.weekStart}–{band.stage.weekEnd}
          </span>
        </div>
      ))}
    </div>
  );
}