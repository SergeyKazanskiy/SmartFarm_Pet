import { ArrowUp, ArrowDown, Minus } from "@/features/dashboard/components/icons";
import { IndicatorSize, TrendDirection } from "../types";
import { trendTextSizes } from "../types";
import { cn } from "@/utils/cn";

/**
 * Стрелка + число дельты. Направление — по direction или по знаку deltaRaw (auto).
 */

interface Props {
  deltaPct?: number;
  deltaRaw?: number;
  direction?: TrendDirection;
  color?: string;
  size: IndicatorSize;
  deltaMode?: "difference" | "percentage";
  formattedDelta?: string;
}

export function IndicatorTrend({ deltaPct, deltaRaw, direction = "auto", color, size, deltaMode = "percentage", formattedDelta }: Props) {
  // Направление → иконка
  const isUp = direction === "up" || (direction === "auto" && (deltaRaw ?? 0) > 0);
  const isDown = direction === "down" || (direction === "auto" && (deltaRaw ?? 0) < 0);
  const Icon = isUp ? ArrowUp : isDown ? ArrowDown : Minus;

  // Текст дельты
  let displayText = "";
  if (formattedDelta) displayText = formattedDelta;
  else if (deltaMode === "percentage" && deltaPct !== undefined) displayText = `${Math.abs(deltaPct).toFixed(1)}%`;
  else if (deltaRaw !== undefined) displayText = `${Math.abs(deltaRaw)}`;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-xs font-[var(--font-weight-medium)] transition-colors duration-normal",
        trendTextSizes[size],
      )}
      style={{ color }}
    >
      {/* Иконка масштабируется через 1em — размер = font-size родителя */}
      <Icon className="w-[1em] h-[1em] transition-transform duration-normal" aria-hidden="true" />
      <span>{displayText}</span>
    </span>
  );
}