import React, { memo } from "react";
import { ArrowUp, ArrowDown, Minus } from "../../components/icons";
import { IndicatorSize, TrendDirection } from "./indicator-types";
import { cn } from "../../ utils/cn";

interface IndicatorTrendProps {
  deltaPct?: number;
  deltaRaw?: number;
  direction?: TrendDirection;
  color?: string;
  size: IndicatorSize;
  deltaMode?: "difference" | "percentage";
  formattedDelta?: string;
}

const iconSizes: Record<IndicatorSize, string> = {
  xs: "h-3 w-3",
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
  xl: "h-6 w-6",
};

const textSizes: Record<IndicatorSize, string> = {
  xs: "text-xs",
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
  xl: "text-lg",
};

export const IndicatorTrend = memo(function IndicatorTrend({
  deltaPct,
  deltaRaw,
  direction = "auto",
  color,
  size,
  deltaMode = "percentage",
  formattedDelta,
}: IndicatorTrendProps) {
  const isUp = direction === "up" || (direction === "auto" && (deltaRaw ?? 0) > 0);
  const isDown = direction === "down" || (direction === "auto" && (deltaRaw ?? 0) < 0);

  const Icon = isUp ? ArrowUp : isDown ? ArrowDown : Minus;

  let displayText = "";
  if (formattedDelta) {
    displayText = formattedDelta;
  } else if (deltaMode === "percentage" && deltaPct !== undefined) {
    displayText = `${Math.abs(deltaPct).toFixed(1)}%`;
  } else if (deltaRaw !== undefined) {
    displayText = `${Math.abs(deltaRaw)}`;
  }

  return (
    <span
      className={cn("inline-flex items-center gap-0.5 font-medium transition-colors duration-300", textSizes[size])}
      style={{ color }}
    >
      <Icon className={cn(iconSizes[size], "transition-transform duration-300")} aria-hidden="true" />
      <span>{displayText}</span>
    </span>
  );
});