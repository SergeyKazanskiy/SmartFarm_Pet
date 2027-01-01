"use client";

import { cn } from "@/utils/cn";

/** Опция селекта. */
export interface SelectOption {
  value: string;  // Значение
  label: string;  // Отображаемая метка
}

/**
 * Селект. Поддерживает nullable-режим (значение-пустышка «—»).
 */

interface Props {
  value: string | null;                  // Текущее значение (null — пусто)
  options: SelectOption[];               // Список опций
  onChange: (v: string | null) => void;  // Колбэк изменения
  nullable?: boolean;                    // Разрешить «—»
  nullLabel?: string;                    // Подпись для null (по умолчанию «—»)
  disabled?: boolean;                    // Неактивно
  className?: string;                    // Доп. классы
}

export function SelectField({
  value,
  options,
  onChange,
  nullable,
  nullLabel = "—",
  disabled,
  className,
}: Props) {
  return (
    <select
      value={value ?? ""}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value === "" ? null : e.target.value)}
      className={cn(
        "px-2.5 py-1.5 rounded-[var(--radius-sm)] border border-border bg-background text-foreground text-sm",
        "outline-none focus:border-primary",
        disabled && "opacity-60",
        className,
      )}
    >
      {nullable && <option value="">{nullLabel}</option>}
      {!nullable && value === null && <option value="">{nullLabel}</option>}
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}