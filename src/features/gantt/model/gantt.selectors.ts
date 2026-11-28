import type {
  GanttCell,
  GanttCells,
  GanttLifecycle,
  GanttLifecycleId,
  GanttRow,
  GanttStage,
  GanttStageBand,
  GanttStageId,
  GanttTrack,
  GanttTrackId,
  GanttTrackSegment,
  GanttMilestone,
} from './gantt.types';
export type { GanttMilestone } from "./gantt.types"; // Для совместимости с другими модулями, которые импортируют GanttMilestone из gantt.selectors.ts

/*
Селекторные функции для работы с данными графика Ганта.
Эти функции позволяют получать ключи ячеек, извлекать ячейки по идентификаторам этапов и жизненных циклов,
формировать полосы этапов без нахлёста, разрезать дорожки по этапам,
получать строки графика в порядке жизненных циклов, определять дорожки внутри строки, сводки по ячейкам и оплате,
а также вехи оплаты для нижней ленты.
*/

// Получить ключ ячейки по идентификаторам этапа и жизненного цикла.
export const getCellKey = (stageId: GanttStageId, lifecycleId: GanttLifecycleId): string =>
  `${stageId}:${lifecycleId}`;

// Получить ячейку по идентификаторам этапа и жизненного цикла.
export const getCell = (
  cells: GanttCells,
  stageId: GanttStageId,
  lifecycleId: GanttLifecycleId,
): GanttCell | null => cells[getCellKey(stageId, lifecycleId)] ?? null;

/**
 * Полосы этапов без нахлёста: каждый этап тянется до старта следующего.
 * Именно поэтому этап 1 (1–7) занимает 6 недель, а не 7 — седьмая неделя
 * уже принадлежит этапу 2.
 */
// Получить полосы этапов без нахлёста: каждый этап тянется до старта следующего.
export const getStageBands = (stages: GanttStage[], totalWeeks: number): GanttStageBand[] => {
  const ordered = [...stages].sort((a, b) => a.order - b.order);
  return ordered.map((stage, index) => {
    const next = ordered[index + 1];
    const startWeek = stage.weekStart - 1;
    const boundary = next ? next.weekStart - 1 : totalWeeks;
    const spanWeeks = Math.max(1, Math.min(boundary, totalWeeks) - startWeek);
    return {
      stageId: stage.id,
      stage,
      startWeek,
      spanWeeks,
      leftPct: (startWeek / totalWeeks) * 100,
      widthPct: (spanWeeks / totalWeeks) * 100,
    };
  });
};

/** Режет полосу по границам этапов — каждый кусок получает свой этап и подсказку. */
export const getTrackSegments = (
  track: GanttTrack,
  bands: GanttStageBand[],
  totalWeeks: number,
): GanttTrackSegment[] => {
  const start = track.weekStart - 1;
  const end = Math.min(start + track.durationWeeks, totalWeeks);
  const pieces: Array<Omit<GanttTrackSegment, 'isFirst' | 'isLast'>> = [];

  for (const band of bands) {
    const bandStart = band.startWeek;
    const bandEnd = band.startWeek + band.spanWeeks;
    const overlapStart = Math.max(start, bandStart);
    const overlapEnd = Math.min(end, bandEnd);
    if (overlapEnd - overlapStart <= 0) continue;
    pieces.push({
      trackId: track.id,
      stageId: band.stageId,
      startWeek: overlapStart,
      spanWeeks: overlapEnd - overlapStart,
      leftPct: (overlapStart / totalWeeks) * 100,
      widthPct: ((overlapEnd - overlapStart) / totalWeeks) * 100,
    });
  }

  return pieces.map((piece, index) => ({
    ...piece,
    isFirst: index === 0,
    isLast: index === pieces.length - 1,
  }));
};

