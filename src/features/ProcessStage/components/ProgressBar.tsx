import { cn } from "@/utils/cn";

/**
 * Полоса прогресса 0..100% + процент справа (muted-foreground).
 */

interface Props {
  value: number;      // 0..100 (обрезается)
  className?: string; // Доп. классы
}

export function ProgressBar({ value, className }: Props) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={cn("flex items-center gap-sm", className)}>
      {/* Полоса */}
      <div className="flex-1 h-1.5 bg-muted rounded-[var(--radius-xs)] overflow-hidden">
        <div className="h-full bg-primary" style={{ width: `${clamped}%` }} />
      </div>
      {/* Процент */}
      <span className="text-xs text-muted-foreground shrink-0">{clamped}%</span>
    </div>
  );
}