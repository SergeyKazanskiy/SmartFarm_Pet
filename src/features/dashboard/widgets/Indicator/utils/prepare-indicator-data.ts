// Собирает все производные значения Indicator из пропсов (или config + props):
// value, target, previousValue, delta, deltaPct, ratio, color, label, icon,
// отформатированные строки. Чистая функция без хуков.

import { IndicatorProps, IndicatorStatusLabels } from "../types";
import { aggregateData, formatNumber, resolveStatusAndColor } from "./indicator-utils";


export function prepareIndicatorData(props: IndicatorProps, labels?: IndicatorStatusLabels) {

  // 1. Объединяем config + прямые props (прямые props имеют приоритет)
  const cfg: IndicatorProps = props.config ? { ...props.config, ...props } : props;
  const { dataSources } = props;

  // 2. Основное значение: либо явный value, либо агрегация по dataSources
  let value = cfg.value;
  if (value === undefined && cfg.dataSource && cfg.field && dataSources) {
    value = aggregateData(dataSources[cfg.dataSource], cfg.field, cfg.aggregation || "SUM");
  }
  value = value ?? 0;

  // 3. Сравниваемое значение: из comparisonField (если задан) — иначе undefined
  let comparisonFieldValue: number | undefined;
  if (cfg.dataSource && cfg.comparisonField && dataSources) {
    comparisonFieldValue = aggregateData(dataSources[cfg.dataSource], cfg.comparisonField, cfg.aggregation || "SUM");
  }

  // 4. target vs previousValue — в зависимости от comparison
  const comparison = cfg.comparison ?? "target";
  const target = cfg.target ?? (comparison !== "previous" ? comparisonFieldValue : undefined);
  const previousValue = cfg.previousValue ?? (comparison === "previous" ? comparisonFieldValue : undefined);

  // 5. Дельта и процент
  const compareTo = comparison === "none" ? undefined : comparison === "previous" ? previousValue : target;
  const delta = compareTo !== undefined ? value - compareTo : undefined;
  const deltaPct = compareTo !== undefined && compareTo !== 0 ? (delta! / Math.abs(compareTo)) * 100 : undefined;
  const ratio = target && target !== 0 ? value / target : undefined;

  // 6. Статус и цвет
  const { color, label, conditionIcon } = resolveStatusAndColor({
    value, target, targetMin: cfg.targetMin, targetMax: cfg.targetMax,
    status: cfg.status, conditions: cfg.conditions,
    higherIsBetter: cfg.higherIsBetter ?? true,
    colors: cfg.colors,
    ratio, delta, deltaPct,
    labels, // ← прокидываем
  });

  // 7. Форматирование чисел
  const formattedValue = formatNumber(value, cfg.format, cfg.formatter, cfg.prefix, cfg.suffix, cfg.unit);
  const formattedTarget = target !== undefined
    ? formatNumber(target, cfg.format, cfg.formatter, cfg.prefix, cfg.suffix, cfg.unit)
    : undefined;
  const formattedTargetRange = cfg.targetMin !== undefined && cfg.targetMax !== undefined
    ? `${formatNumber(cfg.targetMin, cfg.format, cfg.formatter, cfg.prefix, cfg.suffix, cfg.unit)} ... ${formatNumber(cfg.targetMax, cfg.format, cfg.formatter, cfg.prefix, cfg.suffix, cfg.unit)}`
    : undefined;

  // 8. Иконка (условие может перебить базовую)
  const icon = conditionIcon || cfg.icon;

  return {
    title: cfg.title,
    subtitle: cfg.subtitle,
    caption: cfg.caption,
    color, label, icon,
    delta, deltaPct,
    formattedValue, formattedTarget, formattedTargetRange,
    // параметры отображения (просто пробрасываем, чтобы компоненты не копались в cfg)
    showTitle: cfg.showTitle ?? true,
    showTarget: cfg.showTarget ?? true,
    showTrend: cfg.showTrend ?? true,
    showLabel: cfg.showLabel ?? true,
    showSparkline: cfg.showSparkline ?? true,
    showIcon: cfg.showIcon ?? true,
    showFooter: cfg.showFooter ?? true,
    iconPosition: cfg.iconPosition ?? "right",
    size: cfg.size ?? "md",
    history: cfg.history,
    secondaryMetrics: cfg.secondaryMetrics,
    deltaMode: cfg.deltaMode ?? "percentage",
    iconColor: cfg.iconColor,
    iconSize: cfg.iconSize,
    tooltip: typeof cfg.tooltip === "string" ? cfg.tooltip : undefined,
  };
}