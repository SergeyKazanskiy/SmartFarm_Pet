// UI-подписи графика Ганта. Всё, что переводится, — только в locales/*.json.
// GANTT_DEFAULT_LABELS удалён: фолбэк при отсутствии ключа — базовый язык (ru)
// через getT("ru"), а не строки в коде.

import type { GanttPaymentStatus, GanttReadinessStatus } from "./types";
import { PAYMENT_STATUSES, READINESS_STATUSES } from "./constants";
import { getT } from "../hooks/useTranslations";

export interface GanttReadinessLabel {
  label: string;
  short: string;
}

export interface GanttPaymentLabel {
  label: string;
}

export interface GanttLabels {
  // Плоские подписи (колонки, легенда, KPI)
  stageColumnTitle: string; // Название колонки "Этап"
  stageColumnHint: string; // Подсказка колонки "Этап"
  milestoneColumnTitle: string; // Название колонки "Веха"
  milestoneColumnHint: string; // Подсказка колонки "Веха"
  legendPrep: string; // Подпись легенды "Подготовка"
  legendMilestone: string; // Подпись легенды "Веха"
  cellRoles: string; // Подпись ячейки "Роли"
  cellDocuments: string; // Подпись ячейки "Документы"
  cellWorks: string; // Подпись ячейки "Работы"
  cellEmpty: string; // Подпись ячейки "Пусто"
  prepPrefix: string; // Префикс для подписи "Подготовка" в ячейке (например, "Подготовка: 2 недели")
  weekSuffix: string; // Суффикс для подписи длительности в неделях (например, "2 недели")
  stagePrefix: string; // Префикс для подписи этапа в ячейке (например, "Этап: Разработка")
  kpiPaid: string; // Подпись KPI "Оплачено"
  kpiReadiness: string; // Подпись KPI "Готовность"
  kpiInvoiced: string; // Подпись KPI "Выставлено"
  kpiDuration: string; // Подпись KPI "Длительность"
  kpiStages: string; // Подпись KPI "Этапы"
  kpiInvoicedHint: string; // Подсказка KPI "Выставлено"

  // Статусы (тоже переводятся)
  readiness: Record<GanttReadinessStatus, GanttReadinessLabel>; // Готовность этапа: label и short
  payment: Record<GanttPaymentStatus, GanttPaymentLabel>; // Оплата этапа: label
}

/**
 * Собирает GanttLabels из словаря (результат useTranslations или getT).
 * Если ключа нет в текущем словаре — фолбэк на базовый (ru) через getT("ru").
 * Если нет и там — возвращаем сам ключ (видно в UI, легко найти пропуск).
 */
export function buildGanttLabels(t: { str: (path: string) => string | undefined }): GanttLabels {
  const fallback = getT("ru");

  // Вспомогательная функция: ищет ключ в текущем словаре, если нет — в базовом, если нет — возвращает сам ключ.
  const pick = (path: string): string => {
    const raw = t.str(path);
    if (typeof raw === "string" && raw.length > 0) return raw;
    const fb = fallback.str(path);
    if (typeof fb === "string" && fb.length > 0) return fb;
    return path; // явный индикатор пропущенного ключа
  };

  // Собираем readiness и payment из READINESS_STATUSES и PAYMENT_STATUSES
  const readiness = Object.fromEntries(
    READINESS_STATUSES.map((s) => [
      s,
      {
        label: pick(`gantt.readiness.${s}.label`),
        short: pick(`gantt.readiness.${s}.short`),
      },
    ]),
  ) as GanttLabels["readiness"];

  // Собираем payment из PAYMENT_STATUSES
  const payment = Object.fromEntries(
    PAYMENT_STATUSES.map((s) => [
      s,
      { label: pick(`gantt.payment.${s}.label`) },
    ]),
  ) as GanttLabels["payment"];

  return {
    stageColumnTitle: pick("gantt.stageColumnTitle"),
    stageColumnHint: pick("gantt.stageColumnHint"),
    milestoneColumnTitle: pick("gantt.milestoneColumnTitle"),
    milestoneColumnHint: pick("gantt.milestoneColumnHint"),
    legendPrep: pick("gantt.legendPrep"),
    legendMilestone: pick("gantt.legendMilestone"),
    cellRoles: pick("gantt.cellRoles"),
    cellDocuments: pick("gantt.cellDocuments"),
    cellWorks: pick("gantt.cellWorks"),
    cellEmpty: pick("gantt.cellEmpty"),
    prepPrefix: pick("gantt.prepPrefix"),
    weekSuffix: pick("gantt.weekSuffix"),
    stagePrefix: pick("gantt.stagePrefix"),
    kpiPaid: pick("gantt.kpiPaid"),
    kpiReadiness: pick("gantt.kpiReadiness"),
    kpiInvoiced: pick("gantt.kpiInvoiced"),
    kpiDuration: pick("gantt.kpiDuration"),
    kpiStages: pick("gantt.kpiStages"),
    kpiInvoicedHint: pick("gantt.kpiInvoicedHint"),
    readiness,
    payment,
  };
}

/**
 * Функция для слияния GanttLabels: берёт базу и поверх неё накладывает override.
 * Shallow-мердж: override поверх базы.
 * Если база не передана — строится из текущего языка через getT().
 */
export function mergeLabels(override?: Partial<GanttLabels>, base?: GanttLabels): GanttLabels {
  const resolvedBase = base ?? buildGanttLabels(getT());
  return { ...resolvedBase, ...override };
}