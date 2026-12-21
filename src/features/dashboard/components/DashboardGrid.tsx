import { BaseWidgetConfig } from "../types/dashboard";
import { DashboardRenderer } from "./DashboardRenderer";

/**
 * Сетка виджетов: 12-колоночная на desktop.
 * Ширина виджета задаётся через widget.grid.w (1..12).
 */

interface Props {
  widgets: BaseWidgetConfig[];
}

// Маппинг «ширина в колонках → Tailwind-класс»
const SPAN_CLASSES: Record<number, string> = {
  12: "col-span-12",
  8:  "col-span-8",
  6:  "col-span-6",
  4:  "col-span-4",
  3:  "col-span-3",
};

export function DashboardGrid({ widgets }: Props) {
  return (
    <div className="grid grid-cols-12 gap-4 auto-rows-min">
      {widgets.map((widget) => {
        const w = widget.grid?.w ?? 12;
        const spanClass = SPAN_CLASSES[w] ?? "col-span-12";

        return (
          <div key={widget.id} className={spanClass}>
            <DashboardRenderer widget={widget} />
          </div>
        );
      })}
    </div>
  );
}