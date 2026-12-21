// Константы графика Ганта: границы масштаба, семантические тона статусов
// и символы маркеров. Текстовые подписи — в locales (через buildGanttLabels).

import type { GanttCellMark,  GanttPaymentStatus, GanttReadinessStatus } from "./types";
  
  export const GANTT_WEEK_WIDTH_MIN = 12; // минимальная ширина недели в пикселях (для масштабирования)
  export const GANTT_WEEK_WIDTH_MAX = 32; // максимальная ширина недели в пикселях (для масштабирования)
  export const GANTT_WEEK_WIDTH_DEFAULT = 18; // ширина недели по умолчанию в пикселях (для начального состояния)
  export const GANTT_WEEK_WIDTH_STEP = 2; // шаг изменения ширины недели при масштабировании в пикселях
  
  /** Тон статуса — семантика, не зависит от языка. Маппится на text-indicator-*. */
  export type StatusTone = "neutral" | "progress" | "ready" | "done" | "danger";
  
  /** Тон статуса готовности этапа. */
  export const GANTT_READINESS_TONE: Record<GanttReadinessStatus, StatusTone> = {
    not_started: "neutral",
    in_progress: "progress",
    ready_for_acceptance: "ready",
    accepted: "done",
    blocked: "danger",
  };
  
  /** Тон статуса оплаты этапа. */
  export const GANTT_PAYMENT_TONE: Record<GanttPaymentStatus, StatusTone> = {
    unpaid: "neutral",
    invoiced: "progress",
    paid: "done",
    withheld: "danger",
  };
  
  /** Символы для индикатора состояния ячейки графика (юникод, не переводятся). */
  export const GANTT_MARK_SYMBOL: Record<GanttCellMark, string> = {
    result: "●",
    running: "◐",
    starting: "○",
    none: "✕",
  };
  
  /** Порядок статусов — для итерации в buildGanttLabels. */
  export const READINESS_STATUSES: readonly GanttReadinessStatus[] = [
    "not_started",
    "in_progress",
    "ready_for_acceptance",
    "accepted",
    "blocked",
  ];
  
  export const PAYMENT_STATUSES: readonly GanttPaymentStatus[] = [
    "unpaid",
    "invoiced",
    "paid",
    "withheld",
  ];