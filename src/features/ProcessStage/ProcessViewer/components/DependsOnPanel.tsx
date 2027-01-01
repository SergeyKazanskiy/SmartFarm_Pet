"use client";

import type { DependencyRef } from "../../ProcessShared/types/models";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { WarningIcon } from "../../ProcessShared/components/icons";
import { cn } from "@/utils/cn";

/**
 * Контрастная панель активных зависимостей: сплошной фон indicator-warning,
 * контрастный текст, иконка-предупреждение.
 */

interface Props {
  dependsOn: DependencyRef[]; // Активные зависимости (уже отфильтрованы)
  className?: string;         // Доп. классы
}

export function DependsOnPanel({ dependsOn, className }: Props) {
  const { str } = useTranslations();
  if (dependsOn.length === 0) return null;
  return (
    <div
      className={cn(
        "flex flex-col gap-1 px-3 py-2",
        "bg-indicator-warning text-background",
        "rounded-[var(--radius-sm)]",
        className,
      )}
    >
      {/* Заголовок */}
      <div className="flex items-center gap-1.5 text-xs">
        <WarningIcon className="text-sm" />
        <span>{str("phone.dependsOn")}</span>
      </div>
      {/* Строки зависимостей */}
      {dependsOn.map((d) => (
        <div key={`${d.taskCode}:${d.opId}`} className="text-sm font-[var(--font-weight-medium)]">
          {d.taskCode} / {d.opId}
        </div>
      ))}
    </div>
  );
}