"use client";

import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Кнопка опасного действия (красная по семантике).
 */

interface Props {
  children: ReactNode;     // Контент кнопки
  onClick: () => void;     // Действие
  disabled?: boolean;      // Неактивно
  className?: string;      // Доп. классы
}

export function DangerButton({ children, onClick, disabled, className }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex items-center justify-center gap-xs px-3 py-1.5 rounded-[var(--radius-sm)]",
        "border border-indicator-danger text-indicator-danger bg-background text-xs",
        "hover:bg-indicator-danger hover:text-background transition-colors",
        disabled && "opacity-60 cursor-not-allowed",
        className,
      )}
    >
      {children}
    </button>
  );
}