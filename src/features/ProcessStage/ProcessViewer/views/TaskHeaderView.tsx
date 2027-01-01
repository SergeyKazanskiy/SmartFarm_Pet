"use client";

import type { ProcessTask } from "../../ProcessShared/types/models";
import { StatusBadge } from "../components/StatusBadge";
import { PopupButtonsRow } from "../components/PopupButtonsRow";
import { cn } from "@/utils/cn";

/**
 * Шапка задачи в одну строку: код, название, подзаголовок, popup-кнопки, статус.
 */

interface Props {
  task: ProcessTask;                          // Задача
  onPopupClick: (labelKey: string) => void;   // Клик по popup-кнопке (ключ локали)
  className?: string;                         // Доп. классы
}

export function TaskHeaderView({ task, onPopupClick, className }: Props) {
  return (
    <div
      className={cn(
        "shrink-0 flex items-center gap-sm pl-12 pr-4 py-2",
        "bg-surface border-b border-border",
        className,
      )}
    >
      {/* Код */}
      <span className="text-sm text-muted-foreground font-[var(--font-weight-medium)] shrink-0">
        {task.code}
      </span>
      {/* Название */}
      <span className="text-base font-[var(--font-weight-semibold)] shrink-0">{task.title}</span>
      {/* Подзаголовок (обрезается) */}
      <span className="text-sm text-muted-foreground truncate min-w-0">{task.subtitle}</span>

      {/* Popup-кнопки + бейдж справа */}
      <div className="ml-auto flex items-center gap-sm shrink-0">
        <PopupButtonsRow onClick={onPopupClick} />
        <StatusBadge status={task.status} />
      </div>
    </div>
  );
}