"use client";

import { useEffect, useState } from "react";
import { ChartProps } from "./types/types";
import { DEFAULT_CHART_HEIGHT } from "./types/constants";
import { ChartToolbar } from "./components/ChartToolbar";
import { ChartRenderer } from "./components/ChartRenderer";
import { ChartLoading } from "./components/ChartLoading";
import { ChartEmpty } from "./components/ChartEmpty";
import { ChartError } from "./components/ChartError";
import { useChartLabels } from "./hooks/useChartLabels";
import { cn } from "@/utils/cn";

// Публичный API виджета: компонент Chart + реэкспорт типов/утилит.
export type {
  ChartProps, ChartJsonConfig, ChartType, ChartSeriesConfig,
  ChartAxisConfig, ChartDrilldownConfig,
} from "./types/types";
export { formatValue } from "./utils";

// Workaround для SSR/JSDOM, если DOMRect отсутствует
if (typeof window !== "undefined" && !(window as any).DOMRect) {
  (window as any).DOMRect = class DOMRect {
    constructor(x = 0, y = 0, width = 0, height = 0) {
      return { x, y, width, height, top: y, right: x + width, bottom: y + height, left: x };
    }
  };
}

/**
 * Виджет Chart: контейнер + выбор состояния (loading / error / empty / рендер).
 * Сам Recharts рендерится только на клиенте (useEffect + isMounted).
 */

interface Props extends ChartProps {}

export function Chart({ config, dataSources, loading, error, className, style }: Props) {
  const labels = useChartLabels();
  const [activeSeries, setActiveSeries] = useState<Record<string, boolean>>({});
  const [isMounted, setIsMounted] = useState(false);

  // Ждём монтирования в браузере — иначе Recharts ломается на SSR
  useEffect(() => { setIsMounted(true); }, []);

  // Данные: берём из dataSources по config.dataSource
  const data = config?.dataSource && dataSources ? dataSources[config.dataSource] ?? [] : [];

  // Клик по точке → drilldown (если настроен)
  const handlePointClick = (row: Record<string, unknown>) => {
    config?.drilldown?.onDrilldown?.({
      level: config.drilldown.level,
      value: config.drilldown.targetField ? row[config.drilldown.targetField] : undefined,
      row,
    });
  };

  // Клик по легенде → скрыть/показать серию
  const handleToggleSeries = (dataKey: string) => {
    setActiveSeries((prev) => ({ ...prev, [dataKey]: prev[dataKey] !== false ? false : true }));
  };

  // ─── Состояния ───
  if (!isMounted || !config) return <ChartLoading />;
  if (config.visible === false) return null;
  if (loading) return <ChartLoading />;
  if (error) return <ChartError error={error} />;

  const height = config.height || DEFAULT_CHART_HEIGHT;

  return (
    <div
      className={cn(
        "flex flex-col rounded-[var(--radius-xl)] border border-border bg-surface p-4 text-foreground shadow-[var(--shadow-md)]",
        className,
      )}
      style={{ height: height, ...style }}
    >
      {/* Шапка: заголовок, подзаголовок, кнопки */}
      <ChartToolbar
        title={config.title}
        subtitle={config.subtitle}
        description={config.description}
        resetZoomLabel={labels.resetZoom}
      />

      {/* Тело: рендер диаграммы либо пустое состояние */}
      <div className="h-full w-full" style={{ height: height - 60 }}>
        {data.length === 0 ? (
          <ChartEmpty message={labels.noData} />
        ) : (
          <ChartRenderer
            config={config}
            data={data}
            activeSeries={activeSeries}
            onPointClick={handlePointClick}
            onToggleSeries={handleToggleSeries}
          />
        )}
      </div>
    </div>
  );
}

export default Chart;