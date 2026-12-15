import React, { memo, useMemo } from "react";
import { IndicatorProps } from "./indicator-types";
import { resolveStatusAndColor, formatNumber, aggregateData } from "./indicator-utils";
import { IndicatorValue } from "./IndicatorValue";
import { IndicatorTrend } from "./IndicatorTrend";
import { IndicatorIcon } from "./IndicatorIcon";
import { IndicatorSparkline } from "./IndicatorSparkline";
import { IndicatorFooter } from "./IndicatorFooter";
import { cn } from "../../ utils/cn";

const padClasses = {
  xs: "p-2",
  sm: "p-3",
  md: "p-4",
  lg: "p-5",
  xl: "p-6",
};

export const Indicator = memo(function Indicator(props: IndicatorProps) {
  const { config, dataSources, className, style } = props;

  // 1. Объединяем config и прямо переданные props (props имеют приоритет)
  const cfg = useMemo(() => {
    if (!config) return props;
    return { ...config, ...props };
  }, [config, props]);

  const {
    title,
    subtitle,
    caption,
    targetMin,
    targetMax,
    prefix,
    suffix,
    unit,
    format,
    formatter,
    higherIsBetter = true,
    status,
    comparison = "target",
    deltaMode = "percentage",
    conditions,
    secondaryMetrics,
    layout = "card",
    size = "md",
    icon,
    iconPosition = "right",
    iconColor,
    iconSize,
    colors,
    history,
    showTitle = true,
    showTarget = true,
    showTrend = true,
    showLabel = true,
    showSparkline = true,
    showIcon = true,
    showFooter = true,
    tooltip,
    visible,
  } = cfg;

  // 2. Вычисление основного значения (value) из dataSources или direct-пропса
  const value = useMemo(() => {
    if (cfg.value !== undefined) return cfg.value;
    if (cfg.dataSource && cfg.field && dataSources) {
      const records = dataSources[cfg.dataSource];
      return aggregateData(records, cfg.field, cfg.aggregation || "SUM");
    }
    return 0;
  }, [cfg.value, cfg.dataSource, cfg.field, cfg.aggregation, dataSources]);

  // 3. Вычисление сравниваемого значения из comparisonField
  const comparisonFieldValue = useMemo(() => {
    if (cfg.dataSource && cfg.comparisonField && dataSources) {
      const records = dataSources[cfg.dataSource];
      return aggregateData(records, cfg.comparisonField, cfg.aggregation || "SUM");
    }
    return undefined;
  }, [cfg.dataSource, cfg.comparisonField, cfg.aggregation, dataSources]);

  // Назначаем target или previousValue на основе comparison
  const target = cfg.target ?? (comparison !== "previous" ? comparisonFieldValue : undefined);
  const previousValue = cfg.previousValue ?? (comparison === "previous" ? comparisonFieldValue : undefined);

  // 4. Расчет сравнений и дельты
  const compareTo = useMemo(() => {
    if (comparison === "none") return undefined;
    return comparison === "previous" ? previousValue : target;
  }, [comparison, previousValue, target]);

  const delta = useMemo(() => {
    return compareTo !== undefined ? value - compareTo : undefined;
  }, [compareTo, value]);

  const deltaPct = useMemo(() => {
    return compareTo !== undefined && compareTo !== 0 ? (delta! / Math.abs(compareTo)) * 100 : undefined;
  }, [compareTo, delta]);

  const ratio = useMemo(() => {
    return target && target !== 0 ? value / target : undefined;
  }, [value, target]);

  // 5. Цвет и статус
  const { color, label, conditionIcon } = useMemo(() => {
    return resolveStatusAndColor({
      value,
      target,
      targetMin,
      targetMax,
      status,
      conditions,
      higherIsBetter,
      colors,
      ratio,
      delta,
      deltaPct,
    });
  }, [value, target, targetMin, targetMax, status, conditions, higherIsBetter, colors, ratio, delta, deltaPct]);

  // 6. Форматирование текста
  const formattedValue = useMemo(() => {
    return formatNumber(value, format, formatter, prefix, suffix, unit);
  }, [value, format, formatter, prefix, suffix, unit]);

  const formattedTarget = useMemo(() => {
    if (target === undefined) return undefined;
    return formatNumber(target, format, formatter, prefix, suffix, unit);
  }, [target, format, formatter, prefix, suffix, unit]);

  const formattedTargetRange = useMemo(() => {
    if (targetMin === undefined || targetMax === undefined) return undefined;
    const min = formatNumber(targetMin, format, formatter, prefix, suffix, unit);
    const max = formatNumber(targetMax, format, formatter, prefix, suffix, unit);
    return `${min} ... ${max}`;
  }, [targetMin, targetMax, format, formatter, prefix, suffix, unit]);

  const ActiveIcon = conditionIcon || icon;

  if (visible === false) return null;

  // 7. Режим Inline
  if (layout === "inline") {
    return (
      <span
        role="figure"
        aria-label={title || "Indicator"}
        title={typeof tooltip === "string" ? tooltip : undefined}
        className={cn("inline-flex items-center gap-1.5 font-medium", className)}
        style={style}
      >
        {showTitle && title && <span className="text-muted-foreground">{title}:</span>}
        <IndicatorValue value={formattedValue} color={color} size={size === "xl" || size === "lg" ? "md" : "xs"} />
        {showTrend && delta !== undefined && (
          <IndicatorTrend deltaPct={deltaPct} deltaRaw={delta} size="xs" deltaMode={deltaMode} />
        )}
      </span>
    );
  }

  // 8. Режим Compact
  if (layout === "compact") {
    return (
      <div
        role="figure"
        aria-label={title || "Indicator"}
        title={typeof tooltip === "string" ? tooltip : undefined}
        className={cn("inline-flex items-center gap-2 rounded-md border bg-card px-2.5 py-1 text-card-foreground shadow-sm", className)}
        style={{ borderLeft: `3px solid ${color}`, ...style }}
      >
        {showIcon && ActiveIcon && (
          <IndicatorIcon icon={ActiveIcon} color={iconColor || color} size={iconSize} sizePreset="xs" />
        )}
        <div className="flex items-baseline gap-1.5">
          {showTitle && title && <span className="text-xs font-medium text-muted-foreground">{title}</span>}
          <IndicatorValue value={formattedValue} color={color} size="sm" />
        </div>
        {showTrend && delta !== undefined && (
          <IndicatorTrend deltaPct={deltaPct} deltaRaw={delta} size="xs" deltaMode={deltaMode} />
        )}
      </div>
    );
  }

  // 9. Стандартный режим Card
  return (
    <div
      role="figure"
      aria-label={title || "Indicator"}
      title={typeof tooltip === "string" ? tooltip : undefined}
      className={cn(
        "relative flex flex-col justify-between rounded-lg border bg-card text-card-foreground shadow-sm transition-all duration-200",
        padClasses[size],
        className
      )}
      style={{ borderLeft: `4px solid ${color}`, ...style }}
    >
      {/* Шапка карточки */}
      <div className="flex items-start justify-between gap-2">
        <div>
          {showTitle && title && (
            <h4 className="font-medium uppercase tracking-wide text-muted-foreground text-xs">{title}</h4>
          )}
          {subtitle && <p className="text-xs text-muted-foreground/80">{subtitle}</p>}
        </div>

        {showIcon && ActiveIcon && iconPosition === "right" && (
          <IndicatorIcon icon={ActiveIcon} color={iconColor || color} size={iconSize} sizePreset={size} />
        )}
      </div>

      {/* Основной блок */}
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-2 flex-wrap">
          {showIcon && ActiveIcon && iconPosition === "left" && (
            <IndicatorIcon icon={ActiveIcon} color={iconColor || color} size={iconSize} sizePreset={size} />
          )}
          <IndicatorValue value={formattedValue} color={color} size={size} />
          {showTrend && delta !== undefined && (
            <IndicatorTrend deltaPct={deltaPct} deltaRaw={delta} size={size} deltaMode={deltaMode} />
          )}
        </div>

        {showSparkline && history && history.length > 1 && (
          <div className="ml-auto">
            <IndicatorSparkline data={history} color={color} />
          </div>
        )}
      </div>

      {/* Подвал */}
      {showFooter && (
        <IndicatorFooter
          targetFormatted={formattedTarget}
          targetRangeFormatted={formattedTargetRange}
          label={showLabel ? label : undefined}
          labelColor={color}
          secondaryMetrics={secondaryMetrics}
          caption={caption}
          size={size}
          showTarget={showTarget}
        />
      )}
    </div>
  );
});

