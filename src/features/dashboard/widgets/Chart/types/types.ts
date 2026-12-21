// Типы виджета Chart: типы диаграмм, серии, оси, drilldown, конфиг, пропсы.

import { CSSProperties, ReactNode } from "react";

export type ChartType =
  | "line" | "area" | "bar" | "stackedBar" | "column" | "stackedColumn"
  | "pie" | "donut" | "radar" | "polar" | "scatter" | "bubble"
  | "waterfall" | "funnel" | "gauge" | "radial" | "mixed" | "timeline" | "heatmap";

export interface ChartSeriesConfig {
  field: string;
  label?: string;
  type?: ChartType;
  yAxisId?: "left" | "right";
  color?: string;
  strokeWidth?: number;
}

export interface ChartAxisConfig {
  title?: string;
  unit?: string;
  format?: "number" | "currency" | "percent" | "time" | "weight" | "distance";
  currencyCode?: string;
  domain?: [number | "auto", number | "auto"];
}

export interface ChartDrilldownConfig {
  targetField: string;
  level: string;
  onDrilldown?: (params: { level: string; value: unknown; row: Record<string, unknown> }) => void;
}

export interface ChartJsonConfig {
  type: "Chart";
  chartType: ChartType;
  title?: string;
  subtitle?: string;
  description?: string;
  icon?: string;
  dataSource: string;
  category: string;
  categoryX?: string;
  series: ChartSeriesConfig[];
  leftAxis?: ChartAxisConfig;
  rightAxis?: ChartAxisConfig;
  palette?: string[];
  gradient?: boolean;
  stacked?: boolean;
  showLegend?: boolean;
  showGrid?: boolean;
  enableZoom?: boolean;
  drilldown?: ChartDrilldownConfig;
  height?: number;
  refreshInterval?: number;
  permissions?: string[];
  visible?: boolean;
}

export interface ChartProps {
  config: ChartJsonConfig;
  dataSources: Record<string, Record<string, unknown>[]>;
  loading?: boolean;
  error?: string | null;
  className?: string;
  style?: CSSProperties;
}