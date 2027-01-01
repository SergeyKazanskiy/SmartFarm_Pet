// features/ProcessStage/components/StatusDot.tsx
import type { ProcessStatus } from "../../ProcessShared/types/models";
import { STATUS_DOT_CLASS } from "../../ProcessShared/types/constants";
import { cn } from "@/utils/cn";

/**
 * Круглая точка статуса (для dots-навигации по задачам).
 */

interface Props {
  status: ProcessStatus;  // Статус задачи
  active?: boolean;       // Активная (крупнее)
  className?: string;     // Доп. классы
}

export function StatusDot({ status, active, className }: Props) {
  return (
    <span
      className={cn(
        "block rounded-full bg-current",
        STATUS_DOT_CLASS[status],
        active ? "w-2 h-2" : "w-1.5 h-1.5",
        className,
      )}
    />
  );
}