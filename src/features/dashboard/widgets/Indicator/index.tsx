"use client";

import "./styles.css";
import { IndicatorProps } from "./types";
import { IndicatorCard } from "./components/IndicatorCard";
import { IndicatorCompact } from "./components/IndicatorCompact";
import { IndicatorInline } from "./components/IndicatorInline";

// Публичный API виджета: компонент Indicator + реэкспорт типов и утилит.
export type {
  IndicatorProps, IndicatorJsonConfig, IndicatorStatus, IndicatorFormatType,
  IndicatorSize, IndicatorLayout, IndicatorColorMap, IndicatorCondition,
  IndicatorAggregation, SecondaryMetric, IndicatorStatusLabels,
} from "./types";
export { formatNumber, aggregateData, resolveStatusAndColor } from "./utils";

/**
 * Диспатчер виджета: выбирает layout по props.layout и делегирует рендер.
 */

interface Props extends IndicatorProps {}

export function Indicator(props: Props) {
  if (props.visible === false) return null;
  const layout = props.layout ?? "card";
  if (layout === "inline") return <IndicatorInline {...props} />;
  if (layout === "compact") return <IndicatorCompact {...props} />;
  return <IndicatorCard {...props} />;
}

export default Indicator;