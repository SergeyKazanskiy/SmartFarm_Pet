import React, { memo, useMemo, useState, useCallback, useEffect } from "react";
import { ChartProps } from "./chart-types";
import { ChartToolbar } from "./ChartToolbar";
import { ChartRenderer } from "./ChartRenderer";
import { ChartLoading, ChartEmpty, ChartError } from "./ChartLoading";
import { cn } from "../../ utils/cn";

// Заглушка для SSR/JSDOM, если DOMRect отсутствует в глобальном контексте
if (typeof window !== "undefined" && !window.DOMRect) {
  (window as any).DOMRect = class DOMRect {
    constructor(x = 0, y = 0, width = 0, height = 0) {
      return { x, y, width, height, top: y, right: x + width, bottom: y + height, left: x };
    }
  };
}

export const Chart = memo(function Chart({
  config,
  dataSources,
  loading,
  error,
  className,
  style,
}: ChartProps) {
  const [activeSeries, setActiveSeries] = useState<Record<string, boolean>>({});
  const [isMounted, setIsMounted] = useState(false);

  // Ждем монтирования в браузере для безопасного SSR-рендеринга Recharts
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const data = useMemo(() => {
    if (!config?.dataSource || !dataSources) return [];
    return dataSources[config.dataSource] || [];
  }, [config?.dataSource, dataSources]);

  const handlePointClick = useCallback(
    (row: Record<string, unknown>) => {
      if (config?.drilldown?.onDrilldown) {
        config.drilldown.onDrilldown({
          level: config.drilldown.level,
          value: config.drilldown.targetField ? row[config.drilldown.targetField] : undefined,
          row,
        });
      }
    },
    [config?.drilldown]
  );

  const handleToggleSeries = useCallback((dataKey: string) => {
    setActiveSeries((prev) => ({
      ...prev,
      [dataKey]: prev[dataKey] === false ? true : false,
    }));
  }, []);

  // Защита от SSR / Раннего рендера до DOM
  if (!isMounted || !config) return <ChartLoading />;
  if (config.visible === false) return null;
  if (loading) return <ChartLoading />;
  if (error) return <ChartError error={error} />;

  const height = config.height || 320;

  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border border-slate-800 bg-slate-900 p-4 text-slate-100 shadow-md",
        className
      )}
      style={{ minHeight: height, ...style }}
    >
      <ChartToolbar
        title={config.title}
        subtitle={config.subtitle}
        description={config.description}
      />

      <div className="flex-1 w-full" style={{ height: height - 60 }}>
        {data.length === 0 ? (
          <ChartEmpty />
        ) : (
          <ChartRenderer
            config={config}
            data={data}
            activeSeries={activeSeries}
            onPointClick={handlePointClick}
            onToggleSeries={handleToggleSeries}
          />
        )}
      </div>
    </div>
  );
});

export default Chart;

// import React, { memo, useMemo, useState, useCallback, useEffect } from "react";
// import { ChartProps } from "./chart-types";
// import { ChartToolbar } from "./ChartToolbar";
// import { ChartRenderer } from "./ChartRenderer";
// import { ChartLoading, ChartEmpty, ChartError } from "./ChartLoading";
// import { cn } from "../../ utils/cn";

// // Заглушка для SSR/JSDOM, если DOMRect отсутствует в глобальном контексте
// if (typeof window !== "undefined" && !window.DOMRect) {
//   (window as any).DOMRect = class DOMRect {
//     constructor(x = 0, y = 0, width = 0, height = 0) {
//       return { x, y, width, height, top: y, right: x + width, bottom: y + height, left: x };
//     }
//   };
// }

// export const Chart = memo(function Chart({
//   config,
//   dataSources,
//   loading,
//   error,
//   className,
//   style,
// }: ChartProps) {
//   const [activeSeries, setActiveSeries] = useState<Record<string, boolean>>({});
//   const [isMounted, setIsMounted] = useState(false);

//   // Ждем монтирования в настоящем браузере
//   useEffect(() => {
//     setIsMounted(true);
//   }, []);

//   const data = useMemo(() => {
//     if (!config?.dataSource || !dataSources) return [];
//     return dataSources[config.dataSource] || [];
//   }, [config?.dataSource, dataSources]);

//   const handlePointClick = useCallback(
//     (row: Record<string, unknown>) => {
//       if (config?.drilldown?.onDrilldown) {
//         config.drilldown.onDrilldown({
//           level: config.drilldown.level,
//           value: config.drilldown.targetField ? row[config.drilldown.targetField] : undefined,
//           row,
//         });
//       }
//     },
//     [config?.drilldown]
//   );

//   // Защита от SSR / Раннего рендера до DOM
//   if (!isMounted || !config) return <ChartLoading />;
//   if (config.visible === false) return null;
//   if (loading) return <ChartLoading />;
//   if (error) return <ChartError error={error} />;

//   const height = config.height || 320;

//   return (
//     <div
//       className={cn(
//         "flex flex-col rounded-xl border border-slate-800 bg-slate-900 p-4 text-slate-100 shadow-md",
//         className
//       )}
//       style={{ minHeight: height, ...style }}
//     >
//       <ChartToolbar
//         title={config.title}
//         subtitle={config.subtitle}
//         description={config.description}
//       />

//       <div className="flex-1 w-full" style={{ height: height - 60 }}>
//         {data.length === 0 ? (
//           <ChartEmpty />
//         ) : (
//           <ChartRenderer
//             config={config}
//             data={data}
//             activeSeries={activeSeries}
//             onPointClick={handlePointClick}
//           />
//         )}
//       </div>
//     </div>
//   );
// });

// export default Chart;