export default Indicator;

// import React, { memo, useMemo } from "react";
// import { IndicatorProps } from "./indicator-types";
// import { resolveStatusAndColor, formatNumber, aggregateData } from "./indicator-utils";
// import { IndicatorValue } from "./IndicatorValue";
// import { IndicatorTrend } from "./IndicatorTrend";
// import { IndicatorIcon } from "./IndicatorIcon";
// import { IndicatorSparkline } from "./IndicatorSparkline";
// import { IndicatorFooter } from "./IndicatorFooter";
// import { cn } from "../../ utils/cn";

// const padClasses = {
//   xs: "p-2",
//   sm: "p-3",
//   md: "p-4",
//   lg: "p-5",
//   xl: "p-6",
// };

// export const Indicator = memo(function Indicator({
//   title,
//   subtitle,
//   caption,
//   value,
//   target,
//   targetMin,
//   targetMax,
//   previousValue,
//   prefix,
//   suffix,
//   unit,
//   format,
//   formatter,
//   higherIsBetter = true,
//   status,
//   comparison = "target",
//   deltaMode = "percentage",
//   conditions,
//   secondaryMetrics,
//   layout = "card",
//   size = "md",
//   icon,
//   iconPosition = "right",
//   iconColor,
//   iconSize,
//   colors,
//   history,
//   showTitle = true,
//   showTarget = true,
//   showTrend = true,
//   showLabel = true,
//   showSparkline = true,
//   showIcon = true,
//   showFooter = true,
//   tooltip,
//   className,
//   style,
// }: IndicatorProps) {
//   // Вычисления сравнения (useMemo)[cite: 2]
//   const compareTo = useMemo(() => {
//     if (comparison === "none") return undefined;
//     return comparison === "previous" ? previousValue : target;
//   }, [comparison, previousValue, target]);

