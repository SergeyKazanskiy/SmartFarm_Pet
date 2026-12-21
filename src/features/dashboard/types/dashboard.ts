import { ReactNode } from "react";

export type WidgetType =
  | "Indicator"
  | "Chart"
  | "Table"
  | "Alert"
  | "Gauge"
  | "Progress"
  | "Text"
  | "Button";

export type SectionType = "kpi" | "analytics" | "alerts" | "custom";

export interface WidgetGridPosition {
  x?: number;
  y?: number;
  w?: number; // width in columns (1..12)
  h?: number; // height in rows
  colSpan?: number;
  rowSpan?: number;
}

export interface BaseWidgetConfig {
  id: string;
  type: WidgetType;
  title?: string;
  subtitle?: string;
  grid?: WidgetGridPosition;
  dataSource?: string;
  permissions?: string[];
  [key: string]: unknown;
}

export interface IndicatorWidgetConfig extends BaseWidgetConfig {
  type: "Indicator";
  field: string;
  aggregation?: "SUM" | "AVG" | "MIN" | "MAX" | "COUNT" | "EXPRESSION";
  expression?: string;
  comparisonField?: string;
  format?: "number" | "currency" | "percent" | "weight";
  unit?: string;
}

export interface AlertWidgetConfig extends BaseWidgetConfig {
  type: "Alert";
  severity: "info" | "warning" | "danger" | "success";
  count: number;
  modalId: string;
}

export interface DashboardSectionConfig {
  id: string;
  type: SectionType;
  title?: string;
  description?: string;
  widgets: BaseWidgetConfig[];
}

export interface DashboardFilterState {
  dateRange: [string, string];
  plantId?: string;
  departmentId?: string;
  lineId?: string;
  shiftId?: string;
  userId?: string;
}

export interface DashboardJsonConfig {
  id: string;
  title: string;
  subtitle?: string;
  layout?: "dashboard" | "three-zones";
  sections: DashboardSectionConfig[];
}

export interface AlertModalContent {
  title: string;
  description: string;
  severity: "info" | "warning" | "danger" | "success";
  reasons?: string[];
  recommendations?: string[];
  responsibles?: Array<{ name: string; role: string }>;
  documents?: Array<{ id: string; title: string; url: string }>;
  actions?: Array<{ label: string; actionType: string; target: string }>;
}