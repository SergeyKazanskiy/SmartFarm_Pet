import React, { memo, ReactNode } from "react";
import { BaseWidgetConfig } from "../types/dashboard";
import { DashboardRenderer } from "./DashboardRenderer";

interface DashboardGridProps {
  widgets: BaseWidgetConfig[];
}

export const DashboardGrid = memo(function DashboardGrid({ widgets }: DashboardGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 auto-rows-min">
      {widgets.map((widget) => {
        const grid = widget.grid || {};
        const colSpan = grid.w || grid.colSpan || 12;

        // Расчет Tailwind col-span класса
        const spanClass =
          colSpan >= 12
            ? "col-span-12"
            : colSpan === 6
            ? "col-span-12 md:col-span-6"
            : colSpan === 4
            ? "col-span-12 md:col-span-6 lg:col-span-4"
            : colSpan === 3
            ? "col-span-12 md:col-span-6 lg:col-span-3"
            : "col-span-12";

        return (
          <div key={widget.id} className={spanClass}>
            <DashboardRenderer widget={widget} />
          </div>
        );
      })}
    </div>
  );
});