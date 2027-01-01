"use client";

import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Карточка-оболочка узла графа:
 * единый вид (surface, border, radius, shadow) + ring-2 при выборе.
 */

interface Props {
  selected?: boolean;   // Выбран ли узел
  children: ReactNode;  // Содержимое
  className?: string;   // Доп. классы
}

export function NodeShell({ selected, children, className }: Props) {
  return (
    <div
      data-interactive
      className={cn(
        "flex flex-col gap-0.5 px-3 py-2 h-full w-full overflow-hidden",
        "bg-surface border border-border rounded-[var(--radius-md)]",
        "shadow-[var(--shadow-sm)] text-foreground",
        selected && "ring-2 ring-primary",
        className,
      )}
    >
      {children}
    </div>
  );
}