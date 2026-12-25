"use client";

// Кастомный дропдаун статуса, раскрывается ВВЕРХ (в отличие от нативного <select>).
// Показывает текущее значение; при клике — список над кнопкой; клик вне — закрыть.

import { useEffect, useRef, useState } from "react";
import type { StatusKey } from "../../../types";
import { STATUS_DEFS } from "../../../types";
import { useDesignerLabels } from "../../../hooks/useDesignerLabels";
import { cn } from "@/utils/cn";

/**
 * Дропдаун статуса (открывается вверх).
 */

interface Props {
  value: StatusKey;                    // Текущий статус
  onChange: (statusKey: StatusKey) => void; // Смена статуса
  disabled?: boolean;                  // Неактивен (view/edit)
  className?: string;                  // Доп. классы
}

export function StatusSelect({ value, onChange, disabled, className }: Props) {
  const labels = useDesignerLabels();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Клик вне — закрыть
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {/* Текущее значение */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "h-6 px-2 rounded-[var(--radius-sm)] border border-border",
          "bg-input text-xs text-foreground",
          "hover:bg-surface transition-colors duration-fast",
          disabled && "opacity-60 cursor-not-allowed",
        )}
        data-interactive={disabled ? undefined : ""}
      >
        {labels.statusLabel(value)}
      </button>

      {/* Список (вверх) */}
      {open && !disabled && (
        <div
          className={cn(
            "absolute bottom-full mb-1 left-0 min-w-[160px] p-1",
            "rounded-[var(--radius-md)] border border-border",
            "bg-popover text-foreground shadow-[var(--shadow-md)] z-20",
            "flex flex-col gap-0.5",
          )}
        >
          {STATUS_DEFS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                onChange(key);
                setOpen(false);
              }}
              className={cn(
                "px-2 py-1 text-left text-xs rounded-[var(--radius-xs)]",
                "hover:bg-accent hover:text-accent-foreground transition-colors duration-fast",
                key === value && "bg-accent/40",
              )}
            >
              {labels.statusLabel(key)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}