//   const delta = useMemo(() => {
//     return compareTo !== undefined ? value - compareTo : undefined;
//   }, [compareTo, value]);

//   const deltaPct = useMemo(() => {
//     return compareTo !== undefined && compareTo !== 0 ? (delta! / Math.abs(compareTo)) * 100 : undefined;
//   }, [compareTo, delta]);

//   const ratio = useMemo(() => {
//     return target && target !== 0 ? value / target : undefined;
//   }, [value, target]);

//   // Вычисление цвета и статуса (useMemo)[cite: 2]
//   const { color, label, conditionIcon } = useMemo(() => {
//     return resolveStatusAndColor({
//       value,
//       target,
//       targetMin,
//       targetMax,
//       status,
//       conditions,
//       higherIsBetter,
//       colors,
//       ratio,
//       delta,
//       deltaPct,
//     });
//   }, [value, target, targetMin, targetMax, status, conditions, higherIsBetter, colors, ratio, delta, deltaPct]);

//   // Расчет тренда (useMemo)[cite: 2]
//   const trendGood = useMemo(() => {
//     if (delta === undefined || delta === 0) return null;
//     return higherIsBetter ? delta > 0 : delta < 0;
//   }, [delta, higherIsBetter]);

//   const formattedValue = useMemo(() => {
//     return formatNumber(value, format, formatter, prefix, suffix, unit);
//   }, [value, format, formatter, prefix, suffix, unit]);

//   const formattedTarget = useMemo(() => {
//     if (target === undefined) return undefined;
//     return formatNumber(target, format, formatter, prefix, suffix, unit);
//   }, [target, format, formatter, prefix, suffix, unit]);

//   const formattedTargetRange = useMemo(() => {
//     if (targetMin === undefined || targetMax === undefined) return undefined;
//     const min = formatNumber(targetMin, format, formatter, prefix, suffix, unit);
//     const max = formatNumber(targetMax, format, formatter, prefix, suffix, unit);
//     return `${min} ... ${max}`;
//   }, [targetMin, targetMax, format, formatter, prefix, suffix, unit]);

//   const ActiveIcon = conditionIcon || icon;

