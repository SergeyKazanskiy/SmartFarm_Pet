import React, { memo } from "react";
import { IndicatorSize, SecondaryMetric } from "./indicator-types";
import { IndicatorTrend } from "./IndicatorTrend";
import { cn } from "../../ utils/cn";

interface IndicatorFooterProps {
  targetFormatted?: string;
  targetRangeFormatted?: string;
  label?: string;
  labelColor?: string;
  secondaryMetrics?: SecondaryMetric[];
  caption?: string;
  size: IndicatorSize;
  showTarget?: boolean;
}

const metaSizes: Record<IndicatorSize, string> = {
  xs: "text-[10px]",
  sm: "text-xs",
  md: "text-sm",
  lg: "text-sm",
  xl: "text-base",
};

export const IndicatorFooter = memo(function IndicatorFooter({
  targetFormatted,
  targetRangeFormatted,
  label,
  labelColor,
  secondaryMetrics,
  caption,
  size,
  showTarget = true,
}: IndicatorFooterProps) {
  return (
    <div className={cn("mt-2 flex flex-col gap-1 text-muted-foreground", metaSizes[size])}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        {showTarget && (targetFormatted || targetRangeFormatted) ? (
          <span>
            Цель: <span className="font-medium tabular-nums">{targetRangeFormatted || targetFormatted}</span>
          </span>
        ) : <span />}

        {label && (
          <span className="font-semibold" style={{ color: labelColor }}>
            {label}
          </span>
        )}
      </div>

      {secondaryMetrics && secondaryMetrics.length > 0 && (
        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 border-t pt-1 border-border/50">
          {secondaryMetrics.map((metric, idx) => (
            <div key={idx} className="flex items-center gap-1">
              <span className="text-muted-foreground">{metric.label}:</span>
              <IndicatorTrend
                deltaRaw={metric.value}
                direction={metric.direction}
                size="xs"
                formattedDelta={metric.format ? metric.format(metric.value) : undefined}
              />
            </div>
          ))}
        </div>
      )}

      {caption && <p className="text-xs text-muted-foreground/80 mt-0.5">{caption}</p>}
    </div>
  );
});