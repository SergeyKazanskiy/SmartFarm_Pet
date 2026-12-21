// Константы размеров Indicator.
// Текст — через глобальные text-* (scale-aware из theme.css).
// Отступы p/m — стандартные Tailwind (фиксированные).

import { IndicatorSize } from "./types";

// Размеры шрифта значения (scale-aware через --text-*)
export const valueSizeClasses: Record<IndicatorSize, string> = {
  xs: "text-lg  font-[var(--font-weight-semibold)]",
  sm: "text-xl  font-[var(--font-weight-semibold)]",
  md: "text-3xl font-[var(--font-weight-bold)]",
  lg: "text-4xl font-[var(--font-weight-bold)]",
  xl: "text-5xl font-[var(--font-weight-bold)]",
};

// Размеры текста тренда (scale-aware)
export const trendTextSizes: Record<IndicatorSize, string> = {
  xs: "text-xs", sm: "text-xs", md: "text-sm", lg: "text-base", xl: "text-lg",
};

// Размеры иконок по умолчанию (px; умножается на --font-size-scale в IndicatorIcon)
export const iconDefaultSizes: Record<IndicatorSize, number> = {
  xs: 16, sm: 20, md: 24, lg: 32, xl: 40,
};

// Мета-текст в подвале (scale-aware)
export const footerMetaSizes: Record<IndicatorSize, string> = {
  xs: "text-xs", sm: "text-xs", md: "text-sm", lg: "text-sm", xl: "text-base",
};

// Отступы карточки (фиксированные, не scale-aware — стандартные p-*)
export const cardPadClasses: Record<IndicatorSize, string> = {
  xs: "p-2", sm: "p-3", md: "p-4", lg: "p-5", xl: "p-6",
};