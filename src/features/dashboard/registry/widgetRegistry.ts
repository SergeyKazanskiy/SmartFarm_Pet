import { ComponentType, lazy } from "react";
import { WidgetType } from "../types/dashboard";

// Синхронные виджеты — лёгкие
import { Indicator } from "../widgets/Indicator";
import { AlertCard } from "../components/AlertCard";

// Тяжёлые виджеты (recharts, таблица) — ленивая загрузка
const ChartWidget = lazy(() => import("../widgets/Chart"));
const TableWidget = lazy(() => import("../widgets/Table"));

/**
 * Реестр виджетов: type → Component.
 * Chart и Table загружаются лениво (Suspense в DashboardRenderer).
 */

const widgetRegistry: Record<WidgetType, ComponentType<any>> = {
  Indicator: Indicator,
  Alert:     AlertCard,
  Chart:     ChartWidget,
  Table:     TableWidget,
  // Заглушки на будущее — используют Indicator как простой рендер
  Gauge:    Indicator,
  Progress: Indicator,
  Text:     Indicator,
  Button:   Indicator,
};

export function getWidgetComponent(type: WidgetType): ComponentType<any> | null {
  const component = widgetRegistry[type];
  if (!component) {
    console.warn(`Виджет типа "${type}" не зарегистрирован в widgetRegistry.`);
    return null;
  }
  return component;
}

export function registerWidget(type: WidgetType, component: ComponentType<any>) {
  widgetRegistry[type] = component;
}