// Утилиты фичи «InstallWorkspace».

import type { Trace } from "../types";
import { TRAY_SECTIONS } from "../types";

/** Все ли трассы выполнены (валидация статуса «Готово»). */
export function canMarkDone(traces: Trace[]): boolean {
  return traces.length > 0 && traces.every((t) => t.done);
}

/** Ширина лотка (мм) по ключу сечения. */
export function getSectionWidth(sectionKey: string): number {
  return TRAY_SECTIONS.find((s) => s.key === sectionKey)?.width ?? 0;
}

/** Подпись трассы для строки: «A → B · 100мм». */
export function formatTraceLabel(trace: Trace): string {
  const width = getSectionWidth(trace.sectionKey);
  const start = trace.startLetter || "·";
  const end = trace.endLetter || "·";
  return `${start} → ${end} · ${width}мм`;
}