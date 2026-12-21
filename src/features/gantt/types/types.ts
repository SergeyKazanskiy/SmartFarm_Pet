// Все типы фичи Gantt: модель данных, слайсы сторов, действия,
// контракт представления. Без префикса gantt_ — читаемость важнее.

import type { CSSProperties } from "react";

export type GanttStageId = string;
export type GanttLifecycleId = string;
export type GanttTrackId = string;

export type GanttTrackKind = "main" | "prep";
export type GanttCellMark = "result" | "running" | "starting" | "none";
export type GanttReadinessStatus =
  | "not_started"
  | "in_progress"
  | "ready_for_acceptance"
  | "accepted"
  | "blocked";
export type GanttPaymentStatus = "unpaid" | "invoiced" | "paid" | "withheld";
export type GanttViewMode = "chart" | "table";
export type GanttLoadStatus = "idle" | "loading" | "ready" | "error";
export type GanttStatusModel = "demo" | "contract" | "as_built";

// ------------------------------- метаданные ------------------------------- //
export interface GanttMeta {
  id: string;
  title: string;
  subtitle: string;
  totalWeeks: number;
  weekOrigin: string;
  version: number;
  updatedAt: string;
  statusModel: GanttStatusModel;
  disclaimer: string;
  markLegend: Record<GanttCellMark, string>;
}

// ------------------------------- жизненные циклы ------------------------------- //
export interface GanttLifecycle {
  id: GanttLifecycleId;
  order: number;
  title: string;
  fullTitle: string;
  // Цвет — из types/colors.ts (GANTT_LIFECYCLE_COLORS), в данных не дублируется.
}

// ------------------------------- этапы ------------------------------- //
export interface GanttStageReadiness {
  percent: number;
  status: GanttReadinessStatus;
  blockingIssues: string[];
  checkedAtWeek: number | null;
}

export interface GanttStagePayment {
  status: GanttPaymentStatus;
  percentPaid: number;
  paidAtWeek: number | null;
  documentRef: string | null;
}

export interface GanttStage {
  id: GanttStageId;
  order: number;
  title: string;
  weekStart: number;
  weekEnd: number;
  weightPct: number;
  cumulativePct: number;
  paymentCondition: string;
  closingLifecycleIds: GanttLifecycleId[];
  parallelLifecycleIds: GanttLifecycleId[];
  readiness: GanttStageReadiness;
  payment: GanttStagePayment;
}

// ------------------------------- дорожки ------------------------------- //
export interface GanttTrack {
  id: GanttTrackId;
  lifecycleId: GanttLifecycleId;
  kind: GanttTrackKind;
  label: string;
  shortLabel: string;
  weekStart: number;
  durationWeeks: number;
}

// ------------------------------- ячейки ------------------------------- //
export interface GanttCellWork {
  title: string;
  documents: string[];
  roles: string[];
  phase?: string;
  precondition?: string;
}

export interface GanttCell {
  stageId: GanttStageId;
  lifecycleId: GanttLifecycleId;
  mark: GanttCellMark;
  works: GanttCellWork[];
}

/** Ключ — `${stageId}:${lifecycleId}`. */
export type GanttCells = Record<string, GanttCell>;

// ------------------------------- payload ------------------------------- //
export interface GanttPayload {
  meta: GanttMeta;
  lifecycles: GanttLifecycle[];
  stages: GanttStage[];
  tracks: GanttTrack[];
  cells: GanttCells;
}

// ------------------------------- раскладка ------------------------------- //
export interface GanttStageBand {
  stageId: GanttStageId;
  stage: GanttStage;
  startWeek: number;
  spanWeeks: number;
  leftPct: number;
  widthPct: number;
}

export interface GanttTrackSegment {
  trackId: GanttTrackId;
  stageId: GanttStageId;
  startWeek: number;
  spanWeeks: number;
  leftPct: number;
  widthPct: number;
  isFirst: boolean;
  isLast: boolean;
}

export interface GanttRow {
  lifecycle: GanttLifecycle;
  tracks: GanttTrack[];
  hasPrep: boolean;
}

export interface GanttMilestone {
  stageId: GanttStageId;
  week: number;
  cumulativePct: number;
  paid: boolean;
  stage: GanttStage;
}

// ------------------------------- слайсы сторов ------------------------------- //
export interface GanttDataSlice {
  meta: GanttMeta | null;
  lifecycles: GanttLifecycle[];
  stages: GanttStage[];
  tracks: GanttTrack[];
  cells: GanttCells;
  seed: GanttPayload | null;
  loadStatus: GanttLoadStatus;
  loadError: string | null;
}

export interface GanttUiSlice {
  selectedStageId: GanttStageId | null;
  selectedTrackId: GanttTrackId | null;
  weekWidth: number;
  showPrep: boolean;
  hiddenLifecycleIds: GanttLifecycleId[];
  viewMode: GanttViewMode;
  detailOpen: boolean;
}

export type GanttReadinessPatch = Partial<
  Pick<GanttStageReadiness, "percent" | "status" | "blockingIssues" | "checkedAtWeek">
>;
export type GanttPaymentPatch = Partial<GanttStagePayment>;

// ------------------------------- действия ------------------------------- //
export interface GanttActions {
  hydrate: (payload: GanttPayload) => void;
  load: (fetcher: () => Promise<GanttPayload>) => Promise<void>;
  selectStage: (stageId: GanttStageId | null) => void;
  toggleStage: (stageId: GanttStageId) => void;
  selectTrack: (trackId: GanttTrackId | null) => void;
  clearSelection: () => void;
  setWeekWidth: (px: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  togglePrep: () => void;
  toggleLifecycle: (lifecycleId: GanttLifecycleId) => void;
  showAllLifecycles: () => void;
  setViewMode: (mode: GanttViewMode) => void;
  updateStageReadiness: (stageId: GanttStageId, patch: GanttReadinessPatch) => void;
  setStagePayment: (stageId: GanttStageId, patch: GanttPaymentPatch) => void;
  resetModel: () => void;
}

// ------------------------------- контракт представления ------------------------------- //
/** Всё, что получает чистое представление GanttChart — только пропсы и колбэки. */
export interface GanttChartViewProps {
  meta: GanttMeta;
  bands: GanttStageBand[];
  rows: GanttRow[];
  segmentsByTrack: Record<GanttTrackId, GanttTrackSegment[]>;
  weekWidth: number;
  showPrep: boolean;
  selectedStageId: GanttStageId | null;
  onSelectStage: (stageId: GanttStageId) => void;
  onSelectTrack?: (trackId: GanttTrackId) => void;
  getCell?: (stageId: GanttStageId, lifecycleId: GanttLifecycleId) => GanttCell | null;
  onSegmentClick?: (segment: GanttTrackSegment, cell: GanttCell | null) => void;
  onMilestoneClick?: (milestone: GanttMilestone) => void;
}

/** Утилита для inline-стилей — чтобы не тащить CSSProperties в каждый компонент. */
export type GanttStyle = CSSProperties;