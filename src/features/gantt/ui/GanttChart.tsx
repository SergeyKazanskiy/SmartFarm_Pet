"use client";

import { Fragment } from "react";
import type { GanttChartViewProps, GanttLifecycle } from "../model/gantt.types";
import type { GanttLabels } from "../types/labels";
import { Panel } from "@/components/panels/Panel";
import { GanttBands } from "./GanttBands";
import { GanttAxis } from "./GanttAxis";
import { GanttRowView } from "./GanttRowView";
import { GanttMilestones } from "./GanttMilestones";
import { GanttLegend } from "./GanttLegend";
import { getStageMilestones } from "../model/gantt.selectors";

/*
Компонент GanttChart отображает диаграмму Ганта с этапами, полосами, вехами и легендой.
* Диаграмма состоит из заголовка, полос с этапами, оси времени, строк с сегментами и вехами.
* Каждая полоса отображает этапы проекта с цветовой кодировкой по жизненным циклам.
* Внизу отображается легенда с цветами жизненных циклов, штриховкой подготовки и ромбиком вехи.
* Компонент поддерживает выбор этапа и обработку кликов на сегменты и вехи.
*/

interface Props extends GanttChartViewProps {
  labels: GanttLabels;
  lifecycles: GanttLifecycle[]; // для легенды (все, включая скрытые)
  bare?: boolean;
}

const LABEL_COL_WIDTH = 160;
const TICK_EVERY = 4;

// Корень диаграммы: Panel + bands + axis + rows + milestones + legend.
export function GanttChart({
  meta, bands, rows, segmentsByTrack, weekWidth, showPrep,
  selectedStageId, onSelectStage, getCell, onSegmentClick, onMilestoneClick,
  labels, lifecycles, bare = false,
}: Props) {
  const totalWeeks = meta.totalWeeks;
  const trackPx = weekWidth * totalWeeks;
  const stagesById = new Map(bands.map((b) => [b.stage.id, { title: b.stage.title }]));
  const milestones = getStageMilestones(bands.map((b) => b.stage));

  const handleSegmentClick = onSegmentClick
    ? (segment: Parameters<NonNullable<typeof onSegmentClick>>[0], cell: Parameters<NonNullable<typeof onSegmentClick>>[1]) => {
        onSelectStage(segment.stageId);
        onSegmentClick(segment, cell);
      }
    : undefined;

  const body = (
    <div className="flex min-h-0 flex-col gap-3">
      {meta.subtitle && (
        <p className="px-1 text-xs text-[var(--color-muted-foreground)]">{meta.subtitle}</p>
      )}

      <div className="overflow-x-auto">
        <div
          className="grid min-w-max"
          style={{
            gridTemplateColumns: `${LABEL_COL_WIDTH}px minmax(0, 1fr)`,
            width: LABEL_COL_WIDTH + trackPx,
          }}
        >
          <div className="sticky left-0 z-20 flex flex-col justify-center border-b border-r border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5">
            <b className="text-xs font-[var(--font-weight-semibold)]">{labels.stageColumnTitle}</b>
            <span className="text-[10px] text-[var(--color-muted-foreground)]">
              {labels.stageColumnHint}
            </span>
          </div>
          <GanttBands bands={bands} totalWeeks={totalWeeks} labels={labels} />

          <div className="sticky left-0 z-20 border-b border-r border-[var(--color-border)] bg-[var(--color-surface)]" />
          <GanttAxis totalWeeks={totalWeeks} tickEvery={TICK_EVERY} />

          {rows.map((row) => (
            <Fragment key={row.lifecycle.id}>
              <GanttRowView
                row={row}
                segmentsByTrack={segmentsByTrack}
                stagesById={stagesById}
                totalWeeks={totalWeeks}
                tickEvery={TICK_EVERY}
                selectedStageId={selectedStageId}
                labels={labels}
                getCell={getCell ?? (() => null)}
                onSegmentClick={handleSegmentClick}
              />
            </Fragment>
          ))}

          <div className="sticky left-0 z-20 flex flex-col justify-center border-b border-r border-[var(--color-border)] bg-[var(--color-muted)]/20 px-2.5 py-1.5">
            <b className="text-xs font-[var(--font-weight-semibold)]">{labels.milestoneColumnTitle}</b>
            <span className="text-[10px] text-[var(--color-muted-foreground)]">
              {labels.milestoneColumnHint}
            </span>
          </div>
          <GanttMilestones
            milestones={milestones}
            totalWeeks={totalWeeks}
            labels={labels}
            onClick={onMilestoneClick}
          />
        </div>
      </div>

      <GanttLegend lifecycles={lifecycles} labels={labels} />

      {!showPrep && (
        <p className="px-1 text-[10px] text-[var(--color-muted-foreground)] opacity-70">
          {labels.legendPrep} — скрыто
        </p>
      )}
    </div>
  );

  if (bare) return <div className="flex min-h-0 flex-col p-3">{body}</div>;

  return (
    <Panel title={meta.title} relief="raised" className="min-h-0">
      {body}
    </Panel>
  );
}