/** Строки графика в порядке жизненных циклов; скрытые линии и подготовка отфильтрованы. */
export const getRows = (
  lifecycles: GanttLifecycle[],
  tracks: GanttTrack[],
  hiddenLifecycleIds: GanttLifecycleId[],
  showPrep: boolean,
): GanttRow[] => {
  const hidden = new Set(hiddenLifecycleIds);
  return [...lifecycles]
    .sort((a, b) => a.order - b.order)
    .filter((lifecycle) => !hidden.has(lifecycle.id))
    .map((lifecycle) => {
      const rowTracks = tracks
        .filter((track) => track.lifecycleId === lifecycle.id && (showPrep || track.kind === 'main'))
        .sort((a, b) => (a.kind === b.kind ? a.weekStart - b.weekStart : a.kind === 'main' ? -1 : 1));
      return { lifecycle, tracks: rowTracks, hasPrep: rowTracks.some((t) => t.kind === 'prep') };
    })
    .filter((row) => row.tracks.length > 0);
};

/** Дорожки внутри строки: основная работа сверху, подготовка снизу. */
export const getTrackLane = (track: GanttTrack): 0 | 1 => (track.kind === 'main' ? 0 : 1);

/** Сводка по ячейке: уникальные документы и роли, количество работ. */
export const getCellSummary = (cell: GanttCell | null) => {
  const documents: string[] = [];
  const roles: string[] = [];
  for (const work of cell?.works ?? []) {
    for (const doc of work.documents) if (!documents.includes(doc)) documents.push(doc);
    for (const role of work.roles) if (!roles.includes(role)) roles.push(role);
  }
  return { documents, roles, workCount: cell?.works.length ?? 0 };
};

/** Сводка по оплате: процент оплаты, процент выставленных счетов, процент готовности. */
export interface GanttPaymentProgress {
  /** Взвешенный по весам этапов процент фактической оплаты. */
  paidPct: number;
  /** Взвешенный процент этапов, по которым выставлен счёт. */
  invoicedPct: number;
  /** Взвешенная готовность (по readiness.percent). */
  readinessPct: number;
  acceptedCount: number;
  paidCount: number;
}

/** Сводка по оплате: процент оплаты, процент выставленных счетов, процент готовности. */
export const getPaymentProgress = (stages: GanttStage[]): GanttPaymentProgress => {
  const totalWeight = stages.reduce((sum, stage) => sum + stage.weightPct, 0) || 1;
  const acc = stages.reduce(
    (res, stage) => {
      res.paid += (stage.weightPct * stage.payment.percentPaid) / 100;
      if (stage.payment.status === 'invoiced') res.invoiced += stage.weightPct;
      res.readiness += (stage.weightPct * stage.readiness.percent) / 100;
      return res;
    },
    { paid: 0, invoiced: 0, readiness: 0 },
  );
  return {
    paidPct: (acc.paid / totalWeight) * 100,
    invoicedPct: (acc.invoiced / totalWeight) * 100,
    readinessPct: (acc.readiness / totalWeight) * 100,
    acceptedCount: stages.filter((s) => s.readiness.status === 'accepted').length,
    paidCount: stages.filter((s) => s.payment.status === 'paid').length,
  };
};

// // Этапы проекта, которые уже закрыты деньгами, и их неделя закрытия с накопительным процентом.
// export interface GanttMilestone {
//   stageId: GanttStageId;
//   week: number;
//   cumulativePct: number;
//   paid: boolean;
//   stage: GanttStage;
// }

/** Вехи оплаты для нижней ленты: неделя закрытия и накопительный процент. */
export const getStageMilestones = (stages: GanttStage[]): GanttMilestone[] =>
  [...stages]
    .sort((a, b) => a.order - b.order)
    .map((stage) => ({
      stageId: stage.id,
      week: stage.weekEnd,
      cumulativePct: stage.cumulativePct,
      paid: stage.payment.status === 'paid',
      stage,
    }));

/** Первый этап, который ещё не закрыт деньгами — для плашки «ожидает оплаты». */
export const getNextUnpaidStage = (stages: GanttStage[]): GanttStage | null =>
  [...stages].sort((a, b) => a.order - b.order).find((stage) => stage.payment.status !== 'paid') ?? null;

/** Дорожки графика, разрезанные по этапам, с указанием позиции и ширины в процентах. */
export const getSegmentsByTrack = (
  tracks: GanttTrack[],
  bands: GanttStageBand[],
  totalWeeks: number,
): Record<GanttTrackId, GanttTrackSegment[]> =>
  tracks.reduce<Record<GanttTrackId, GanttTrackSegment[]>>((acc, track) => {
    acc[track.id] = getTrackSegments(track, bands, totalWeeks);
    return acc;
  }, {});
