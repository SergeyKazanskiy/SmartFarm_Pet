import React, { memo } from "react";
import { TooltipProps } from "recharts";
import { ChartAxisConfig } from "./chart-types";
import { formatValue } from "./chart-utils";


// 1. Описываем элемент массива payload
export interface ChartTooltipPayloadItem {
  name?: string;
  value?: number | string;
  color?: string;
  dataKey?: string | number;
  payload?: Record<string, unknown>;
  yAxisId?: string;
}

interface CustomTooltipProps extends TooltipProps<number, string> {
  leftAxis?: ChartAxisConfig;
  rightAxis?: ChartAxisConfig;
  active?: boolean;
  payload?: ChartTooltipPayloadItem[];
  label?: string | number;
}

export const ChartTooltip = memo(function ChartTooltip({
  active,
  payload,
  label,
  leftAxis,
  rightAxis,
}: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/95 p-3 text-xs shadow-xl backdrop-blur">
      <div className="font-semibold text-slate-200 mb-1.5 border-b border-slate-800 pb-1">
        {String(label)}
      </div>
      <div className="space-y-1">
        {payload.map((entry, idx) => {
          const isRight = entry.yAxisId === "right";
          const axisCfg = isRight ? rightAxis : leftAxis;
          return (
            <div key={idx} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                {entry.name}:
              </span>
              <span className="font-mono font-medium text-slate-100">
                {formatValue(entry.value, axisCfg)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
});