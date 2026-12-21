/**
 * Скелетон загрузки: пульсирующая заглушка графика.
 */

interface Props {
  className?: string;
}

export function ChartLoading({ className }: Props) {
  return (
    <div className={`h-full w-full flex items-center justify-center bg-surface/50 rounded-[var(--radius-lg)] animate-pulse p-6 ${className ?? ""}`}>
      {/* Внутренний контур-заглушка */}
      <div className="w-full h-full border border-border/80 rounded bg-secondary/20" />
    </div>
  );
}