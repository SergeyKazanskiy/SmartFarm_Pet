// Типы виджета Table: строки, колонки, виджеты ячеек, действия, конфиг, пропсы.

import { CSSProperties, ReactNode } from "react";

export type TableRow = object;
export type RowKey<T extends TableRow> = Extract<keyof T, string>;
export type ColumnAlign = "left" | "center" | "right";
export type SummaryType = "SUM" | "AVG" | "COUNT" | "MIN" | "MAX" | "FIRST" | "LAST";
export type WidgetStatus = "success" | "warning" | "danger" | "info" | "neutral";

export interface BadgeWidget   { type: "badge";    statusMap?: Record<string, WidgetStatus>; }
export interface StatusWidget  { type: "status";   statusMap?: Record<string, WidgetStatus>; }
export interface ProgressWidget { type: "progress"; max?: number; }
export interface IndicatorWidget { type: "indicator"; }
export interface AvatarWidget  { type: "avatar"; }
export interface ButtonWidget  { type: "button"; }

export type ColumnWidget =
  | BadgeWidget | StatusWidget | ProgressWidget
  | IndicatorWidget | AvatarWidget | ButtonWidget;

export type ColumnFormatter =
  | "text" | "number" | "currency" | "percent"
  | "date" | "datetime" | "boolean";

export interface TableColumnConfig<T extends TableRow, K extends RowKey<T> = RowKey<T>> {
  field: K;
  title: string;
  width?: number | string;
  align?: ColumnAlign;
  visible?: boolean;
  sortable?: boolean;
  searchable?: boolean;
  pinned?: "left" | "right";
  formatter?: ColumnFormatter;
  render?: (value: T[K], row: T) => ReactNode;
  widget?: ColumnWidget;
  summary?: SummaryType;
}

export interface TableRowAction<T extends TableRow> {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: (row: T) => boolean;
  hidden?: (row: T) => boolean;
  onClick: (row: T) => void;
}

export interface TableRowCondition<T extends TableRow> {
  when: (row: T) => boolean;
  className: string;
}

export interface TableJsonConfig<T extends TableRow> {
  type: "Table";
  title?: string;
  subtitle?: string;
  dataSource: string;
  rowKey?: RowKey<T>;                       // опционально — дефолт на индекс строки
  columns: TableColumnConfig<T>[];
  groupBy?: RowKey<T>[];
  pageSize?: number;
  enableSearch?: boolean;
  enableExport?: boolean;
  striped?: boolean;
  enableColumnChooser?: boolean;
  rowActions?: TableRowAction<T>[];
  rowExpandRenderer?: (row: T) => ReactNode;
  rowConditions?: TableRowCondition<T>[];
  height?: number;
}

export interface TableProps<T extends TableRow> {
  config: TableJsonConfig<T>;
  dataSources: Record<string, T[]>;
  loading?: boolean;
  error?: string | null;
  className?: string;
  style?: CSSProperties;
}