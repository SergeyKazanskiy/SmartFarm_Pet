"use client";

import { cn } from "@/utils/cn";
import type { SelectOption } from "./SelectField";

/**
 * Мультиселект на чекбоксах (для списка документов и т.п.).
 */

interface Props {
  values: string[];                 // Выбранные значения
  options: SelectOption[];          // Доступные опции
  onChange: (v: string[]) => void;  // Колбэк изменения
  emptyLabel?: string;              // Подпись, если опций нет
  className?: string;               // Доп. классы
}

export function MultiSelectField({ values, options, onChange, emptyLabel = "—", className }: Props) {
  if (options.length === 0) {
    return <div className="text-xs text-muted-foreground">{emptyLabel}</div>;
  }

  const toggle = (val: string) => {
    if (values.includes(val)) onChange(values.filter((v) => v !== val));
    else onChange([...values, val]);
  };

  return (
    <div className={cn("flex flex-col gap-xs max-h-[160px] overflow-y-auto px-2.5 py-1.5 rounded-[var(--radius-sm)] border border-border bg-background", className)}>
      {options.map((o) => (
        <label key={o.value} className="flex items-center gap-sm text-xs cursor-pointer">
          <input
            type="checkbox"
            checked={values.includes(o.value)}
            onChange={() => toggle(o.value)}
          />
          <span className="truncate">{o.label}</span>
        </label>
      ))}
    </div>
  );
}