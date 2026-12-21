// Чистые утилиты виджета Chart: форматирование чисел под ось.

import { ChartAxisConfig } from "../types";

// Форматирует значение под заданный axisConfig (формат + единицы).
// Возвращает строку; для невалидных значений — строковое представление.
export function formatValue(val: number | unknown, axisConfig?: ChartAxisConfig): string {
  if (typeof val !== "number" || isNaN(val)) return String(val ?? "");

  const fmt = axisConfig?.format || "number";
  const unit = axisConfig?.unit ? ` ${axisConfig.unit}` : "";

  switch (fmt) {
    case "currency":
      return new Intl.NumberFormat("ru-RU", {
        style: "currency",
        currency: axisConfig?.currencyCode || "UAH",
        maximumFractionDigits: 0,
      }).format(val);
    case "percent":
      return `${new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 1 }).format(val)}%`;
    case "time": {
      const hrs = Math.floor(val / 3600);
      const mins = Math.floor((val % 3600) / 60);
      return hrs > 0 ? `${hrs}ч ${mins}м` : `${mins}м`;
    }
    case "weight":
      return `${new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(val)} т`;
    case "distance":
      return `${new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 1 }).format(val)} км`;
    default:
      return `${new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(val)}${unit}`;
  }
}