"use client";

import type { GanttCell, GanttTrack } from "../types/types";
import type { GanttLabels } from "../types/labels";
import { getCellSummary } from "../stores/selectors";

/**
 * Rich-контент подсказки: работы, роли, документы.
 * Явные min/max-width: иначе внутри тултипа текст сжимается в столбик.
 */

interface Props {
  track: GanttTrack;
  cell: GanttCell | null;
  stageTitle: string;
  weeksLabel: string;
  labels: GanttLabels;
}

export function GanttCellTooltip({ track, cell, stageTitle, weeksLabel, labels }: Props) {
  const summary = getCellSummary(cell);

  return (
    <div className="flex min-w-[200px] max-w-[320px] flex-col gap-1.5">
      {/* Заголовок */}
      <div>
        <b className="block text-xs leading-tight">{track.label}</b>
        <span className="block whitespace-nowrap text-2xs opacity-70">
          {weeksLabel} · {stageTitle}
        </span>
      </div>

      {/* Тело */}
      {summary.workCount === 0 ? (
        <p className="whitespace-nowrap text-xs opacity-70">{labels.cellEmpty}</p>
      ) : (
        <>
          <ul className="flex flex-col gap-0.5">
            {cell?.works.map((work, i) => (
              <li key={i} className="text-xs leading-snug">· {work.title}</li>
            ))}
          </ul>
          {summary.roles.length > 0 && (
            <dl className="grid grid-cols-[64px_1fr] gap-x-2 gap-y-0.5 text-2xs">
              <dt className="opacity-60">{labels.cellRoles}</dt>
              <dd>{summary.roles.join(" · ")}</dd>
            </dl>
          )}
          {summary.documents.length > 0 && (
            <dl className="grid grid-cols-[64px_1fr] gap-x-2 gap-y-0.5 text-2xs">
              <dt className="opacity-60">{labels.cellDocuments}</dt>
              <dd>{summary.documents.join(" · ")}</dd>
            </dl>
          )}
        </>
      )}
    </div>
  );
}