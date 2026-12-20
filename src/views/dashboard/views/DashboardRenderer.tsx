import React, { memo, Suspense } from "react";
import { BaseWidgetConfig } from "../types/dashboard";
import { getWidgetComponent } from "../registry/widgetRegistry";

export const DashboardRenderer = memo(function DashboardRenderer({
  widget,
}: {
  widget: BaseWidgetConfig;
}) {
  const Component = getWidgetComponent(widget.type);

  if (!Component) {
    return (
      <div className="p-4 rounded-lg border border-red-500/20 bg-red-500/5 text-xs text-red-400">
        Неизвестный тип виджета: <b>{widget.type}</b>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="h-full w-full min-h-[100px] animate-pulse rounded-xl border border-slate-800 bg-slate-900/50" />
      }
    >
      <Component {...widget} />
    </Suspense>
  );
});