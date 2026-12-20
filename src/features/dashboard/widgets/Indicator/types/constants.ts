// Константы размеров для Indicator. Используют @utility-классы из styles.css.

import { IndicatorSize } from "./types";

// Размеры шрифта для значения (size → text-класс + вес)
export const valueSizeClasses: Record<IndicatorSize, string> = {
  xs: "text-ind-lg  font-[var(--font-weight-semibold)]",
  sm: "text-ind-xl  font-[var(--font-weight-semibold)]",
  md: "text-ind-2xl font-[var(--font-weight-bold)]",
  lg: "text-ind-3xl font-[var(--font-weight-bold)]",
  xl: "text-ind-4xl font-[var(--font-weight-bold)]",
};

// Размеры стрелок тренда
export const trendIconSizes: Record<IndicatorSize, string> = {
  xs: "size-ind-xs", sm: "size-ind-sm", md: "size-ind-md", lg: "size-ind-lg", xl: "size-ind-xl",
};

// Размеры текста тренда
export const trendTextSizes: Record<IndicatorSize, string> = {
  xs: "text-ind-xs", sm: "text-ind-xs", md: "text-ind-sm", lg: "text-ind-base", xl: "text-ind-lg",
};

// Размеры иконок по умолчанию (px; умножается на --font-size-scale в IndicatorIcon)
export const iconDefaultSizes: Record<IndicatorSize, number> = {
  xs: 16, sm: 20, md: 24, lg: 32, xl: 40,
};

// Мета-текст в подвале
export const footerMetaSizes: Record<IndicatorSize, string> = {
  xs: "text-ind-2xs", sm: "text-ind-xs", md: "text-ind-sm", lg: "text-ind-sm", xl: "text-ind-base",
};

// Отступы карточки
export const cardPadClasses: Record<IndicatorSize, string> = {
  xs: "p-ind-xs", sm: "p-ind-sm", md: "p-ind-md", lg: "p-ind-lg", xl: "p-ind-xl",
};