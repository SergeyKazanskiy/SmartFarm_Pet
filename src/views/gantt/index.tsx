"use client";

//export { GanttContainer } from "./GanttContainer";
export { GanttChart } from "./views/GanttChart";
export { mergeLabels, GANTT_DEFAULT_LABELS } from "./types/labels";
export type { GanttLabels } from "./types/labels";
export { ganttActions } from "./model/gantt.actions";
export { useGanttData, useGanttUi } from "./model/gantt.store";
export * from "./model/gantt.types";

import { useEffect, useMemo } from "react";
import { ganttActions } from "./model/gantt.actions";
import { useGanttData, useGanttUi } from "./model/gantt.store";
import { getRows, getSegmentsByTrack, getStageBands } from "./model/gantt.selectors";
import type { GanttCell, GanttMilestone, GanttPayload, GanttTrackSegment } from "./model/gantt.types";
import { GanttChart } from "./views/GanttChart";
import { mergeLabels, type GanttLabels } from "./types/labels";

/*
Компонент GanttContainer — это контейнер для графика Ганта.
Он отвечает за:
- загрузку и гидратацию данных графика из стора или пропсов,
- вычисление раскладки полос, строк и сегментов,
- рендеринг компонента GanttChart с соответствующими данными и обработчиками событий.
*/

interface Props {
  payload?: GanttPayload;             // если не задан — данные берутся из стора (load/hydrate)
  labels?: Partial<GanttLabels>;
  bare?: boolean;
  onSegmentClick?: (segment: GanttTrackSegment, cell: GanttCell | null) => void;
  onMilestoneClick?: (milestone: GanttMilestone) => void;
}

// Контейнер: гидратирует данные, считает раскладку, рендерит GanttChart.
export function GanttContainer({ payload, labels, bare, onSegmentClick, onMilestoneClick }: Props) {
  const data = useGanttData();
  const ui = useGanttUi();

  // Гидратация из props, если стор пуст.
  useEffect(() => {
    if (payload && data.gantt_loadStatus === "idle") ganttActions.hydrate(payload);
  }, [payload, data.gantt_loadStatus]);

  const meta = data.gantt_meta; // данные проекта, этапов и треков
  const totalWeeks = meta?.totalWeeks ?? 0; // количество недель в графике (для расчёта ширины сегментов)

  // Вычисление раскладки: полосы, строки, сегменты.
  const bands = useMemo(
    () => (meta ? getStageBands(data.gantt_stages, totalWeeks) : []),
    [meta, data.gantt_stages, totalWeeks],
  );
  const rows = useMemo(
    () => getRows(data.gantt_lifecycles, data.gantt_tracks, ui.gantt_hiddenLifecycleIds, ui.gantt_showPrep),
    [data.gantt_lifecycles, data.gantt_tracks, ui.gantt_hiddenLifecycleIds, ui.gantt_showPrep],
  );
  const segments = useMemo(
    () => getSegmentsByTrack(data.gantt_tracks, bands, totalWeeks),
    [data.gantt_tracks, bands, totalWeeks],
  );

  if (data.gantt_loadStatus === "error") {
    return (
      <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] p-4 text-sm text-[var(--color-muted-foreground)]">
        Не удалось загрузить график: {data.gantt_loadError}
      </div>
    );
  }
  if (!meta || bands.length === 0) {
    return (
      <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] p-4 text-sm text-[var(--color-muted-foreground)]">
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
      weekWidth={ui.gantt_weekWidth}
      showPrep={ui.gantt_showPrep}
      selectedStageId={ui.gantt_selectedStageId}
      onSelectStage={(id) => ganttActions.selectStage(id)}
      onSegmentClick={onSegmentClick}
      onMilestoneClick={onMilestoneClick}
      getCell={(sId, lId) => data.gantt_cells[`${sId}:${lId}`] ?? null}
      labels={mergeLabels(labels)}
      lifecycles={data.gantt_lifecycles}
      bare={bare}
    />
  );
}

/* Использование:

import { GanttContainer } from "@/features/gantt";
import payload from "@/tests/gant/elevator-gantt.data.json";
import type { GanttPayload } from "@/features/gantt";

export function DesignProductionView() {
  return (
    <GanttContainer
      payload={payload as unknown as GanttPayload}
      onSegmentClick={(seg, cell) => openSegmentModal(seg, cell)}
      onMilestoneClick={(m) => openMilestoneModal(m)}
      labels={ganttLabelsFromI18n} // ???
    />
  );
}
*/