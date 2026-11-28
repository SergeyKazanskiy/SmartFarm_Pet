import { useTranslations } from "../locales/useTranslations";

// UI-подписи компонента. Данные с сервера уже переведены — здесь только обвязка.

const t = useTranslations().gantt;

export interface GanttLabels {
    stageColumnTitle: string; // Название колонки с этапами
    stageColumnHint: string; // Подсказка к колонке с этапами (например, "недели · вес")
    milestoneColumnTitle: string; // Название колонки с вехами (например, "Оплата после приёмки")
    milestoneColumnHint: string; // Подсказка к колонке с вехами (например, "накопительно")
    legendPrep: string; // Подпись к легенде подготовки внутри этапа
    legendMilestone: string; // Подпись к легенде закрытия этапа и накопительного % оплаты
    cellRoles: string; // Подпись к ячейке с ролями
    cellDocuments: string; // Подпись к ячейке с документами
    cellEmpty: string; // Подпись к пустой ячейке (например, "Нет работ")
    weekSuffix: string; // Суффикс для обозначения недель (например, "нед")
    stagePrefix: string; // Префикс для обозначения этапов (например, "Этап")
    kpiPaid: string; // Подпись к KPI "Оплачено"
    kpiReadiness: string; // Подпись к KPI "Готовность"
    kpiInvoiced: string; // Подпись к KPI "Выставлено"
    kpiDuration: string; // Подпись к KPI "Длительность"
    kpiStages: string; // Подпись к KPI "Этапы"
    kpiInvoicedHint: string; // Подсказка к KPI "Выставлено" (например, "Сумма выставленных счетов по всем этапам проекта")
  }
  
  export const GANTT_DEFAULT_LABELS: GanttLabels = {
    stageColumnTitle: "Этапы",
    stageColumnHint: "недели · вес",
    milestoneColumnTitle: "Оплата после приёмки",
    milestoneColumnHint: "накопительно",
    legendPrep: "подготовка внутри этапа",
    legendMilestone: "закрытие этапа и накопительный % оплаты",
    cellRoles: "Роли",
    cellDocuments: "Документы",
    cellEmpty: "Нет работ",
    weekSuffix: "нед",
    stagePrefix: "Этап",
    kpiPaid: "Оплачено",
    kpiReadiness: "Готовность",
    kpiInvoiced: "Выставлено",
    kpiDuration: "Длительность",
    kpiStages: "Этапы",
    kpiInvoicedHint: "Сумма выставленных счетов по всем этапам проекта",
  };
  
  // Мердж переданных лейблов с дефолтами.
  export function mergeLabels(override?: Partial<GanttLabels>): GanttLabels {
    return { ...GANTT_DEFAULT_LABELS, ...override };
  }

  // ...существующий GanttLabels, GANTT_DEFAULT_LABELS, mergeLabels

/**
 * Собирает GanttLabels из словаря переводов.
 * Чистая функция: принимает t (результат useTranslations), возвращает объект.
 * Если ключа нет в словаре или он не строка — берётся из GANTT_DEFAULT_LABELS.
 */
export function buildGanttLabels(t: unknown): GanttLabels {
  // t.gantt — опциональная секция. Если её нет — работаем только с дефолтами.
  const gantt =
    t && typeof t === "object" && "gantt" in t
      ? (t as { gantt?: Record<string, unknown> }).gantt
      : undefined;

  const pick = (key: keyof GanttLabels): string => {
    const raw = gantt?.[key];
    return typeof raw === "string" && raw.length > 0
      ? raw
      : GANTT_DEFAULT_LABELS[key];
  };

  return {
    stageColumnTitle: pick("stageColumnTitle"),
    stageColumnHint: pick("stageColumnHint"),
    milestoneColumnTitle: pick("milestoneColumnTitle"),
    milestoneColumnHint: pick("milestoneColumnHint"),
    legendPrep: pick("legendPrep"),
    legendMilestone: pick("legendMilestone"),
    cellRoles: pick("cellRoles"),
    cellDocuments: pick("cellDocuments"),
    cellEmpty: pick("cellEmpty"),
    weekSuffix: pick("weekSuffix"),
    stagePrefix: pick("stagePrefix"),
    kpiPaid: pick("kpiPaid"),
    kpiReadiness: pick("kpiReadiness"),
    kpiInvoiced: pick("kpiInvoiced"),
    kpiDuration: pick("kpiDuration"),
    kpiStages: pick("kpiStages"),
    kpiInvoicedHint: pick("kpiInvoicedHint"),
  };
}