"use client";

import { IndicatorProps } from "../types";
import { cardPadClasses } from "../types";
import { prepareIndicatorData } from "../utils";
import { useIndicatorLabels } from "../hooks/useIndicatorLabels";
import { IndicatorHeader } from "./IndicatorHeader";
import { IndicatorValue } from "./IndicatorValue";
import { IndicatorTrend } from "./IndicatorTrend";
import { IndicatorIcon } from "./IndicatorIcon";
import { IndicatorSparkline } from "./IndicatorSparkline";
import { IndicatorFooter } from "./IndicatorFooter";
import { cn } from "@/utils/cn";

/**
 * Карточка KPI: шапка, тело (значение + тренд + спарклайн), подвал.
 */

interface Props extends IndicatorProps {}

export function IndicatorCard(props: Props) {
  const labels = useIndicatorLabels();
  const d = prepareIndicatorData(props, labels);

  return (
    <div
      role="figure"
      aria-label={d.title || labels.ariaLabel}
      title={d.tooltip}
      className={cn(
        // Внешняя форма: рамка, фон, скругление, тень, плавность
        "relative flex flex-col justify-between rounded-[var(--radius-lg)] border border-border bg-surface text-foreground",
        "shadow-[var(--shadow-sm)] transition-all duration-ind-fast",
        cardPadClasses[d.size],
        props.className,
      )}
      style={{ borderLeft: `calc(4px * var(--intensity-scale,1)) solid ${d.color}`, ...props.style }}
    >
      {/* Шапка */}
      <IndicatorHeader
        title={d.title} subtitle={d.subtitle}
        showTitle={d.showTitle} showIcon={d.showIcon}
        icon={d.icon} iconColor={d.iconColor || d.color} iconSize={d.iconSize}
        size={d.size} iconPosition={d.iconPosition}
      />

      {/* Тело: значение + тренд слева, спарклайн справа */}
      <div className="mt-ind-sm flex items-baseline justify-between gap-ind-md">
        <div className="flex flex-wrap items-baseline gap-ind-md">
          {d.showIcon && d.icon && d.iconPosition === "left" && (
            <IndicatorIcon icon={d.icon} color={d.iconColor || d.color} size={d.iconSize} sizePreset={d.size} />
          )}
          <IndicatorValue value={d.formattedValue} color={d.color} size={d.size} />
          {d.showTrend && d.delta !== undefined && (
            <IndicatorTrend deltaPct={d.deltaPct} deltaRaw={d.delta} size={d.size} deltaMode={d.deltaMode} />
          )}
        </div>
        {d.showSparkline && d.history && d.history.length > 1 && (
          <div className="ml-auto">
            <IndicatorSparkline data={d.history} color={d.color} />
          </div>
        )}
      </div>

      {/* Подвал: цель, метка статуса, вторичные метрики */}
      {d.showFooter && (
        <IndicatorFooter
          targetLabel={labels.target}
          targetFormatted={d.formattedTarget}
          targetRangeFormatted={d.formattedTargetRange}
          label={d.showLabel ? d.label : undefined}
          labelColor={d.color}
          secondaryMetrics={d.secondaryMetrics}
          caption={d.caption}
          size={d.size}
          showTarget={d.showTarget}
        />
      )}
    </div>
  );
}