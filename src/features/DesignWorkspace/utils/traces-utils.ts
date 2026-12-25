// Чистая логика трасс: валидация пар букв, снап к сетке, дефолты, форматирование.
// Без React — только данные и числа.

import type { Trace } from "../types";
import {
  MIN_GRID_STEP_M,
  NEW_TRACE_DEFAULTS,
  TRAY_SECTIONS,
  type RoleKey,
  type StatusKey,
} from "../types";

// ─── Валидация пар букв ───

/**
 * Нормализованная пара букв: порядок не важен.
 * "A"+"B" и "B"+"A" дают один ключ "A|B" (считаются одной трассой — дубликат).
 */
export function normalizeTracePair(a: string, b: string): string {
  return [a, b].sort().join("|");
}

/**
 * Найти трассы с одинаковой (нормализованной) парой букв — множество ID для подсветки.
 * Трассы с пустыми буквами (не заполнены пользователем) не считаются дубликатами.
 */
export function findDuplicateTraceIds(traces: Trace[]): Set<string> {
  const groups = new Map<string, string[]>();

  for (const t of traces) {
    if (!t.startLetter || !t.endLetter) continue; // неполные не считаем
    const key = normalizeTracePair(t.startLetter, t.endLetter);
    const list = groups.get(key) ?? [];
    list.push(t.id);
    groups.set(key, list);
  }

  const dup = new Set<string>();
  for (const ids of groups.values()) {
    if (ids.length > 1) ids.forEach((id) => dup.add(id));
  }
  return dup;
}

// ─── Снап к сетке ───

/** Снап одного числа к шагу сетки (м). */
export function snapToStep(value: number, step: number): number {
  return Math.round(value / step) * step;
}

/** Снап точки к сетке (м). */
export function snapPoint(x: number, y: number, step: number): { x: number; y: number } {
  return { x: snapToStep(x, step), y: snapToStep(y, step) };
}

/** Шаг снапа в метрах. Если сетка выключена (null) — минимальный шаг. */
export function resolveSnapStep(gridStepCm: number | null): number {
  if (gridStepCm == null) return MIN_GRID_STEP_M;
  return gridStepCm / 100;
}

// ─── Проверка «можно ли завершить» ───

/** Все ли трассы выполнены (для блокировки статуса «Готово» в InstallWorkspace). */
export function canMarkDone(traces: Trace[]): boolean {
  return traces.length > 0 && traces.every((t) => t.done);
}

// ─── Справочник сечений ───

/** Полная подпись сечения ("100×50") по ключу. */
export function getSectionLabel(sectionKey: string): string {
  return TRAY_SECTIONS.find((s) => s.key === sectionKey)?.label ?? sectionKey;
}

/** Ширина лотка (мм) по ключу сечения. */
export function getSectionWidth(sectionKey: string): number {
  return TRAY_SECTIONS.find((s) => s.key === sectionKey)?.width ?? 0;
}

// ─── Форматирование ───

/**
 * Подпись трассы для списка: «A → B · 100мм».
 * Пустые буквы заменяются на «·» (placeholder).
 */
export function formatTraceLabel(trace: Trace): string {
  const width = getSectionWidth(trace.sectionKey);
  const start = trace.startLetter || "·";
  const end = trace.endLetter || "·";
  return `${start} → ${end} · ${width}мм`;
}

// ─── Создание новой трассы ───

/** Генератор короткого уникального id (на сессию). */
function genId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Создать пустую трассу с дефолтами (буквы пустые — заполняет пользователь). */
export function createEmptyTrace(centerX: number, centerY: number): Trace {
  const { labelOffsetM } = NEW_TRACE_DEFAULTS;
  return {
    id: genId("trace"),
    colorIndex: NEW_TRACE_DEFAULTS.colorIndex,
    startLetter: NEW_TRACE_DEFAULTS.startLetter,
    endLetter: NEW_TRACE_DEFAULTS.endLetter,
    startX: centerX,
    startY: centerY,
    endX: centerX,
    endY: centerY,
    startLabelOffsetX: -labelOffsetM,
    startLabelOffsetY: -labelOffsetM,
    endLabelOffsetX: labelOffsetM,
    endLabelOffsetY: -labelOffsetM,
    sectionKey: NEW_TRACE_DEFAULTS.sectionKey,
    done: false,
  };
}

/** Сгенерировать короткий id (для новых ролей/задач). */
export function genEntityId(prefix: string): string {
  return genId(prefix);
}

/** Подсказка типов — чтобы избежать неиспользуемых импортов в dev. */
export type { RoleKey, StatusKey };