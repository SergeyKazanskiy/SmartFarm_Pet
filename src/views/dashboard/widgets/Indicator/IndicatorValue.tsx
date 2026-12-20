import React, { memo } from "react";
import { IndicatorSize } from "./indicator-types";
import { cn } from "../../ utils/cn";

interface IndicatorValueProps {
  value: string;
  color?: string;
  size: IndicatorSize;
}

const sizeClasses: Record<IndicatorSize, string> = {
  xs: "text-lg font-semibold",
  sm: "text-xl font-semibold",
  md: "text-3xl font-bold",
  lg: "text-4xl font-bold",
  xl: "text-5xl font-extrabold",
};

export const IndicatorValue = memo(function IndicatorValue({
  value,
  color,
  size,
}: IndicatorValueProps) {
  return (
    <span
      className={cn("tabular-nums transition-colors duration-300", sizeClasses[size])}
      style={color ? { color } : undefined}
    >
      {value}
    </span>
  );
});