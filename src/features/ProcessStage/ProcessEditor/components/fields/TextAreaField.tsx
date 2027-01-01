"use client";

import { cn } from "@/utils/cn";

/**
 * Многострочное текстовое поле.
 */

interface Props {
  value: string;                 // Текущее значение
  onChange: (v: string) => void; // Колбэк изменения
  rows?: number;                 // Высота (строк)
  placeholder?: string;          // Плейсхолдер
  disabled?: boolean;            // Неактивно
  className?: string;            // Доп. классы
}

export function TextAreaField({ value, onChange, rows = 3, placeholder, disabled, className }: Props) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      placeholder={placeholder}
      disabled={disabled}
      className={cn(
        "px-2.5 py-1.5 rounded-[var(--radius-sm)] border border-border bg-background text-foreground text-sm",
        "outline-none focus:border-primary resize-y",
        disabled && "opacity-60",
        className,
      )}
    />
  );
}