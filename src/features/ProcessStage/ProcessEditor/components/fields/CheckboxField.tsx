"use client";

import { cn } from "@/utils/cn";

/**
 * Чекбокс с подписью.
 */

interface Props {
  checked: boolean;               // Значение
  onChange: (v: boolean) => void; // Колбэк изменения
  label: string;                  // Подпись
  disabled?: boolean;             // Неактивно
  className?: string;             // Доп. классы
}

export function CheckboxField({ checked, onChange, label, disabled, className }: Props) {
  return (
    <label className={cn("flex items-center gap-sm text-xs cursor-pointer", disabled && "opacity-60 cursor-not-allowed", className)}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}