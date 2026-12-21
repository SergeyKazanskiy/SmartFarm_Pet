"use client";

import { useEffect, useMemo } from "react";
import { actions } from "./stores/actions";
import { useGanttData } from "./stores/useGanttData";
import { useGanttState } from "./stores/useGanttState";
import { getRows, getSegmentsByTrack, getStageBands } from "./stores/selectors";
import type { GanttCell, GanttMilestone, GanttPayload, GanttTrackSegment } from "./types/types";
import { GanttChart } from "./views/GanttChart";
import { useGanttLabels } from "./hooks/useGanttLabels";
import { mergeLabels, type GanttLabels } from "./types/labels";

// ─── Публичный API ───
export { GanttChart } from "./views/GanttChart";
export { mergeLabels, buildGanttLabels } from "./types/labels";
export type { GanttLabels } from "./types/labels";
export { actions } from "./stores/actions";
export { useGanttData } from "./stores/useGanttData";
export { useGanttState } from "./stores/useGanttState";
export * from "./types/types";

/*
 * GanttContainer — контейнер графика Ганта.
 * Отвечает за: гидратацию данных (из props или стора), расчёт раскладки
 * (полосы этапов, строки жизненных циклов, сегменты дорожек), рендер GanttChart.
 * Все данные и колбэки в GanttChart передаются через пропсы.
 */

interface Props {
  payload?: GanttPayload; // Данные графика Ганта для гидратации стора. Если стор уже заполнен, пропс игнорируется.
  labels?: Partial<GanttLabels>; // Лейблы для локализации. Если не переданы, используются дефолтные.
  bare?: boolean; // Если true, рендерится bare-версия графика без обёртки и скроллбаров.
  onSegmentClick?: (segment: GanttTrackSegment, cell: GanttCell | null) => void; // Колбэк на клик по сегменту дорожки. Вызывается с данными сегмента и ячейки (если есть).
  onMilestoneClick?: (milestone: GanttMilestone) => void; // Колбэк на клик по milestone. Вызывается с данными milestone.
}

export function GanttContainer({ payload, labels, bare, onSegmentClick, onMilestoneClick }: Props) {
  const data = useGanttData();
  const ui = useGanttState();
  const defaultLabels = useGanttLabels();

  // Гидратация из props, если стор пуст.
  useEffect(() => {
    if (payload && data.loadStatus === "idle") actions.hydrate(payload);
  }, [payload, data.loadStatus]);

  const meta = data.meta;
  const totalWeeks = meta?.totalWeeks ?? 0;

  // Раскладка: полосы, строки, сегменты.
  const bands = useMemo(
    () => (meta ? getStageBands(data.stages, totalWeeks) : []),
    [meta, data.stages, totalWeeks],
  );
  const rows = useMemo(
    () => getRows(data.lifecycles, data.tracks, ui.hiddenLifecycleIds, ui.showPrep),
    [data.lifecycles, data.tracks, ui.hiddenLifecycleIds, ui.showPrep],
  );
  const segments = useMemo(
    () => getSegmentsByTrack(data.tracks, bands, totalWeeks),
    [data.tracks, bands, totalWeeks],
  );

  // Состояния загрузки.
  if (data.loadStatus === "error") {
    return (
      <div className="rounded-[var(--radius-md)] border border-border p-4 text-sm text-muted-foreground">
        Не удалось загрузить график: {data.loadError}
      </div>
    );
  }
  if (!meta || bands.length === 0) {
    return (
      <div className="rounded-[var(--radius-md)] border border-border p-4 text-sm text-muted-foreground">
        Загрузка графика…
      </div>
    );
  }

  return (
    <GanttChart
      meta={meta}
      bands={bands}
      rows={rows}
      segmentsByTrack={segments}
      weekWidth={ui.weekWidth}
      showPrep={ui.showPrep}
      selectedStageId={ui.selectedStageId}
      onSelectStage={(id) => actions.selectStage(id)}
      onSegmentClick={onSegmentClick}
      onMilestoneClick={onMilestoneClick}
      getCell={(sId, lId) => data.cells[`${sId}:${lId}`] ?? null}
      labels={mergeLabels(labels, defaultLabels)}
      lifecycles={data.lifecycles}
      bare={bare}
    />
  );
}