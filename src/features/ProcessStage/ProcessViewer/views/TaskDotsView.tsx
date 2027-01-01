"use client";

import type { ProcessTask } from "../../ProcessShared/types/models";
import { StatusDot } from "../components/StatusDot";
import { ChevronUpIcon, ChevronDownIcon } from "../../ProcessShared/components/icons";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { cn } from "@/utils/cn";

/**
 * Вертикальная панель точек-навигации по задачам.
 * Сверху и снизу — кнопки-шевроны для перехода к предыдущей/следующей задаче.
 */

interface Props {
  tasks: ProcessTask[];               // Все задачи процесса
  selectedTaskId: string;             // ID выбранной задачи
  onSelect: (taskId: string) => void; // Клик по точке или шеврону
  className?: string;                 // Доп. классы
}

export function TaskDotsView({ tasks, selectedTaskId, onSelect, className }: Props) {
  const { str } = useTranslations();
  const currentIndex = tasks.findIndex((t) => t.taskId === selectedTaskId);
  const prevTask = currentIndex > 0 ? tasks[currentIndex - 1] : null;
  const nextTask = currentIndex < tasks.length - 1 ? tasks[currentIndex + 1] : null;

  return (
    <nav
      aria-label="Задачи"
      className={cn(
        "absolute top-2 left-2 z-20 flex flex-col items-center gap-1 p-2",
        "rounded-[var(--radius-md)] border border-border",
        "bg-background/60 backdrop-blur-sm shadow-[var(--shadow-sm)]",
        className,
      )}
    >
      {/* Шеврон вверх — к предыдущей задаче */}
      <button
        type="button"
        onClick={() => prevTask && onSelect(prevTask.taskId)}
        disabled={!prevTask}
        aria-label={str("nav.prev")}
        title={str("nav.prev")}
        data-interactive
        className="flex items-center justify-center p-0.5 text-sm text-icon-inactive disabled:text-icon-disabled"
      >
        <ChevronUpIcon />
      </button>

      {/* Точки */}
      <div className="flex flex-col gap-xs">
        {tasks.map((task) => (
          <button
            key={task.taskId}
            type="button"
            onClick={() => onSelect(task.taskId)}
            data-interactive
            aria-label={`${task.code}: ${task.title}`}
            title={`${task.code}: ${task.title}`}
            className="flex items-center justify-center p-0.5"
          >
            <StatusDot status={task.status} active={task.taskId === selectedTaskId} />
          </button>
        ))}
      </div>

      {/* Шеврон вниз — к следующей задаче */}
      <button
        type="button"
        onClick={() => nextTask && onSelect(nextTask.taskId)}
        disabled={!nextTask}
        aria-label={str("nav.next")}
        title={str("nav.next")}
        data-interactive
        className="flex items-center justify-center p-0.5 text-sm text-icon-inactive disabled:text-icon-disabled"
      >
        <ChevronDownIcon />
      </button>
    </nav>
  );
}