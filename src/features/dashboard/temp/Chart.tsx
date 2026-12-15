import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn } from "@/lib/utils";

/**
 * Stimulsoft-style Chart ("diagram") analog.
 *
 * Supports common dashboard chart types (column/bar/line/area/pie/doughnut),
 * multiple series, legend, axis titles, and conditional color palette.
 */

export type ChartType =
  | "column"
  | "bar"
  | "line"
  | "area"
  | "pie"
  | "doughnut";

export interface ChartSeries {
  /** Key in the data row that holds the numeric value. */
  key: string;
  /** Display name for legend/tooltip. Defaults to `key`. */
  name?: string;
  /** Override series color. Falls back to palette. */
  color?: string;
}

export interface ChartProps<T extends Record<string, unknown> = Record<string, unknown>> {
  title?: string;
  subtitle?: string;
  type?: ChartType;
  data: T[];
  /** Key in each row used for the category axis / pie label. */
  categoryKey: keyof T & string;
  /** One or more numeric series. Pie/doughnut use the first series only. */
  series: ChartSeries[];
  /** Custom palette; defaults to design-system chart tokens. */
  palette?: string[];
  showLegend?: boolean;
  showGrid?: boolean;
  stacked?: boolean;
  xAxisTitle?: string;
  yAxisTitle?: string;
  height?: number;
  format?: (n: number) => string;
  className?: string;
}

const defaultPalette = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
];

const defaultFormat = (n: number) =>
  new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(n);

export function Chart<T extends Record<string, unknown>>({
  title,
  subtitle,
  type = "column",
  data,
  categoryKey,
  series,
  palette = defaultPalette,
  showLegend = true,
  showGrid = true,
  stacked = false,
  xAxisTitle,
  yAxisTitle,
  height = 320,
  format = defaultFormat,
  className,
}: ChartProps<T>) {
  const colorAt = (i: number, override?: string) =>
    override ?? palette[i % palette.length];

  const tooltipFormatter = (val: unknown) =>
    typeof val === "number" ? format(val) : String(val);

  const commonAxes = (
    <>
      {showGrid && (
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="var(--color-border)"
        />
      )}
      <XAxis
        dataKey={categoryKey}
        stroke="var(--color-muted-foreground)"
        fontSize={12}
        tickLine={false}
        label={
          xAxisTitle
            ? { value: xAxisTitle, position: "insideBottom", offset: -4, fill: "var(--color-muted-foreground)" }
            : undefined
        }
      />
      <YAxis
        stroke="var(--color-muted-foreground)"
        fontSize={12}
        tickLine={false}
        tickFormatter={(v) => format(Number(v))}
        label={
          yAxisTitle
            ? { value: yAxisTitle, angle: -90, position: "insideLeft", fill: "var(--color-muted-foreground)" }
            : undefined
        }
      />
      <Tooltip
        formatter={tooltipFormatter}
        contentStyle={{
          background: "var(--color-popover)",
          borderColor: "var(--color-border)",
          borderRadius: 8,
          color: "var(--color-popover-foreground)",
        }}
      />
      {showLegend && <Legend wrapperStyle={{ fontSize: 12 }} />}
    </>
  );

  const renderBody = () => {
    if (type === "pie" || type === "doughnut") {
      const s = series[0];
      if (!s) return null;
      return (
        <PieChart>
          <Tooltip
            formatter={tooltipFormatter}
            contentStyle={{
              background: "var(--color-popover)",
              borderColor: "var(--color-border)",
              borderRadius: 8,
              color: "var(--color-popover-foreground)",
            }}
          />
          {showLegend && <Legend wrapperStyle={{ fontSize: 12 }} />}
          <Pie
            data={data}
            dataKey={s.key}
            nameKey={categoryKey}
            innerRadius={type === "doughnut" ? "55%" : 0}
            outerRadius="80%"
            paddingAngle={type === "doughnut" ? 2 : 0}
            label={(entry: { value?: number }) =>
              entry.value !== undefined ? format(entry.value) : ""
            }
          >
            {data.map((_, i) => (
              <Cell key={i} fill={colorAt(i)} />
            ))}
          </Pie>
        </PieChart>
      );
    }

    if (type === "line") {
      return (
        <LineChart data={data}>
          {commonAxes}
          {series.map((s, i) => (
            <Line
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.name ?? s.key}
              stroke={colorAt(i, s.color)}
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          ))}
        </LineChart>
      );
    }

    if (type === "area") {
      return (
        <AreaChart data={data}>
          {commonAxes}
          {series.map((s, i) => {
            const color = colorAt(i, s.color);
            return (
              <Area
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.name ?? s.key}
                stroke={color}
                fill={color}
                fillOpacity={0.25}
                strokeWidth={2}
                stackId={stacked ? "1" : undefined}
              />
            );
          })}
        </AreaChart>
      );
    }

    // bar (horizontal) / column (vertical)
    const horizontal = type === "bar";
    return (
      <BarChart data={data} layout={horizontal ? "vertical" : "horizontal"}>
        {showGrid && (
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        )}
        {horizontal ? (
          <>
            <XAxis
              type="number"
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              tickFormatter={(v) => format(Number(v))}
            />
            <YAxis
              type="category"
              dataKey={categoryKey}
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              width={100}
            />
          </>
        ) : (
          <>
            <XAxis
              dataKey={categoryKey}
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              tickLine={false}
            />
            <YAxis
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              tickLine={false}
              tickFormatter={(v) => format(Number(v))}
            />
          </>
        )}
        <Tooltip
          formatter={tooltipFormatter}
          contentStyle={{
            background: "var(--color-popover)",
            borderColor: "var(--color-border)",
            borderRadius: 8,
            color: "var(--color-popover-foreground)",
          }}
          cursor={{ fill: "var(--color-muted)", opacity: 0.3 }}
        />
        {showLegend && <Legend wrapperStyle={{ fontSize: 12 }} />}
        {series.map((s, i) => (
          <Bar
            key={s.key}
            dataKey={s.key}
            name={s.name ?? s.key}
            fill={colorAt(i, s.color)}
            stackId={stacked ? "stack" : undefined}
            radius={horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]}
          />
        ))}
      </BarChart>
    );
  };

  return (
    <div
      className={cn(
        "flex flex-col rounded-lg border bg-card p-4 text-card-foreground shadow-sm",
        className,
      )}
    >
      {(title || subtitle) && (
        <div className="mb-3">
          {title && <div className="text-sm font-semibold">{title}</div>}
          {subtitle && (
            <div className="text-xs text-muted-foreground">{subtitle}</div>
          )}
        </div>
      )}
      <div style={{ width: "100%", height }}>
        <ResponsiveContainer width="100%" height="100%">
          {renderBody() ?? <div />}
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Chart;
