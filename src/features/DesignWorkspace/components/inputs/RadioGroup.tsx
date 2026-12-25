"use client";

// RadioGroup — группа радио-кнопок. Поддерживает направление: horizontal | vertical.
// Контролируемый: selectedValue + onSelect. label — видимая подпись группы.

import { useId } from "react";
import { cn } from "@/utils/cn";

/** Опция радио-группы. */
interface RadioItem {
  id: string;    // Значение
  label: string; // Текст
}

/**
 * Группа радио-кнопок.
 */

interface Props {
  label?: string;                    // Видимая подпись группы
  items: RadioItem[];                // Опции
  selectedValue: string;             // Текущее значение
  onSelect: (value: string) => void; // Колбэк выбора
  direction?: "horizontal" | "vertical"; // Направление раскладки (по умолчанию — horizontal)
  disabled?: boolean;                // Неактивна
  className?: string;                // Доп. классы
}

export function RadioGroup({ label, items, selectedValue, onSelect, direction = "horizontal", disabled = false, className }: Props) {
  const rawId = useId();
  const groupId = `rg-${rawId.replace(/:/g, "")}`;
  const labelId = `${groupId}-label`;
  const isVertical = direction === "vertical";

  return (
    <div className={cn("flex w-full flex-col gap-1", className)}>
      {label && (
        <span id={labelId} className="text-xs text-muted-foreground">
          {label}
        </span>
      )}

      {/* Ряд / колонка радио-кнопок */}
      <div
        role="radiogroup"
        aria-labelledby={label ? labelId : undefined}
        className={cn("flex w-full", isVertical ? "flex-col gap-1" : "gap-2")}
      >
        {items.map((item) => {
          const isChecked = selectedValue === item.id;
          return (
            <label
              key={item.id}
              className={cn(
                "cursor-pointer select-none rounded-[var(--radius-sm)] transition-colors",
                isVertical
                  ? "flex items-center gap-2 px-1 py-1"
                  : "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-2 py-2 text-center",
                !disabled && "hover:bg-accent/20",
                disabled && "cursor-not-allowed opacity-60",
              )}
            >
              <input
                type="radio"
                name={groupId}
                value={item.id}
                checked={isChecked}
                onChange={() => onSelect(item.id)}
                disabled={disabled}
                className="cursor-pointer accent-[var(--color-primary)] disabled:cursor-not-allowed"
              />
              <span className={cn("text-xs", !isVertical && "w-full truncate")}>{item.label}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}