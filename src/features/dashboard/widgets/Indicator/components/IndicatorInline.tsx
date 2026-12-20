"use client";

import { IndicatorProps } from "../types";
import { prepareIndicatorData } from "../utils";
import { useIndicatorLabels } from "../hooks/useIndicatorLabels";
import { IndicatorValue } from "./IndicatorValue";
import { IndicatorTrend } from "./IndicatorTrend";
import { cn } from "@/utils/cn";

/**
 * Inline-режим: показатель встраивается в текст ("КПД смены: 94.2% ↑").
 */

interface Props extends IndicatorProps {}

export function IndicatorInline(props: Props) {
  const labels = useIndicatorLabels();
  const d = prepareIndicatorData(props, labels);
  const valueSize = d.size === "xl" || d.size === "lg" ? "md" : "xs";

  return (
    <span
      role="figure"
      aria-label={d.title || labels.ariaLabel}
      title={d.tooltip}
      className={cn(
        "inline-flex items-center gap-ind-sm font-[var(--font-weight-medium)]",
        props.className,
      )}
      style={props.style}
    >
      {d.showTitle && d.title && <span className="text-muted-foreground">{d.title}:</span>}
      <IndicatorValue value={d.formattedValue} color={d.color} size={valueSize} />
      {d.showTrend && d.delta !== undefined && (
        <IndicatorTrend deltaPct={d.deltaPct} deltaRaw={d.delta} size="xs" deltaMode={d.deltaMode} />
      )}
    </span>
  );
}