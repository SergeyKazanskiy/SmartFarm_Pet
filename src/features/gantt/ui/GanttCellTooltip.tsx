"use client";

import type { GanttCell, GanttTrack } from "../model/gantt.types";
import type { GanttLabels } from "../types/labels";
import { getCellSummary } from "../model/gantt.selectors";

/*
Компонент GanttCellTooltip отображает подсказку для ячейки графика Ганта.
Подсказка содержит информацию о треке, этапе, неделях, работах, ролях и документах.
Если ячейка пуста, отображается сообщение об отсутствии работ.
*/

interface Props {
  track: GanttTrack; // Трек, к которому принадлежит ячейка.
  cell: GanttCell | null; // Ячейка графика Ганта, содержащая работы, роли и документы.
  stageTitle: string; // Название этапа, к которому принадлежит ячейка.
  weeksLabel: string; // Метка для отображения диапазона недель, например "1–4 недели".
  labels: GanttLabels; // Локализованные строки для отображения в подсказке, такие как "Пусто", "Роли", "Документы".
}

// Rich-контент tooltip: работы, роли, документы.
export function GanttCellTooltip({ track, cell, stageTitle, weeksLabel, labels }: Props) {
  const summary = getCellSummary(cell);

  return (
    <div className="flex flex-col gap-1.5">
      <div>
        <b className="block text-xs leading-tight">{track.label}</b>
        <span className="block text-[10px] opacity-70">
          {weeksLabel} · {stageTitle}
        </span>
      </div>

      {summary.workCount === 0 ? (
        <p className="text-[11px] opacity-70">{labels.cellEmpty}</p>
      ) : (
        <>
          <ul className="flex flex-col gap-0.5">
            {cell?.works.map((work, i) => (
              <li key={i} className="text-[11px] leading-snug">· {work.title}</li>
            ))}
          </ul>
          {summary.roles.length > 0 && (
            <dl className="grid grid-cols-[64px_1fr] gap-x-2 gap-y-0.5 text-[10px]">
              <dt className="opacity-60">{labels.cellRoles}</dt>
              <dd>{summary.roles.join(" · ")}</dd>
            </dl>
          )}
          {summary.documents.length > 0 && (
            <dl className="grid grid-cols-[64px_1fr] gap-x-2 gap-y-0.5 text-[10px]">
              <dt className="opacity-60">{labels.cellDocuments}</dt>
              <dd>{summary.documents.join(" · ")}</dd>
            </dl>
          )}
        </>
      )}
    </div>
  );
}