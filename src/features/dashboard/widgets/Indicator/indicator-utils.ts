import {
  IndicatorCondition,
  IndicatorStatus,
  IndicatorColorMap,
  IndicatorProps,
} from "./indicator-types";

export const DEFAULT_COLORS: Required<IndicatorColorMap> = {
  success: "var(--indicator-success, #10b981)",
  warning: "var(--indicator-warning, #f59e0b)",
  danger: "var(--indicator-danger, #ef4444)",
  info: "var(--indicator-info, #3b82f6)",
  neutral: "var(--indicator-neutral, #6b7280)",
};

export function evaluateCondition(
  fieldValue: number,
  operator: IndicatorCondition["operator"],
  targetVal: number,
  targetVal2?: number
): boolean {
  switch (operator) {
    case ">": return fieldValue > targetVal;
    case ">=": return fieldValue >= targetVal;
    case "<": return fieldValue < targetVal;
    case "<=": return fieldValue <= targetVal;
    case "==": return fieldValue === targetVal;
    case "!=": return fieldValue !== targetVal;
    case "between":
      return targetVal2 !== undefined
        ? fieldValue >= targetVal && fieldValue <= targetVal2
        : false;
    default: return false;
  }
}

export function resolveStatusAndColor(params: {
  value: number;
  target?: number;
  targetMin?: number;
  targetMax?: number;
  status?: IndicatorStatus;
  conditions?: IndicatorCondition[];
  higherIsBetter: boolean;
  colors?: IndicatorColorMap;
  ratio?: number;
  delta?: number;
  deltaPct?: number;
}): { status: IndicatorStatus; color: string; label?: string; conditionIcon?: IndicatorProps["icon"] } {
  const mergedColors = { ...DEFAULT_COLORS, ...params.colors };

  // 1. Прямой статус (SQL / ERP backend)[cite: 2]
  if (params.status) {
    return {
      status: params.status,
      color: mergedColors[params.status] || mergedColors.neutral,
    };
  }

  // 2. Система расширенных условий[cite: 2]
  if (params.conditions && params.conditions.length > 0) {
    for (const cond of params.conditions) {
      let valToCompare = params.value;
      if (cond.field === "ratio") valToCompare = params.ratio ?? 0;
      if (cond.field === "delta") valToCompare = params.delta ?? 0;
      if (cond.field === "deltaPct") valToCompare = params.deltaPct ?? 0;

      if (evaluateCondition(valToCompare, cond.operator, cond.value, cond.value2)) {
        const computedStatus = cond.status || "neutral";
        const computedColor = cond.color || mergedColors[computedStatus];
        return {
          status: computedStatus,
          color: computedColor,
          label: cond.label,
          conditionIcon: cond.icon,
        };
      }
    }
  }

  // 3. Диапазон целей (targetMin / targetMax)[cite: 2]
  if (params.targetMin !== undefined && params.targetMax !== undefined) {
    if (params.value >= params.targetMin && params.value <= params.targetMax) {
      return { status: "success", color: mergedColors.success, label: "В диапазоне" };
    }
    return { status: "danger", color: mergedColors.danger, label: "Вне диапазона" };
  }

  // 4. Одинарная цель[cite: 1]
  if (params.target !== undefined) {
    const meets = params.higherIsBetter ? params.value >= params.target : params.value <= params.target;
    const computedStatus = meets ? "success" : "danger";
    return {
      status: computedStatus,
      color: mergedColors[computedStatus],
      label: meets ? "Цель достигнута" : "Ниже цели",
    };
  }

  return { status: "neutral", color: mergedColors.neutral };
}

/**
 * ИСПРАВЛЕННАЯ ФУНКЦИЯ ФОРМАТИРОВАНИЯ
 * Теперь безопасным образом поддерживает как строки ("currency", "percent", "weight", "number"),
 * так и кастомные функции форматирования или Intl.NumberFormat.
 */
export function formatNumber(
  val: number,
  format?: string | ((n: number) => string),
  formatter?: Intl.NumberFormat,
  prefix?: string,
  suffix?: string,
  unit?: string
): string {
  if (val == null || isNaN(val)) return "—";

  let result = "";

  // 1. Если передана кастомная функция форматирования
  if (typeof format === "function") {
    result = format(val);
  } 
  // 2. Если передана строка формата из JSON ("currency", "percent", "weight", "number")
  else if (typeof format === "string") {
    switch (format) {
      case "currency":
        result = new Intl.NumberFormat("ru-RU", {
          style: "currency",
          currency: "UAH",
          maximumFractionDigits: 0,
        }).format(val);
        break;
      case "percent":
        result = `${val > 0 ? "+" : ""}${val.toFixed(1)}%`;
        break;
      case "weight":
        result = `${new Intl.NumberFormat("ru-RU").format(val)} т`;
        break;
      case "number":
      default:
        result = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(val);
        break;
    }
  } 
  // 3. Если передан экземпляр Intl.NumberFormat
  else if (formatter) {
    result = formatter.format(val);
  } 
  // 4. Стандартный вариант по умолчанию
  else {
    result = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(val);
  }

  const p = prefix ? `${prefix}` : "";
  const s = suffix ? `${suffix}` : "";
  const u = unit && format !== "weight" && format !== "currency" ? ` ${unit}` : "";

  return `${p}${result}${s}${u}`;
}


// indicator-utils.ts
import { IndicatorAggregation } from "./indicator-types";

export function aggregateData(
  records: Record<string, unknown>[] | undefined,
  field: string,
  aggregation: IndicatorAggregation = "SUM"
): number {
  if (!records || records.length === 0) return 0;

  const values = records
    .map((r) => Number(r[field]))
    .filter((v) => !isNaN(v));

  if (values.length === 0) return 0;

  switch (aggregation) {
    case "SUM":
      return values.reduce((acc, v) => acc + v, 0);
    case "AVG":
      return values.reduce((acc, v) => acc + v, 0) / values.length;
    case "COUNT":
      return values.length;
    case "MIN":
      return Math.min(...values);
    case "MAX":
      return Math.max(...values);
    case "LAST":
      return values[values.length - 1];
    default:
      return values.reduce((acc, v) => acc + v, 0);
  }
}