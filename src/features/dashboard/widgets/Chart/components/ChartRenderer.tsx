"use client";

import { useId } from "react";
import {
  ResponsiveContainer, ComposedChart, Line, Bar, Area,
  PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from "recharts";
import { ChartJsonConfig, ChartSeriesConfig } from "../types/types";
import { DEFAULT_PALETTE } from "../types/constants";
import { formatValue } from "../utils";
import { ChartTooltip } from "./ChartTooltip";
import { HeatmapChart } from "./HeatmapChart";

/**
 * Рендерер диаграмм Recharts. Поддерживает: column/bar (вертикальные/горизонтальные,
 * в т.ч. stacked), line, area, pie, donut, mixed. Серии могут быть скрыты через
 * activeSeries (клик по легенде).
 */

interface Props {
  config: ChartJsonConfig;
  data: Record<string, unknown>[];
  activeSeries: Record<string, boolean>;
  onPointClick?: (row: Record<string, unknown>) => void;
  onToggleSeries?: (dataKey: string) => void;
}

export function ChartRenderer({ config, data, activeSeries, onPointClick, onToggleSeries }: Props) {
  const { chartType, category, series, palette = DEFAULT_PALETTE, leftAxis, rightAxis, showGrid = true, showLegend = true, stacked, gradient } = config;

  // Уникальный префикс для id градиентов — чтобы два графика с одинаковыми field не конфликтовали
  const gradPrefix = useId().replace(/[^a-zA-Z0-9]/g, "");

    // ─── Heatmap — отдельный рендерер ───
  if (chartType === "heatmap") {
    const mainSeries = series[0];
    if (!mainSeries) return null;
    return (
      <HeatmapChart
        data={data}
        categoryY={category}
        categoryX={config.categoryX}
        series={mainSeries}
        leftAxis={leftAxis}
      />
    );
  }

  // Цвет серии: кастомный или из палитры по индексу
  const colorAt = (i: number, custom?: string) => custom || palette[i % palette.length];

  // ─── Круговая / донат ───
  if (chartType === "pie" || chartType === "donut") {
    const mainSeries = series[0];
    if (!mainSeries) return null;

    const pieData = data.map((item, idx) => ({ ...item, fill: colorAt(idx) }));

    return (
      <ResponsiveContainer width="100%" height="100%" minHeight={200}>
        <PieChart>
          <Tooltip content={<ChartTooltip leftAxis={leftAxis} />} />
          {showLegend && <Legend wrapperStyle={{ fontSize: "var(--text-xs)", paddingTop: "10px" }} />}
          <Pie
            data={pieData}
            dataKey={mainSeries.field}
            nameKey={category}
            innerRadius={chartType === "donut" ? "60%" : 0}
            outerRadius="80%"
            paddingAngle={chartType === "donut" ? 3 : 0}
            className="cursor-pointer hover:opacity-90"
            onClick={(entry) => {
              if (onPointClick && entry && entry.payload) {
                onPointClick(entry.payload as Record<string, unknown>);
              }
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  // ─── Горизонтальные оси для bar/stackedBar ───
  const isHorizontal = chartType === "bar" || chartType === "stackedBar";

  // ─── Универсальный ComposedChart ───
  return (
    <ResponsiveContainer width="100%" height="100%" minHeight={200}>
      <ComposedChart
        data={data}
        layout={isHorizontal ? "vertical" : "horizontal"}
        margin={{ top: 10, right: rightAxis ? 20 : 10, left: 10, bottom: 10 }}
      >
        {/* Градиенты для area-серий (если включены) */}
        <defs>
          {gradient && series.map((s, idx) => (
            <linearGradient key={s.field} id={`grad-${gradPrefix}-${s.field}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={colorAt(idx, s.color)} stopOpacity={0.4} />
              <stop offset="95%" stopColor={colorAt(idx, s.color)} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>

        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />}

        {/* Оси: горизонтальная раскладка vs вертикальная */}
        {isHorizontal ? (
          <>
            <XAxis type="number" stroke="var(--color-muted-foreground)" fontSize={11} tickFormatter={(v) => formatValue(v, leftAxis)} />
            <YAxis type="category" dataKey={category} stroke="var(--color-muted-foreground)" fontSize={11} width={90} />
          </>
        ) : (
          <>
            <XAxis dataKey={category} stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} />
            <YAxis yAxisId="left" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} tickFormatter={(v) => formatValue(v, leftAxis)} />
            {rightAxis && (
              <YAxis yAxisId="right" orientation="right" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} tickFormatter={(v) => formatValue(v, rightAxis)} />
            )}
          </>
        )}

        <Tooltip content={<ChartTooltip leftAxis={leftAxis} rightAxis={rightAxis} />} />

        {/* Легенда с переключением серий по клику */}
        {showLegend && (
          <Legend
            wrapperStyle={{ fontSize: "var(--text-xs)", paddingTop: "10px", cursor: "pointer" }}
            onClick={(o) => onToggleSeries && onToggleSeries(String(o.dataKey))}
          />
        )}

        {/* Серии */}
        {series.map((s: ChartSeriesConfig, idx: number) => {
          if (activeSeries[s.field] === false) return null;

          const color = colorAt(idx, s.color);
          const yAxisId = isHorizontal ? undefined : s.yAxisId || "left";
          const activeType = s.type || chartType;
          const stackId = stacked || activeType.includes("stacked") ? "stk1" : undefined;

          if (activeType === "line") {
            return (
              <Line key={s.field} yAxisId={yAxisId} type="monotone" dataKey={s.field}
                name={s.label || s.field} stroke={color} strokeWidth={s.strokeWidth || 2}
                dot={{ r: 3, fill: color }} activeDot={{ r: 6 }}
              />
            );
          }

          if (activeType === "area") {
            return (
              <Area key={s.field} yAxisId={yAxisId} type="monotone" dataKey={s.field}
                name={s.label || s.field} stroke={color}
                fill={gradient ? `url(#grad-${gradPrefix}-${s.field})` : color}
                fillOpacity={gradient ? 1 : 0.25} stackId={stackId}
              />
            );
          }

          return (
            <Bar key={s.field} yAxisId={yAxisId} dataKey={s.field} name={s.label || s.field}
              fill={color} stackId={stackId}
              radius={isHorizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]}
              onClick={(entry) => {
                if (onPointClick && entry && entry.payload) {
                  onPointClick(entry.payload as Record<string, unknown>);
                }
              }}
            />
          );
        })}
      </ComposedChart>
    </ResponsiveContainer>
  );
}