"use client";

import { cn } from "@/utils/cn";
import { useTranslations } from "../hooks/useTranslations";

/**
 * Локализованная кнопка возврата на предыдущий уровень (правый верхний угол).
 */

interface Props {
  disabled?: boolean; // Блокировка во время анимации перехода
  onClick: () => void; // Обработчик нажатия
  className?: string; // Дополнительные классы
}

export function BackButton({ disabled = false, onClick, className }: Props) {
  const t = useTranslations();

  return (
    <button
      type="button"
      data-interactive
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "raised-button inline-flex items-center gap-xs px-4 py-2",
        "rounded-[var(--radius-md)] border border-border",
        "bg-surface text-foreground text-sm font-[var(--font-weight-medium)]",
        "duration-slow ease-[var(--ease-in-out-soft)]",
        disabled ? "opacity-2 cursor-not-allowed" : "opacity-80 cursor-pointer hover:bg-surface-hover",
        className,
      )}
    >
      {t.str("actions.back", "Back")}
    </button>
  );
}