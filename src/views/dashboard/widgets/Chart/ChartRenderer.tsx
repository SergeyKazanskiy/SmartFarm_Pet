import React, { memo } from "react";
import { ResponsiveContainer, ComposedChart, Line, Bar, Area, PieChart, Pie,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine } from "recharts";
import { ChartJsonConfig } from "./chart-types";
import { DEFAULT_DARK_PALETTE, formatValue } from "./chart-utils";
import { ChartTooltip } from "./ChartTooltip";


interface ChartRendererProps {
  config: ChartJsonConfig;
  data: Record<string, unknown>[];
  activeSeries: Record<string, boolean>;
  zoomState?: { refAreaLeft?: string; refAreaRight?: string };
  onPointClick?: (row: Record<string, unknown>) => void;
  onToggleSeries?: (dataKey: string) => void;
}

export const ChartRenderer = memo(function ChartRenderer({ config, data, activeSeries, onPointClick, onToggleSeries }: ChartRendererProps) {
  const { chartType, category, series, palette = DEFAULT_DARK_PALETTE,
    leftAxis, rightAxis, showGrid = true, showLegend = true, stacked, gradient } = config;

  const colorAt = (i: number, custom?: string) => custom || palette[i % palette.length];

  if (chartType === "pie" || chartType === "donut") {
    const mainSeries = series[0];
    if (!mainSeries) return null;

    // Подготавливаем данные с добавлением цвета для каждого сегмента
    const pieData = data.map((item, idx) => ({
      ...item,
      fill: colorAt(idx),
    }));

    return (
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip content={<ChartTooltip leftAxis={leftAxis} />} />
          {showLegend && <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} />}
          <Pie
            data={pieData}
            //label={true}
            dataKey={mainSeries.field}
            nameKey={category}
            innerRadius={chartType === "donut" ? "60%" : 0}
            outerRadius="80%"
            paddingAngle={chartType === "donut" ? 3 : 0}
            className="cursor-pointer hover:opacity-90"
            onClick={(entry) => {
              if (onPointClick && entry && entry.payload) {
                onPointClick(entry.payload as Record<string, unknown>);
              }
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  const isHorizontal = chartType === "bar" || chartType === "stackedBar";

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart
        data={data}
        layout={isHorizontal ? "vertical" : "horizontal"}
        margin={{ top: 10, right: rightAxis ? 20 : 10, left: 10, bottom: 10 }}
      >
        <defs>
          {gradient &&
            series.map((s, idx) => (
              <linearGradient key={s.field} id={`grad-${s.field}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colorAt(idx, s.color)} stopOpacity={0.4} />
                <stop offset="95%" stopColor={colorAt(idx, s.color)} stopOpacity={0.0} />
              </linearGradient>
            ))}
        </defs>

        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />}

        {isHorizontal ? (
          <>
            <XAxis
              type="number"
              stroke="#64748b"
              fontSize={11}
              tickFormatter={(v) => formatValue(v, leftAxis)}
            />
            <YAxis type="category" dataKey={category} stroke="#64748b" fontSize={11} width={90} />
          </>
        ) : (
          <>
            <XAxis dataKey={category} stroke="#64748b" fontSize={11} tickLine={false} />
            <YAxis
              yAxisId="left"
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              tickFormatter={(v) => formatValue(v, leftAxis)}
            />
            {rightAxis && (
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="#64748b"
                fontSize={11}
                tickLine={false}
                tickFormatter={(v) => formatValue(v, rightAxis)}
              />
            )}
          </>
        )}

        <Tooltip content={<ChartTooltip leftAxis={leftAxis} rightAxis={rightAxis} />} />
        {showLegend && (
          <Legend
            wrapperStyle={{ fontSize: "12px", paddingTop: "10px", cursor: "pointer" }}
            onClick={(o) => onToggleSeries && onToggleSeries(String(o.dataKey))}
          />
        )}

        {series.map((s, idx) => {
          if (activeSeries[s.field] === false) return null;

          const color = colorAt(idx, s.color);
          const yAxisId = isHorizontal ? undefined : s.yAxisId || "left";
          const activeType = s.type || chartType;
          const stackId = stacked || activeType.includes("stacked") ? "stk1" : undefined;

          if (activeType === "line") {
            return (
              <Line
                key={s.field}
                yAxisId={yAxisId}
                type="monotone"
                dataKey={s.field}
                name={s.label || s.field}
                stroke={color}
                strokeWidth={s.strokeWidth || 2}
                dot={{ r: 3, fill: color }}
                activeDot={{ r: 6 }}
              />
            );
          }

          if (activeType === "area") {
            return (
              <Area
                key={s.field}
                yAxisId={yAxisId}
                type="monotone"
                dataKey={s.field}
                name={s.label || s.field}
                stroke={color}
                fill={gradient ? `url(#grad-${s.field})` : color}
                fillOpacity={gradient ? 1 : 0.25}
                stackId={stackId}
              />
            );
          }

          return (
            <Bar
              key={s.field}
              yAxisId={yAxisId}
              dataKey={s.field}
              name={s.label || s.field}
              fill={color}
              stackId={stackId}
              radius={isHorizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]}
              onClick={(entry) => {
                if (onPointClick && entry && entry.payload) {
                  onPointClick(entry.payload as Record<string, unknown>);
                }
              }}
            />
          );
        })}
      </ComposedChart>
    </ResponsiveContainer>
  );
});
// import React, { memo } from "react";
// import { ResponsiveContainer, ComposedChart, Line, Bar, Area, PieChart, Pie, Cell,
//   XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine } from "recharts";
// import { ChartJsonConfig } from "./chart-types";
// import { DEFAULT_DARK_PALETTE, formatValue } from "./chart-utils";
// import { ChartTooltip } from "./ChartTooltip";

// interface ChartRendererProps {
//   config: ChartJsonConfig;
//   data: Record<string, unknown>[];
//   activeSeries: Record<string, boolean>;
//   zoomState?: { refAreaLeft?: string; refAreaRight?: string };
//   onPointClick?: (row: Record<string, unknown>) => void;
// }

// export const ChartRenderer = memo(function ChartRenderer({
//   config,
//   data,
//   activeSeries,
//   onPointClick,
// }: ChartRendererProps) {
//   const {
//     chartType,
//     category,
//     series,
//     palette = DEFAULT_DARK_PALETTE,
//     leftAxis,
//     rightAxis,
//     showGrid = true,
//     showLegend = true,
//     stacked,
//     gradient,
//   } = config;

//   const colorAt = (i: number, custom?: string) => custom || palette[i % palette.length];

//   // 1. Круговая / Донат диаграмма
//   if (chartType === "pie" || chartType === "donut") {
//     const mainSeries = series[0];
//     if (!mainSeries) return null;

//     return (
//       <ResponsiveContainer width="100%" height="100%">
//         <PieChart>
//           <Tooltip content={<ChartTooltip leftAxis={leftAxis} />} />
//           {showLegend && <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} />}
//           <Pie
//             data={data}
//             dataKey={mainSeries.field}
//             nameKey={category}
//             innerRadius={chartType === "donut" ? "60%" : 0}
//             outerRadius="80%"
//             paddingAngle={chartType === "donut" ? 3 : 0}
//             onClick={(entry) => {
//               if (onPointClick && entry && entry.payload) {
//                 onPointClick(entry.payload as Record<string, unknown>);
//               }
//             }}
//           >
//             {data.map((_, i) => (
//               <Cell key={i} fill={colorAt(i)} className="cursor-pointer hover:opacity-80" />
//             ))}
//           </Pie>
//         </PieChart>
//       </ResponsiveContainer>
//     );
//   }

//   // 2. Универсальный ComposedChart (Line, Bar, Column, Area, Stacked, Mixed)
//   const isHorizontal = chartType === "bar" || chartType === "stackedBar";

//   return (
//     <ResponsiveContainer width="100%" height="100%">
//       <ComposedChart
//         data={data}
//         layout={isHorizontal ? "vertical" : "horizontal"}
//         margin={{ top: 10, right: rightAxis ? 20 : 10, left: 10, bottom: 10 }}
//       >
//         <defs>
//           {gradient &&
//             series.map((s, idx) => (
//               <linearGradient key={s.field} id={`grad-${s.field}`} x1="0" y1="0" x2="0" y2="1">
//                 <stop offset="5%" stopColor={colorAt(idx, s.color)} stopOpacity={0.4} />
//                 <stop offset="95%" stopColor={colorAt(idx, s.color)} stopOpacity={0.0} />
//               </linearGradient>
//             ))}
//         </defs>

//         {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />}

//         {isHorizontal ? (
//           <>
//             <XAxis
//               type="number"
//               stroke="#64748b"
//               fontSize={11}
//               tickFormatter={(v) => formatValue(v, leftAxis)}
//             />
//             <YAxis type="category" dataKey={category} stroke="#64748b" fontSize={11} width={90} />
//           </>
//         ) : (
//           <>
//             <XAxis dataKey={category} stroke="#64748b" fontSize={11} tickLine={false} />
//             <YAxis
//               yAxisId="left"
//               stroke="#64748b"
//               fontSize={11}
//               tickLine={false}
//               tickFormatter={(v) => formatValue(v, leftAxis)}
//             />
//             {rightAxis && (
//               <YAxis
//                 yAxisId="right"
//                 orientation="right"
//                 stroke="#64748b"
//                 fontSize={11}
//                 tickLine={false}
//                 tickFormatter={(v) => formatValue(v, rightAxis)}
//               />
//             )}
//           </>
//         )}

//         <Tooltip content={<ChartTooltip leftAxis={leftAxis} rightAxis={rightAxis} />} />
//         {showLegend && <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} />}

//         {series.map((s, idx) => {
//           if (activeSeries[s.field] === false) return null;

//           const color = colorAt(idx, s.color);
//           const yAxisId = s.yAxisId || "left";
//           const activeType = s.type || chartType;
//           const stackId = stacked || activeType.includes("stacked") ? "stk1" : undefined;

//           if (activeType === "line") {
//             return (
//               <Line
//                 key={s.field}
//                 yAxisId={yAxisId}
//                 type="monotone"
//                 dataKey={s.field}
//                 name={s.label || s.field}
//                 stroke={color}
//                 strokeWidth={s.strokeWidth || 2}
//                 dot={{ r: 3, fill: color }}
//                 activeDot={{ r: 6 }}
//               />
//             );
//           }

//           if (activeType === "area") {
//             return (
//               <Area
//                 key={s.field}
//                 yAxisId={yAxisId}
//                 type="monotone"
//                 dataKey={s.field}
//                 name={s.label || s.field}
//                 stroke={color}
//                 fill={gradient ? `url(#grad-${s.field})` : color}
//                 fillOpacity={gradient ? 1 : 0.25}
//                 stackId={stackId}
//               />
//             );
//           }

//           // По умолчанию Column / Bar
//           return (
//             <Bar
//               key={s.field}
//               yAxisId={yAxisId}
//               dataKey={s.field}
//               name={s.label || s.field}
//               fill={color}
//               stackId={stackId}
//               radius={isHorizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]}
//               //onClick={(entry) => onPointClick && onPointClick(entry)}
//               onClick={(entry) => {
//                 if (onPointClick && entry && entry.payload) {
//                   onPointClick(entry.payload as Record<string, unknown>);
//                 }
//               }}
//             />
//           );
//         })}
//       </ComposedChart>
//     </ResponsiveContainer>
//   );
// });