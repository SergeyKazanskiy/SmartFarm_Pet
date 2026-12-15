import { ChartAxisConfig } from "./chart-types";

export const DEFAULT_DARK_PALETTE = [
  "var(--color-chart-1, #22d3ee)",
  "var(--color-chart-2, #34d399)",
  "var(--color-chart-3, #fbbf24)",
  "var(--color-chart-4, #60a5fa)",
  "var(--color-chart-5, #f87171)",
  "var(--color-chart-6, #a78bfa)",
];

export function formatValue(
  val: number | unknown,
  axisConfig?: ChartAxisConfig
): string {
  if (typeof val !== "number" || isNaN(val)) return String(val ?? "");

  const fmt = axisConfig?.format || "number";
  const unit = axisConfig?.unit ? ` ${axisConfig.unit}` : "";

  switch (fmt) {
    case "currency":
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: axisConfig?.currencyCode || "UAH",
        maximumFractionDigits: 0,
      }).format(val);
    case "percent":
      return `${new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(val)}%`;
    case "time":
      const hrs = Math.floor(val / 3600);
      const mins = Math.floor((val % 3600) / 60);
      return hrs > 0 ? `${hrs}ч ${mins}м` : `${mins}м`;
    case "weight":
      return `${new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(val)} т`;
    case "distance":
      return `${new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(val)} км`;
    default:
      return `${new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(val)}${unit}`;
  }
}