// features/ProcessStage/components/SectionLabel.tsx
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Заголовок секции внутри телефона (uppercase, приглушённый).
 */

interface Props {
  children: ReactNode;   // Текст заголовка
  className?: string;    // Доп. классы
}

export function SectionLabel({ children, className }: Props) {
  return (
    <div
      className={cn(
        "text-xs uppercase text-muted-foreground font-[var(--font-weight-medium)]",
        className,
      )}
    >
      {children}
    </div>
  );
}