// features/ProcessStage/components/IconButton.tsx
"use client";

import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Квадратная кнопка-иконка. Размер иконки наследуется от text-base.
 */

interface Props {
  icon: ReactNode;            // SVG-иконка (уже c w-[1em] h-[1em])
  label: string;              // aria-label и title
  onClick: () => void;        // Клик
  className?: string;         // Доп. классы
}

export function IconButton({ icon, label, onClick, className }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      data-interactive
      className={cn(
        "flex items-center justify-center p-1.5 text-base",
        "rounded-[var(--radius-sm)] border border-border",
        "bg-surface text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      {icon}
    </button>
  );
}