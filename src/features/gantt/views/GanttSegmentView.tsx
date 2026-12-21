"use client";

import type { CSSProperties } from "react";
import type { GanttCell, GanttTrack, GanttTrackSegment } from "../types/types";
import type { GanttLabels } from "../types/labels";
import { Tooltip } from "@/components/ui/tooltips/Tooltip";
import { GanttCellTooltip } from "./GanttCellTooltip";
import { GANTT_LIFECYCLE_COLORS, GANTT_FALLBACK_COLOR } from "../types/colors";
import { cn } from "@/utils/cn";

/**
 * Сегмент полосы (main/prep), нарезанный по этапам. С tooltip внутри.
 * Цвета — из данных (GANTT_LIFECYCLE_COLORS), текст на цветной полосе — primary-foreground.
 */

interface Props {
  segment: GanttTrackSegment; // данные сегмента (startWeek, spanWeeks, stageId, trackId, isFirst, isLast)
  track: GanttTrack; // данные дорожки (label, shortLabel, kind, lifecycleId)
  cell: GanttCell | null; // данные ячейки (mark, works) для tooltip
  stageTitle: string; // заголовок этапа (для tooltip)
  totalWeeks: number; // общее количество недель в графике (для расчета ширины сегмента)
  selected: boolean; // выбран ли сегмент (для подсветки)
  labels: GanttLabels; // подписи для локализации (для tooltip)
  onClick?: () => void;
}

export function GanttSegmentView({
  segment, track, cell, stageTitle, totalWeeks, selected, labels, onClick,
}: Props) {
  const color = GANTT_LIFECYCLE_COLORS[track.lifecycleId] ?? GANTT_FALLBACK_COLOR;
  const isPrep = track.kind === "prep";
  const weeksLabel = `${segment.startWeek + 1}–${segment.startWeek + segment.spanWeeks} ${labels.weekSuffix}`;

  return (
    <Tooltip
      id={`${segment.trackId}:${segment.stageId}`}
      content={
        <GanttCellTooltip
          track={track}
          cell={cell}
          stageTitle={stageTitle}
          weeksLabel={weeksLabel}
          labels={labels}
        />
      }
    >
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
          "transition-opacity duration-fast",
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
          <span className="pointer-events-none absolute inset-0 truncate px-1.5 text-2xs leading-5 text-primary-foreground">
            {track.shortLabel}
          </span>
        )}
      </button>
    </Tooltip>
  );
}