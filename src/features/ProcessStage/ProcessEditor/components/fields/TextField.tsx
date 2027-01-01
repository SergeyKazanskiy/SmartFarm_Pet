"use client";

import { cn } from "@/utils/cn";

/**
 * Текстовое поле в едином стиле приложения.
 */

interface Props {
  value: string;                       // Текущее значение
  onChange: (v: string) => void;       // Колбэк изменения
  placeholder?: string;                // Плейсхолдер
  disabled?: boolean;                  // Неактивно
  className?: string;                  // Доп. классы
  invalid?: boolean;                   // Подсветка ошибки
}

export function TextField({ value, onChange, placeholder, disabled, className, invalid }: Props) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      disabled={disabled}
      className={cn(
        "px-2.5 py-1.5 rounded-[var(--radius-sm)] border bg-background text-foreground text-sm",
        "outline-none focus:border-primary",
        disabled && "opacity-60",
        invalid ? "border-indicator-danger" : "border-border",
        className,
      )}
    />
  );
}