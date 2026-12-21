import { IndicatorSize, SecondaryMetric } from "../types";
import { footerMetaSizes } from "../types";
import { IndicatorTrend } from "./IndicatorTrend";
import { cn } from "@/utils/cn";

/**
 * Подвал карточки: цель / диапазон, метка статуса, вторичные метрики, caption.
 */

interface Props {
  targetFormatted?: string;
  targetRangeFormatted?: string;
  targetLabel?: string;
  label?: string;
  labelColor?: string;
  secondaryMetrics?: SecondaryMetric[];
  caption?: string;
  size: IndicatorSize;
  showTarget?: boolean;
}

export function IndicatorFooter({ targetFormatted, targetRangeFormatted, targetLabel = "Цель", label, labelColor, secondaryMetrics, caption, size, showTarget = true }: Props) {
  const targetText = targetRangeFormatted || targetFormatted;

  return (
    <div className={cn("mt-2 flex flex-col gap-1 text-muted-foreground", footerMetaSizes[size])}>
      {/* Строка с целью и меткой статуса */}
      <div className="flex flex-wrap items-center justify-between gap-sm">
        {showTarget && targetText ? (
          <span>
            {targetLabel}: <span className="font-[var(--font-weight-medium)] tabular-nums">{targetText}</span>
          </span>
        ) : <span />}
        {label && <span className="font-[var(--font-weight-semibold)]" style={{ color: labelColor }}>{label}</span>}
      </div>

      {/* Вторичные метрики */}
      {secondaryMetrics && secondaryMetrics.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-x-md gap-y-xs border-t border-border pt-1">
          {secondaryMetrics.map((metric, idx) => (
            <div key={idx} className="flex items-center gap-xs">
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

      {/* Текстовая сноска */}
      {caption && <p className="mt-0.5 text-xs text-muted-foreground">{caption}</p>}
    </div>
  );
}