//   // Режим Inline
//   if (layout === "inline") {
//     return (
//       <span
//         role="figure"
//         aria-label={title || "Indicator"}
//         title={typeof tooltip === "string" ? tooltip : undefined}
//         className={cn("inline-flex items-center gap-1.5 font-medium", className)}
//         style={style}
//       >
//         {showTitle && title && <span className="text-muted-foreground">{title}:</span>}
//         <IndicatorValue value={formattedValue} color={color} size={size === "xl" || size === "lg" ? "md" : "xs"} />
//         {showTrend && delta !== undefined && (
//           <IndicatorTrend deltaPct={deltaPct} deltaRaw={delta} size="xs" deltaMode={deltaMode} />
//         )}
//       </span>
//     );
//   }

//   // Режим Compact
//   if (layout === "compact") {
//     return (
//       <div
//         role="figure"
//         aria-label={title || "Indicator"}
//         title={typeof tooltip === "string" ? tooltip : undefined}
//         className={cn("inline-flex items-center gap-2 rounded-md border bg-card px-2.5 py-1 text-card-foreground shadow-sm", className)}
//         style={{ borderLeft: `3px solid ${color}`, ...style }}
//       >
//         {showIcon && ActiveIcon && (
//           <IndicatorIcon icon={ActiveIcon} color={iconColor || color} size={iconSize} sizePreset="xs" />
//         )}
//         <div className="flex items-baseline gap-1.5">
//           {showTitle && title && <span className="text-xs font-medium text-muted-foreground">{title}</span>}
//           <IndicatorValue value={formattedValue} color={color} size="sm" />
//         </div>
//         {showTrend && delta !== undefined && (
//           <IndicatorTrend deltaPct={deltaPct} deltaRaw={delta} size="xs" deltaMode={deltaMode} />
//         )}
//       </div>
//     );
//   }

//   // Стандартный режим Card
//   return (
//     <div
//       role="figure"
//       aria-label={title || "Indicator"}
//       title={typeof tooltip === "string" ? tooltip : undefined}
//       className={cn(
//         "relative flex flex-col justify-between rounded-lg border bg-card text-card-foreground shadow-sm transition-all duration-200",
//         padClasses[size],
//         className
//       )}
//       style={{ borderLeft: `4px solid ${color}`, ...style }}
//     >
//       {/* Шапка карточки */}
//       <div className="flex items-start justify-between gap-2">
//         <div>
//           {showTitle && title && (
//             <h4 className="font-medium uppercase tracking-wide text-muted-foreground text-xs">{title}</h4>
//           )}
//           {subtitle && <p className="text-xs text-muted-foreground/80">{subtitle}</p>}
//         </div>

//         {showIcon && ActiveIcon && iconPosition === "right" && (
//           <IndicatorIcon icon={ActiveIcon} color={iconColor || color} size={iconSize} sizePreset={size} />
//         )}
//       </div>

//       {/* Основной блок */}
//       <div className="mt-2 flex items-baseline justify-between gap-2">
//         <div className="flex items-baseline gap-2 flex-wrap">
//           {showIcon && ActiveIcon && iconPosition === "left" && (
//             <IndicatorIcon icon={ActiveIcon} color={iconColor || color} size={iconSize} sizePreset={size} />
//           )}
//           <IndicatorValue value={formattedValue} color={color} size={size} />
//           {showTrend && delta !== undefined && (
//             <IndicatorTrend deltaPct={deltaPct} deltaRaw={delta} size={size} deltaMode={deltaMode} />
//           )}
//         </div>

//         {showSparkline && history && history.length > 1 && (
//           <div className="ml-auto">
//             <IndicatorSparkline data={history} color={color} />
//           </div>
//         )}
//       </div>

//       {/* Подвал */}
//       {showFooter && (
//         <IndicatorFooter
//           targetFormatted={formattedTarget}
//           targetRangeFormatted={formattedTargetRange}
//           label={showLabel ? label : undefined}
//           labelColor={color}
//           secondaryMetrics={secondaryMetrics}
//           caption={caption}
//           size={size}
//           showTarget={showTarget}
//         />
//       )}
//     </div>
//   );
// });

// export default Indicator;