"use client";

import { Suspense } from "react";
import { BaseWidgetConfig } from "../types/dashboard";
import { getWidgetComponent } from "../registry/widgetRegistry";
import { useDashboardContext } from "../stores/DashboardContext";
import { useDashboardLabels } from "../hooks/useDashboardLabels";

/**
 * Рендерер одного виджета: находит компонент в реестре и пробрасывает
 * config + dataSources из контекста. Для «тяжёлых» виджетов (Chart/Table)
 * используется Suspense.
 */

interface Props {
  widget: BaseWidgetConfig;
}

export function DashboardRenderer({ widget }: Props) {
  const { dataSources } = useDashboardContext();
  const labels = useDashboardLabels();
  const Component = getWidgetComponent(widget.type);

  // Неизвестный тип — предупреждение вместо падения
  if (!Component) {
    return (
      <div className="p-4 rounded-[var(--radius-lg)] border border-indicator-danger/20 bg-indicator-danger/5 text-xs text-indicator-danger">
        {labels.unknownWidget}: <b>{widget.type}</b>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="h-full w-full min-h-[100px] animate-pulse rounded-[var(--radius-xl)] border border-border bg-surface/50" />
      }
    >
      {/* config={widget} — widget сам является конфигом виджета */}
      <Component config={widget} dataSources={dataSources} />
    </Suspense>
  );
}