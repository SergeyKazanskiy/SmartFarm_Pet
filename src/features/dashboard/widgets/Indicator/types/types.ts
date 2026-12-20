// Все типы виджета Indicator.
// Формат и структура — как было; добавил "EXPRESSION" в агрегации и expression в конфиг (см. TODO в utils).

import { ReactNode, CSSProperties } from "react";

export type IndicatorFormatType = "currency" | "percent" | "weight" | "number";
export type IndicatorSize = "xs" | "sm" | "md" | "lg" | "xl";
export type IndicatorLayout = "card" | "compact" | "inline";
export type IndicatorStatus = "success" | "warning" | "danger" | "info" | "neutral";
export type ComparisonType = "target" | "previous" | "none";
export type DeltaMode = "difference" | "percentage";
export type IconPosition = "left" | "top" | "right";
export type TrendDirection = "up" | "down" | "auto";
export type ConditionOperator = ">" | ">=" | "<" | "<=" | "==" | "!=" | "between";
export type IndicatorAggregation = "SUM" | "AVG" | "COUNT" | "MIN" | "MAX" | "LAST" | "EXPRESSION";

export interface IndicatorCondition {
  field?: "value" | "ratio" | "delta" | "deltaPct";
  operator: ConditionOperator;
  value: number;
  value2?: number;
  status?: IndicatorStatus;
  color?: string;
  label?: string;
  icon?: ReactNode;
}

export interface SecondaryMetric {
  label: string;
  value: number;
  direction?: TrendDirection;
  format?: (value: number) => string;
}

export interface IndicatorColorMap {
  success?: string;
  warning?: string;
  danger?: string;
  info?: string;
  neutral?: string;
}

export interface IndicatorJsonConfig {
    id?: string;
    type: "Indicator";
    title?: string;
    subtitle?: string;
    caption?: string;
  
    // Источник данных
    dataSource: string;
    field: string;
    comparisonField?: string;
    aggregation?: IndicatorAggregation;
    expression?: string; // TODO: реализация (см. aggregateData)
  
    // Бизнес-логика и форматирование
    target?: number;
    targetMin?: number;
    targetMax?: number;
    format?: IndicatorFormatType;
    unit?: string;
    prefix?: string;
    suffix?: string;
    higherIsBetter?: boolean;
    status?: IndicatorStatus;
    comparison?: ComparisonType;
    deltaMode?: DeltaMode;
    conditions?: IndicatorCondition[];
    colors?: IndicatorColorMap;
  
    // Визуализация
    layout?: IndicatorLayout;
    size?: IndicatorSize;
    icon?: ReactNode;
    iconPosition?: IconPosition;
    iconColor?: string;
    iconSize?: number;
    history?: number[];
    secondaryMetrics?: SecondaryMetric[];
  
    // Флаги видимости блоков
    showTitle?: boolean;
    showTarget?: boolean;
    showTrend?: boolean;
    showLabel?: boolean;
    showSparkline?: boolean;
    showIcon?: boolean;
    showFooter?: boolean;
  
    // Обычно строка из JSON; ReactNode — только при прямых props (см. IndicatorProps)
    tooltip?: string;
    visible?: boolean;
  }
  
  export interface IndicatorProps extends Partial<Omit<IndicatorJsonConfig, "format" | "tooltip">> {
    config?: IndicatorJsonConfig;
    dataSources?: Record<string, Record<string, unknown>[]>;
  
    value?: number;
    previousValue?: number;
  
    format?: IndicatorFormatType | ((n: number) => string);
    formatter?: Intl.NumberFormat;
  
    // Tooltip: строка (из JSON) или ReactNode (прямой props)
    tooltip?: string | ReactNode;
  
    loading?: boolean;
    error?: string | null;
    className?: string;
    style?: CSSProperties;
  }

// Подписи статусов, которые resolveStatusAndColor подставляет по вычисленному статусу.
// Раньше были захардкожены в utils — теперь передаются из компонентов через useIndicatorLabels.
export interface IndicatorStatusLabels {
    inRange: string;
    outOfRange: string;
    targetMet: string;
    targetMissed: string;
  }