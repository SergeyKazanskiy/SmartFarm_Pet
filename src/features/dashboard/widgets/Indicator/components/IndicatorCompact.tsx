"use client";

import { IndicatorProps } from "../types";
import { prepareIndicatorData } from "../utils";
import { useIndicatorLabels } from "../hooks/useIndicatorLabels";
import { IndicatorIcon } from "./IndicatorIcon";
import { IndicatorValue } from "./IndicatorValue";
import { IndicatorTrend } from "./IndicatorTrend";
import { cn } from "@/utils/cn";

/**
 * Компактный layout: одна строка — иконка, название, значение, тренд.
 */

interface Props extends IndicatorProps {}

export function IndicatorCompact(props: Props) {
  const labels = useIndicatorLabels();
  const d = prepareIndicatorData(props, labels);

  return (
    <div
      role="figure"
      aria-label={d.title || labels.ariaLabel}
      title={d.tooltip}
      className={cn(
        // Строка-плашка
        "inline-flex items-center gap-ind-md rounded-[var(--radius-md)] border border-border bg-surface text-foreground",
        "px-ind-md py-ind-xs shadow-[var(--shadow-sm)]",
        props.className,
      )}
      style={{ borderLeft: `calc(3px * var(--intensity-scale,1)) solid ${d.color}`, ...props.style }}
    >
      {d.showIcon && d.icon && (
        <IndicatorIcon icon={d.icon} color={d.iconColor || d.color} size={d.iconSize} sizePreset="xs" />
      )}
      <div className="flex items-baseline gap-ind-sm">
        {d.showTitle && d.title && (
          <span className="text-ind-xs font-[var(--font-weight-medium)] text-muted-foreground">{d.title}</span>
        )}
        <IndicatorValue value={d.formattedValue} color={d.color} size="sm" />
      </div>
      {d.showTrend && d.delta !== undefined && (
        <IndicatorTrend deltaPct={d.deltaPct} deltaRaw={d.delta} size="xs" deltaMode={d.deltaMode} />
      )}
    </div>
  );
}