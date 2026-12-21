import { TooltipProps } from "recharts";
import { ChartAxisConfig } from "../types/types";
import { formatValue } from "../utils";

/**
 * Кастомный тултип Recharts: заголовок (категория) + строки по сериям
 * с форматированием под левую/правую ось.
 */

interface PayloadItem {
  name?: string;
  value?: number | string;
  color?: string;
  dataKey?: string | number;
  payload?: Record<string, unknown>;
  yAxisId?: string;
}

interface Props extends Omit<TooltipProps<number, string>, "payload"> {
  leftAxis?: ChartAxisConfig;
  rightAxis?: ChartAxisConfig;
  payload?: PayloadItem[];
  label?: string | number;
}

export function ChartTooltip({ active, payload, label, leftAxis, rightAxis }: Props) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="rounded-[var(--radius-lg)] border border-border bg-surface/95 p-3 text-xs shadow-[var(--shadow-lg)] backdrop-blur">
      {/* Заголовок — значение категории */}
      <div className="font-[var(--font-weight-semibold)] text-foreground mb-1.5 border-b border-border pb-1">
        {String(label)}
      </div>

      {/* Строки серий */}
      <div className="space-y-1">
        {payload.map((entry, idx) => {
          const isRight = entry.yAxisId === "right";
          const axisCfg = isRight ? rightAxis : leftAxis;
          return (
            <div key={idx} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                {entry.name}:
              </span>
              <span className="font-mono font-[var(--font-weight-medium)] text-foreground">
                {formatValue(entry.value, axisCfg)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}