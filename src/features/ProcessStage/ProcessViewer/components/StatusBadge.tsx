"use client";

import type { ProcessStatus } from "../../ProcessShared/types/models";
import { STATUS_BADGE_CLASS } from "../../ProcessShared/types/constants";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { cn } from "@/utils/cn";

/**
 * Бейдж статуса: сплошной фон индикатора + контрастный текст.
 */

interface Props {
  status: ProcessStatus;  // Статус задачи/операции
  className?: string;     // Доп. классы
}

export function StatusBadge({ status, className }: Props) {
  const { str } = useTranslations();
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5",
        "text-xs font-[var(--font-weight-medium)]",
        "rounded-[var(--radius-sm)]",
        STATUS_BADGE_CLASS[status],
        className,
      )}
    >
      {str(`status.${status}`)}
    </span>
  );
}