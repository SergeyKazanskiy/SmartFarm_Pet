// Реестры форматтеров и виджетов ячеек. Регистрация — снаружи
// (см. table-default-renderers.tsx), а этот модуль — движок рендера ячейки.

import { ReactNode } from "react";
import { ColumnFormatter, ColumnWidget, TableColumnConfig, TableRow } from "../types";

type Formatter = (value: unknown) => ReactNode;
type WidgetRenderer = (value: unknown, widget: ColumnWidget) => ReactNode;

const formatters = new Map<ColumnFormatter, Formatter>();
const widgets = new Map<ColumnWidget["type"], WidgetRenderer>();

export function registerFormatter(name: ColumnFormatter, formatter: Formatter) {
  formatters.set(name, formatter);
}

export function registerWidget(type: ColumnWidget["type"], renderer: WidgetRenderer) {
  widgets.set(type, renderer);
}

// Главная функция: выбирает, как отрисовать ячейку —
// column.render → column.widget → column.formatter → String(value)
export function renderTableCell<T extends TableRow>(
  column: TableColumnConfig<T>,
  row: T,
): ReactNode {
  const value = row[column.field];

  if (column.render) return column.render(value, row);

  if (column.widget) {
    const renderer = widgets.get(column.widget.type);
    return renderer ? renderer(value, column.widget) : String(value ?? "");
  }

  if (column.formatter) {
    const formatter = formatters.get(column.formatter);
    return formatter ? formatter(value) : String(value ?? "");
  }

  return String(value ?? "");
}