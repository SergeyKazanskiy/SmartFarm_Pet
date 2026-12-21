"use client";

import { ChartAxisConfig, ChartSeriesConfig } from "../types";
import { formatValue } from "../utils";

/**
 * Heatmap без библиотек.
 * 1D (без categoryX) — одна колонка, по строке на категорию.
 * 2D (с categoryX) — сетка Y × X, значение в каждой ячейке.
 * Цвет — через color-mix: 0% → --color-secondary, 100% → highColor.
 */

interface Props {
  data: Record<string, unknown>[];
  categoryY: string;
  categoryX?: string;
  series: ChartSeriesConfig;
  leftAxis?: ChartAxisConfig;
}

// Цвет ячейки: t ∈ [0, 1]. highColor — серия или danger.
function heatColor(t: number, highColor: string): string {
  const pct = Math.round(Math.max(0, Math.min(1, t)) * 100);
  return `color-mix(in oklch, ${highColor} ${pct}%, var(--color-secondary))`;
}

export function HeatmapChart({ data, categoryY, categoryX, series, leftAxis }: Props) {
  if (!data.length) return null;

  const valueField = series.field;
  const highColor = series.color ?? "var(--color-indicator-danger)";

  // X-ось: уникальные значения categoryX или одна колонка
  const xValues: string[] = categoryX
    ? Array.from(new Set(data.map((r) => String(r[categoryX]))))
    : ["__single__"];

  // Y-ось: уникальные значения categoryY
  const yValues: string[] = Array.from(new Set(data.map((r) => String(r[categoryY]))));

  // Матрица: y → x → value (дубликаты суммируем)
  const cells = new Map<string, Map<string, number>>();
  for (const row of data) {
    const y = String(row[categoryY]);
    const x = categoryX ? String(row[categoryX]) : "__single__";
    const raw = Number(row[valueField]);
    if (!cells.has(y)) cells.set(y, new Map());
    const rowMap = cells.get(y)!;
    rowMap.set(x, (rowMap.get(x) ?? 0) + (isNaN(raw) ? 0 : raw));
  }

  // Максимум для нормализации
  let maxVal = 0;
  for (const rowMap of cells.values()) {
    for (const v of rowMap.values()) if (v > maxVal) maxVal = v;
  }

  return (
    <div className="h-full w-full overflow-auto p-2">
      <table className="w-full border-separate border-spacing-1 text-xs">
        {/* Заголовки X (только для 2D) */}
        {categoryX && (
          <thead>
            <tr>
              {/* Пустая угловая ячейка */}
              <th className="w-40" />
              {xValues.map((x) => (
                <th
                  key={x}
                  className="px-1 text-center font-[var(--font-weight-medium)] text-muted-foreground"
                >
                  {x}
                </th>
              ))}
            </tr>
          </thead>
        )}

        <tbody>
          {yValues.map((y) => (
            <tr key={y}>
              {/* Подпись Y */}
              <td className="w-40 pr-2 text-xs text-muted-foreground truncate">{y}</td>

              {/* Ячейки */}
              {xValues.map((x) => {
                const val = cells.get(y)?.get(x) ?? 0;
                const t = maxVal > 0 ? val / maxVal : 0;
                const label = formatValue(val, leftAxis);
                const tooltip = categoryX ? `${y} / ${x}: ${label}` : `${y}: ${label}`;

                return (
                  <td
                    key={x}
                    title={tooltip}
                    className="h-8 rounded-sm px-1 text-center tabular-nums text-foreground"
                    style={{ background: heatColor(t, highColor) }}
                  >
                    {val > 0 ? label : ""}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Легенда-шкала */}
      <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
        <span>0</span>
        <div
          className="h-2 flex-1 rounded-sm"
          style={{
            background: `linear-gradient(in oklch to right, var(--color-secondary), ${highColor})`,
          }}
        />
        <span>{formatValue(maxVal, leftAxis)}</span>
      </div>
    </div>
  );
}