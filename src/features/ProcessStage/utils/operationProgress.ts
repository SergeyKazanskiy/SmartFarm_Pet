// features/ProcessStage/utils/operationProgress.ts
import type { ProcessOperation } from "../types/models";

/**
 * Прогресс операции в процентах: qtyActual / qtyPlanned * 100 (0..100).
 * Для pending (qtyActual = 0) → 0. Для completed при qtyActual === qtyPlanned → 100.
 */
export function operationProgress(op: ProcessOperation): number {
  if (op.qtyPlanned <= 0) return 0;
  const raw = (op.qtyActual / op.qtyPlanned) * 100;
  return Math.max(0, Math.min(100, Math.round(raw)));
}