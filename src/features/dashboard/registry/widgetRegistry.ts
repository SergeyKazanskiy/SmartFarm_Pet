import React, { ComponentType, lazy } from "react";
import { WidgetType } from "../types/dashboard";

// Синхронный простой виджет
import { Indicator } from "../widgets/Indicator";
import { AlertModal } from "../modals/AlertModal";

// Тяжелые виджеты грузим лениво для оптимизации бандла
const ChartWidget = lazy(() => import("../widgets/Chart/Chart"));
const TableWidget = lazy(() => import("../widgets/Table/Table"));

// Реестр компонентов
const widgetRegistry: Record<WidgetType, ComponentType<any>> = {
  Indicator: Indicator,
  Alert: AlertModal,
  Chart: ChartWidget,
  Table: TableWidget,
  Gauge: Indicator,  // Фоллбэки для расширения
  Progress: Indicator,
  Text: Indicator,
  Button: Indicator,
};

export function getWidgetComponent(type: WidgetType): ComponentType<any> | null {
  const widget = widgetRegistry[type];
  if (!widget) {
    console.warn(`Виджет типа "${type}" не зарегистрирован в widgetRegistry.`);
    return null;
  }
  return widget;
}

export function registerWidget(type: WidgetType, component: ComponentType<any>) {
  widgetRegistry[type] = component;
}