// Чистые утилиты виджета Indicator: цвета по статусам, вычисление статуса,
// форматирование числа, агрегация по массиву, расчёт SVG-путей спарклайна.
// Здесь нет React-кода — только функции.

import {
    IndicatorCondition, IndicatorStatus, IndicatorColorMap,
    IndicatorProps, IndicatorAggregation, IndicatorStatusLabels,
  } from "../types";
  
  // Цвета по статусам: CSS-переменные с hex-фолбэком.
  // Семантические — это не «жёсткие» цвета, а токены уровня статуса.
  // Опционально можно завести --color-indicator-* в colors.css (см. вопрос в конце).
  export const DEFAULT_COLORS: Required<IndicatorColorMap> = {
    success: "var(--color-indicator-success)",
    warning: "var(--color-indicator-warning)",
    danger:  "var(--color-indicator-danger)",
    info:    "var(--color-indicator-info)",
    neutral: "var(--color-indicator-neutral)",
  };
  
  // Проверка одного условия по оператору (для conditions)
  export function evaluateCondition(
    fieldValue: number,
    operator: IndicatorCondition["operator"],
    targetVal: number,
    targetVal2?: number,
  ): boolean {
    switch (operator) {
      case ">": return fieldValue > targetVal;
      case ">=": return fieldValue >= targetVal;
      case "<": return fieldValue < targetVal;
      case "<=": return fieldValue <= targetVal;
      case "==": return fieldValue === targetVal;
      case "!=": return fieldValue !== targetVal;
      case "between":
        return targetVal2 !== undefined ? fieldValue >= targetVal && fieldValue <= targetVal2 : false;
      default: return false;
    }
  }
  
  // Правила выбора статуса и цвета: явный status → conditions → диапазон → одиночная цель → neutral
  export function resolveStatusAndColor(params: {
    value: number; target?: number; targetMin?: number; targetMax?: number;
    status?: IndicatorStatus; conditions?: IndicatorCondition[];
    higherIsBetter: boolean; colors?: IndicatorColorMap;
    ratio?: number; delta?: number; deltaPct?: number;
    labels?: IndicatorStatusLabels;
  }): { status: IndicatorStatus; color: string; label?: string; conditionIcon?: IndicatorProps["icon"] } {
    const mergedColors = { ...DEFAULT_COLORS, ...params.colors };
  
    if (params.status) {
      return { status: params.status, color: mergedColors[params.status] || mergedColors.neutral };
    }
  
    if (params.conditions?.length) {
      for (const cond of params.conditions) {
        let valToCompare = params.value;
        if (cond.field === "ratio") valToCompare = params.ratio ?? 0;
        if (cond.field === "delta") valToCompare = params.delta ?? 0;
        if (cond.field === "deltaPct") valToCompare = params.deltaPct ?? 0;
  
        if (evaluateCondition(valToCompare, cond.operator, cond.value, cond.value2)) {
          const computedStatus = cond.status || "neutral";
          const computedColor = cond.color || mergedColors[computedStatus];
          return { status: computedStatus, color: computedColor, label: cond.label, conditionIcon: cond.icon };
        }
      }
    }
  
    if (params.targetMin !== undefined && params.targetMax !== undefined) {
      if (params.value >= params.targetMin && params.value <= params.targetMax) {
        return { status: "success", color: mergedColors.success, label: params.labels?.inRange ?? "В диапазоне" };
      }
      return { status: "danger", color: mergedColors.danger, label: params.labels?.outOfRange ?? "Вне диапазона" };
    }
  
    if (params.target !== undefined) {
      const meets = params.higherIsBetter ? params.value >= params.target : params.value <= params.target;
      const computedStatus = meets ? "success" : "danger";
      return {
        status: computedStatus,
        color: mergedColors[computedStatus],
        label: meets
          ? (params.labels?.targetMet ?? "Цель достигнута")
          : (params.labels?.targetMissed ?? "Ниже цели"),
      };
    }
  
    return { status: "neutral", color: mergedColors.neutral };
  }
  
  // Форматирование значения: кастомная функция / строковый пресет / готовый Intl.NumberFormat / дефолт
  export function formatNumber(
    val: number,
    format?: string | ((n: number) => string),
    formatter?: Intl.NumberFormat,
    prefix?: string,
    suffix?: string,
    unit?: string,
  ): string {
    if (val == null || isNaN(val)) return "—";
    let result = "";
  
    // 1. Кастомная функция
    if (typeof format === "function") {
      result = format(val);
    }
    // 2. Строковый пресет
    else if (typeof format === "string") {
      switch (format) {
        case "currency":
          result = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "UAH", maximumFractionDigits: 0 }).format(val);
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
      }
    }
    // 3. Готовый formatter
    else if (formatter) {
      result = formatter.format(val);
    }
    // 4. По умолчанию
    else {
      result = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(val);
    }
  
    const p = prefix ?? "";
    const s = suffix ?? "";
    // Для weight и currency единица уже внутри строки — не дублируем
    const u = unit && format !== "weight" && format !== "currency" ? ` ${unit}` : "";
    return `${p}${result}${s}${u}`;
  }
  
  // Агрегация по массиву записей: SUM / AVG / COUNT / MIN / MAX / LAST / EXPRESSION
  export function aggregateData(
    records: Record<string, unknown>[] | undefined,
    field: string,
    aggregation: IndicatorAggregation = "SUM",
  ): number {
    // TODO: aggregation === "EXPRESSION" (например "cost / actual") пока не реализован —
    // возвращаем 0 и предупреждаем в консоли. Понадобится — парсер выражений.
    if (aggregation === "EXPRESSION") {
      console.warn("Indicator: aggregation EXPRESSION не реализован, возвращаем 0");
      return 0;
    }
    if (!records?.length) return 0;
  
    const values = records.map((r) => Number(r[field])).filter((v) => !isNaN(v));
    if (values.length === 0) return 0;
  
    switch (aggregation) {
      case "SUM": return values.reduce((acc, v) => acc + v, 0);
      case "AVG": return values.reduce((acc, v) => acc + v, 0) / values.length;
      case "COUNT": return values.length;
      case "MIN": return Math.min(...values);
      case "MAX": return Math.max(...values);
      case "LAST": return values[values.length - 1];
      default: return values.reduce((acc, v) => acc + v, 0);
    }
  }
  
  // SVG-пути для спарклайна: нормализуем значения в диапазон 0..height
  export function calculateSparklinePoints(data: number[], width: number, height: number): { path: string; fill: string } {
    if (!data || data.length < 2) return { path: "", fill: "" };
  
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min === 0 ? 1 : max - min;
    const padding = 2;
    const innerHeight = height - padding * 2;
  
    const coords = data.map((val, idx) => ({
      x: (idx / (data.length - 1)) * width,
      y: height - padding - ((val - min) / range) * innerHeight,
    }));
  
    const path = coords.reduce(
      (acc, p, i) => (i === 0 ? `M ${p.x},${p.y}` : `${acc} L ${p.x},${p.y}`),
      "",
    );
    const fill = `${path} L ${width},${height} L 0,${height} Z`;
    return { path, fill };
  }