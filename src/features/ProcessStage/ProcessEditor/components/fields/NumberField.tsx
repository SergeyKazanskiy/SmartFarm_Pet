"use client";

import { cn } from "@/utils/cn";

/**
 * Числовое поле. Возвращает number | null (пустое поле = null).
 */

interface Props {
  value: number | null;                  // Текущее значение
  onChange: (v: number | null) => void;  // Колбэк изменения
  min?: number;                          // Минимум
  max?: number;                          // Максимум
  step?: number;                         // Шаг
  placeholder?: string;                  // Плейсхолдер
  disabled?: boolean;                    // Неактивно
  className?: string;                    // Доп. классы
}

export function NumberField({ value, onChange, min, max, step, placeholder, disabled, className }: Props) {
  return (
    <input
      type="number"
      value={value === null ? "" : value}
      min={min}
      max={max}
      step={step}
      placeholder={placeholder}
      disabled={disabled}
      onChange={(e) => {
        const raw = e.target.value;
        if (raw === "") {
          onChange(null);
          return;
        }
        const n = Number(raw);
        onChange(Number.isFinite(n) ? n : null);
      }}
      className={cn(
        "px-2.5 py-1.5 rounded-[var(--radius-sm)] border border-border bg-background text-foreground text-sm",
        "outline-none focus:border-primary",
        disabled && "opacity-60",
        className,
      )}
    />
  );
}