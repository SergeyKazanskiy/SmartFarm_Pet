"use client";

import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Обёртка «метка + контрол» в одну колонку — единый стиль для всех полей.
 */

interface Props {
  label: string;            // Подпись поля
  children: ReactNode;      // Контрол
  className?: string;       // Доп. классы
}

export function FieldRow({ label, children, className }: Props) {
  return (
    <label className={cn("flex flex-col gap-xs text-xs", className)}>
      <span className="text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}