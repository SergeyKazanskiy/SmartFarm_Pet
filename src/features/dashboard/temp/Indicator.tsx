import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export type IndicatorCondition = {
  /** Threshold as percentage of target, e.g. 1 = 100% of target */
  from?: number;
  to?: number;
  color: string; // any CSS color, or a token like "hsl(var(--primary))"
  label?: string;
};

export interface IndicatorProps {
  title?: string;
  value: number;
  target?: number;
  /** Previous value for delta comparison. Falls back to target. */
  previousValue?: number;
  format?: (n: number) => string;
  /** Higher is better (default true). Flips color of the delta arrow. */
  higherIsBetter?: boolean;
  /** Custom conditional formatting rules (evaluated in order). */
  conditions?: IndicatorCondition[];
  className?: string;
  /** Visual density */
  size?: "sm" | "md" | "lg";
}

const defaultFormat = (n: number) =>
  new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(n);

function resolveColor({
  value,
  target,
  conditions,
  higherIsBetter,
}: {
  value: number;
  target?: number;
  conditions?: IndicatorCondition[];
  higherIsBetter: boolean;
}): { color: string; label?: string } {
  if (conditions && target !== undefined && target !== 0) {
    const ratio = value / target;
    const match = conditions.find(
      (c) =>
        (c.from === undefined || ratio >= c.from) &&
        (c.to === undefined || ratio <= c.to),
    );
    if (match) return { color: match.color, label: match.label };
  }
  if (target === undefined) {
    return { color: "hsl(var(--muted-foreground))" };
  }
  const meets = higherIsBetter ? value >= target : value <= target;
  return {
    color: meets ? "oklch(0.72 0.17 155)" : "oklch(0.62 0.22 27)",
    label: meets ? "On target" : "Below target",
  };
}

export function Indicator({
  title,
  value,
  target,
  previousValue,
  format = defaultFormat,
  higherIsBetter = true,
  conditions,
  className,
  size = "md",
}: IndicatorProps) {
  const compareTo = previousValue ?? target;
  const delta = compareTo !== undefined ? value - compareTo : undefined;
  const deltaPct =
    compareTo !== undefined && compareTo !== 0
      ? (delta! / Math.abs(compareTo)) * 100
      : undefined;

  const { color, label } = resolveColor({
    value,
    target,
    conditions,
    higherIsBetter,
  });

  const isUp = delta !== undefined && delta > 0;
  const isDown = delta !== undefined && delta < 0;
  const trendGood =
    delta === undefined || delta === 0
      ? null
      : higherIsBetter
        ? isUp
        : isDown;

  const trendColor =
    trendGood === null
      ? "hsl(var(--muted-foreground))"
      : trendGood
        ? "oklch(0.72 0.17 155)"
        : "oklch(0.62 0.22 27)";

  const sizes = {
    sm: { pad: "p-3", title: "text-xs", value: "text-2xl", meta: "text-xs" },
    md: { pad: "p-4", title: "text-sm", value: "text-4xl", meta: "text-sm" },
    lg: { pad: "p-6", title: "text-base", value: "text-5xl", meta: "text-sm" },
  }[size];

  const TrendIcon = isUp ? ArrowUp : isDown ? ArrowDown : Minus;

  return (
    <div
      role="figure"
      aria-label={title ?? "Indicator"}
      className={cn(
        "flex flex-col justify-between rounded-lg border bg-card text-card-foreground shadow-sm",
        sizes.pad,
        className,
      )}
      style={{ borderLeft: `4px solid ${color}` }}
    >
      {title && (
        <div
          className={cn(
            "font-medium uppercase tracking-wide text-muted-foreground",
            sizes.title,
          )}
        >
          {title}
        </div>
      )}

      <div className="mt-2 flex items-baseline gap-2">
        <span
          className={cn("font-semibold tabular-nums", sizes.value)}
          style={{ color }}
        >
          {format(value)}
        </span>
        {deltaPct !== undefined && (
          <span
            className={cn("inline-flex items-center gap-0.5 font-medium", sizes.meta)}
            style={{ color: trendColor }}
          >
            <TrendIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {Math.abs(deltaPct).toFixed(1)}%
          </span>
        )}
      </div>

      <div
        className={cn(
          "mt-2 flex items-center justify-between text-muted-foreground",
          sizes.meta,
        )}
      >
        {target !== undefined ? (
          <span>Target: <span className="tabular-nums">{format(target)}</span></span>
        ) : (
          <span />
        )}
        {label && (
          <span className="font-medium" style={{ color }}>
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

export default Indicator;
