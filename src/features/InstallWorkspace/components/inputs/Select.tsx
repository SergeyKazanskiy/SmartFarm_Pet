"use client";

// Select — универсальный выпадающий список (внутри фичи DesignWorkspace).
// options — { value, label }[]. onChange получает value выбранного пункта.
// label — для разработчика, не рендерится.

import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/cn";

/** Опция выпадающего списка. */
export interface SelectOption {
  value: string; // Значение
  label: string; // Отображаемый текст
}

/**
 * Универсальный выпадающий список.
 */

interface Props
  extends Omit<
    ComponentPropsWithoutRef<"select">,
    "value" | "onChange" | "multiple" | "size"
  > {
  label?: string; // Для разработчика: назначение списка. Не рендерится.
  value: string;  // Текущее значение
  options: SelectOption[]; // Опции
  onChange: (value: string) => void; // Колбэк изменения
}

export const Select = forwardRef<HTMLSelectElement, Props>(function Select(
  { value, options, onChange, disabled, className, ...rest },
  ref,
) {
  return (
    <select
      ref={ref}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "h-7 w-full cursor-pointer rounded-[var(--radius-sm)] border border-border bg-input px-1.5 text-xs text-foreground",
        "transition-colors focus:border-[var(--color-primary)] focus:bg-surface focus:outline-none",
        disabled && "cursor-not-allowed opacity-60",
        className,
      )}
      {...rest}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
});