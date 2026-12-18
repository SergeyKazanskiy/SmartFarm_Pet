"use client";

import type { GanttCell, GanttRow as GanttRowModel, GanttTrackSegment } from "../model/gantt.types";
import type { GanttLabels } from "../types/labels";
import { GanttSegmentView } from "./GanttSegmentView";
import { GANTT_LIFECYCLE_COLORS, GANTT_FALLBACK_COLOR } from "../types/gantt-colors";

/*
Компонент GanttRowView отображает строку графика Ганта.
* Строка состоит из двух частей: слева — sticky-метка с названием жизненного цикла, справа — дорожки с сеткой и сегментами.
* Сегменты нарезаются по этапам и отображаются в соответствии с их позициями и шириной.
* При клике на сегмент вызывается callback onSegmentClick с информацией о сегменте и ячейке.
* Строка может иметь разную высоту в зависимости от наличия подготовительных задач (prep).
*/

interface Props {
  row: GanttRowModel;
  segmentsByTrack: Record<string, GanttTrackSegment[]>;
  stagesById: Map<string, { title: string }>;
  totalWeeks: number;
  tickEvery: number;
  selectedStageId: string | null;
  labels: GanttLabels;
  getCell: (stageId: string, lifecycleId: string) => GanttCell | null;
  onSegmentClick?: (segment: GanttTrackSegment, cell: GanttCell | null) => void;
}

// Строка: sticky-метка слева + track с сеткой и сегментами.
export function GanttRowView({
  row, segmentsByTrack, stagesById, totalWeeks, tickEvery,
  selectedStageId, labels, getCell, onSegmentClick,
}: Props) {
  const color = GANTT_LIFECYCLE_COLORS[row.lifecycle.id] ?? GANTT_FALLBACK_COLOR;
  const rowHeight = row.hasPrep ? 64 : 44;

  const ticks: number[] = [];
  for (let w = 0; w < totalWeeks; w += tickEvery) ticks.push(w);

  return (
    <>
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

        {row.tracks.flatMap((track) =>
          (segmentsByTrack[track.id] ?? []).map((segment) => {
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
                selected={selectedStageId === segment.stageId}
                labels={labels}
                onClick={onSegmentClick ? () => onSegmentClick(segment, cell) : undefined}
              />
            );
          }),
        )}
      </div>
    </>
  );
}