import { AlertCircle } from "@/features/dashboard/components/icons";

/**
 * Состояние ошибки таблицы: красная плашка.
 */

interface Props {
  error: string;
}

export function TableError({ error }: Props) {
  return (
    <div className="flex flex-col items-center justify-center p-6 text-indicator-danger bg-indicator-danger/5 rounded-[var(--radius-lg)] border border-indicator-danger/20">
      <AlertCircle className="h-8 w-8 mb-2" />
      <span className="text-xs font-[var(--font-weight-medium)]">{error}</span>
    </div>
  );
}