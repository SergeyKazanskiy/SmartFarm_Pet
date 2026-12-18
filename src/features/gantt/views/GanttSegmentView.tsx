"use client";

import type { CSSProperties } from "react";
import type { GanttCell, GanttTrack, GanttTrackSegment } from "../model/gantt.types";
import type { GanttLabels } from "../types/labels";
import { Tooltip } from "@/components/ui/tooltips/Tooltip";
import { GanttCellTooltip } from "./GanttCellTooltip";
import { GANTT_LIFECYCLE_COLORS, GANTT_FALLBACK_COLOR } from "../types/gantt-colors";
import { cn } from "@/utils/cn";

/*
    Компонент GanttSegmentView отображает сегмент полосы графика Ганта.
    * Сегмент может быть подготовительным (prep) или основным (main).
    * Для подготовительных сегментов отображается прозрачная полоса с диагональными линиями.
    * Для основных сегментов отображается цветная полоса с названием трека, если сегмент достаточно длинный.
    * При наведении на сегмент отображается подсказка с подробной информацией о треке, этапе и неделях.
    * Сегмент может быть выбранным, в этом случае отображается обводка.
    * Сегмент вычисляет свою позицию и ширину в процентах от общего количества недель.
*/

interface Props {
  segment: GanttTrackSegment;
  track: GanttTrack;
  cell: GanttCell | null;
  stageTitle: string;
  totalWeeks: number;
  selected: boolean;
  labels: GanttLabels;
  onClick?: () => void;
}

// Сегмент полосы (main/prep), нарезанный по этапам. С tooltip внутри.
export function GanttSegmentView({
  segment, track, cell, stageTitle, totalWeeks, selected, labels, onClick,
}: Props) {
  const color = GANTT_LIFECYCLE_COLORS[track.lifecycleId] ?? GANTT_FALLBACK_COLOR;
  const isPrep = track.kind === "prep";
  const weeksLabel = `${segment.startWeek + 1}–${segment.startWeek + segment.spanWeeks} ${labels.weekSuffix}`;

  return (
    <Tooltip id={`${segment.trackId}:${segment.stageId}`} content={
      <GanttCellTooltip
        track={track}
        cell={cell}
        stageTitle={stageTitle}
        weeksLabel={weeksLabel}
        labels={labels}
      />
    }>
      <button
        type="button"
        onClick={onClick}
        aria-label={`${track.label} · ${weeksLabel} · ${stageTitle}`}
        className={cn(
          "absolute",
          isPrep
            ? "h-2 rounded-[var(--radius-sm)] border opacity-60 hover:opacity-100"
            : "h-5 hover:opacity-90",
          !isPrep && segment.isFirst && "rounded-l-[var(--radius-sm)]",
          !isPrep && segment.isLast && "rounded-r-[var(--radius-sm)]",
          selected && "ring-2 ring-[var(--color-primary)]",
          "transition-opacity duration-150",
        )}
        style={{
          left: `${(segment.startWeek / totalWeeks) * 100}%`,
          width: `${(segment.spanWeeks / totalWeeks) * 100}%`,
          top: isPrep ? 30 : 6,
          backgroundColor: isPrep ? "transparent" : color,
          borderColor: color,
          backgroundImage: isPrep
            ? `repeating-linear-gradient(135deg, ${color} 0 2px, rgba(255,255,255,0.6) 2px 5px)`
            : undefined,
        } as CSSProperties}
      >
        {!isPrep && segment.spanWeeks >= 3 && (
          <span className="pointer-events-none absolute inset-0 truncate px-1.5 text-[10px] leading-5 text-white">
            {track.shortLabel}
          </span>
        )}
      </button>
    </Tooltip>
  );
}