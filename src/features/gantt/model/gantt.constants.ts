import type { GanttCellMark, GanttPaymentStatus, GanttReadinessStatus } from './gantt.types';

export const GANTT_WEEK_WIDTH_MIN = 12; // минимальная ширина недели в пикселях (для масштабирования графика)
export const GANTT_WEEK_WIDTH_MAX = 32; // максимальная ширина недели в пикселях (для масштабирования графика)
export const GANTT_WEEK_WIDTH_DEFAULT = 18; // ширина недели по умолчанию в пикселях (для масштабирования графика)
export const GANTT_WEEK_WIDTH_STEP = 2; // шаг изменения ширины недели в пикселях (для масштабирования графика)

/** Подписи и тон для индикатора готовности этапа. */
export const GANTT_READINESS_META: Record<
  GanttReadinessStatus,
  { label: string; short: string; tone: 'neutral' | 'progress' | 'ready' | 'done' | 'danger' }
> = {
  not_started: { label: 'Не начат', short: '—', tone: 'neutral' },
  in_progress: { label: 'В работе', short: 'В работе', tone: 'progress' },
  ready_for_acceptance: { label: 'Предъявлен', short: 'Предъявлен', tone: 'ready' },
  accepted: { label: 'Принят', short: 'Принят', tone: 'done' },
  blocked: { label: 'Заблокирован', short: 'Блок', tone: 'danger' },
};

/** Подписи и тон для индикатора оплаты этапа. */
export const GANTT_PAYMENT_META: Record<
  GanttPaymentStatus,
  { label: string; tone: 'neutral' | 'progress' | 'done' | 'danger' }
> = {
  unpaid: { label: 'Не оплачен', tone: 'neutral' },
  invoiced: { label: 'Счёт выставлен', tone: 'progress' },
  paid: { label: 'Оплачен', tone: 'done' },
  withheld: { label: 'Удержано', tone: 'danger' },
};

/** Символы для индикатора состояния ячейки графика. */
export const GANTT_MARK_SYMBOL: Record<GanttCellMark, string> = {
  result: '●',
  running: '◐',
  starting: '○',
  none: '✕',
};
