"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";
import type { TransitionPhase } from "../types";

/**
 * Простая обёртка активного слоя без opacity-кроссфейда (чтобы не конфликтовать с fade уровней).
 */

interface Props {
  role: "current" | "incoming"; // Роль слоя
  phase: TransitionPhase; // Текущая фаза
  children: ReactNode; // Содержимое уровня
  className?: string; // Дополнительные классы
}

export function AnimatedLayer({ role, phase, children, className }: Props) {
  if (role === "incoming") return null;

  const isBusy = phase !== "idle";

  const style: CSSProperties = {
    opacity: 1,
    zIndex: 20,
    pointerEvents: isBusy ? "none" : "auto",
  };

  return (
    <div style={style} className={cn("absolute inset-0 w-full h-full", className)}>
      {children}
    </div>
  );
}