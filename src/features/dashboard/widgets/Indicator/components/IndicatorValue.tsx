import { IndicatorSize } from "../types";
import { valueSizeClasses } from "../types";
import { cn } from "@/utils/cn";

/**
 * Числовое значение показателя. Цвет приходит извне (от статуса).
 */

interface Props {
  value: string;
  color?: string;
  size: IndicatorSize;
}

export function IndicatorValue({ value, color, size }: Props) {
  return (
    <span
      className={cn("tabular-nums transition-colors duration-ind-normal", valueSizeClasses[size])}
      style={color ? { color } : undefined}
    >
      {value}
    </span>
  );
}