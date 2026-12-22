"use client";

import type { GanttCell, GanttRow as GanttRowModel, GanttTrack, GanttTrackSegment } from "../types/types";
import type { GanttLabels } from "../types/labels";
import { GanttSegmentView } from "./GanttSegmentView";
import { GANTT_LIFECYCLE_COLORS, GANTT_FALLBACK_COLOR } from "../types/colors";

/**
 * Строка графика: sticky-метка слева + track с сеткой и сегментами.
 * Треки внутри строки раскладываются по вертикальным lane'ам (main над prep).
 * Подпись shortLabel показывается только у самого длинного куска дорожки —
 * иначе один и тот же трек подписывается в каждом сегменте и выглядит как дубль.
 */

interface Props {
  row: GanttRowModel;
  segmentsByTrack: Record<string, GanttTrackSegment[]>;
  stagesById: Map<string, { title: string }>;
  totalWeeks: number;
  weekWidth: number;
  tickEvery: number;
  selectedStageId: string | null;
  labels: GanttLabels;
  getCell: (stageId: string, lifecycleId: string) => GanttCell | null;
  onSegmentClick?: (segment: GanttTrackSegment, cell: GanttCell | null) => void;
}

const TOP_PAD = 6;
const BOTTOM_PAD = 6;
const MAIN_LANE_H = 20;
const PREP_LANE_H = 8;
const PREP_GAP_AFTER_MAIN = 4;

export function GanttRowView({
  row, segmentsByTrack, stagesById, totalWeeks, weekWidth, tickEvery,
  selectedStageId, labels, getCell, onSegmentClick,
}: Props) {
  const color = GANTT_LIFECYCLE_COLORS[row.lifecycle.id] ?? GANTT_FALLBACK_COLOR;

  const mainTracks = row.tracks.filter((t) => t.kind === "main");
  const prepTracks = row.tracks.filter((t) => t.kind === "prep");
  const mainCount = mainTracks.length;
  const prepCount = prepTracks.length;

  const contentHeight =
    TOP_PAD +
    mainCount * MAIN_LANE_H +
    (prepCount > 0 ? PREP_GAP_AFTER_MAIN + prepCount * PREP_LANE_H : 0) +
    BOTTOM_PAD;
  const rowHeight = Math.max(44, contentHeight);

  const getTrackTop = (track: GanttTrack): number => {
    if (track.kind === "main") {
      const idx = mainTracks.findIndex((t) => t.id === track.id);
      return TOP_PAD + idx * MAIN_LANE_H;
    }
    const idx = prepTracks.findIndex((t) => t.id === track.id);
    return TOP_PAD + mainCount * MAIN_LANE_H + PREP_GAP_AFTER_MAIN + idx * PREP_LANE_H;
  };

  const ticks: number[] = [];
  for (let w = 0; w < totalWeeks; w += tickEvery) ticks.push(w);

  return (
    <>
      {/* Метка жизненного цикла */}
      <div
        className="sticky left-0 z-10 flex items-baseline gap-1.5 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-2"
        style={{ height: rowHeight }}
      >
        <span
          className="h-2 w-2 shrink-0 translate-y-[-1px] rounded-full"
          style={{ backgroundColor: color }}
        />
        <b className="text-xs font-[var(--font-weight-medium)] leading-tight">
          {row.lifecycle.title}
        </b>
      </div>

      {/* Дорожка с сеткой и сегментами */}
      <div
        className="relative border-b border-[var(--color-border)] bg-[var(--color-surface)]/60"
        style={{ height: rowHeight }}
      >
        {ticks.map((w) => (
          <i
            key={w}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-px bg-[var(--color-border)]/50"
            style={{ left: `${(w / totalWeeks) * 100}%` }}
          />
        ))}

        {row.tracks.flatMap((track) => {
          const trackSegments = segmentsByTrack[track.id] ?? [];

          // Самый длинный сегмент дорожки — только он получает подпись shortLabel.
          // (При равенстве — первый.)
          const maxSpan = trackSegments.reduce((m, s) => Math.max(m, s.spanWeeks), 0);
          const longest = trackSegments.find((s) => s.spanWeeks === maxSpan);

          return trackSegments.map((segment) => {
            const cell = getCell(segment.stageId, track.lifecycleId);
            const stageTitle = stagesById.get(segment.stageId)?.title ?? segment.stageId;
            return (
              <GanttSegmentView
                key={`${track.id}:${segment.stageId}`}
                segment={segment}
                track={track}
                cell={cell}
                stageTitle={stageTitle}
                totalWeeks={totalWeeks}
                weekWidth={weekWidth}
                selected={selectedStageId === segment.stageId}
                labels={labels}
                top={getTrackTop(track)}
                showLabel={segment === longest}
                onClick={onSegmentClick ? () => onSegmentClick(segment, cell) : undefined}
              />
            );
          });
        })}
      </div>
    </>
  );
}