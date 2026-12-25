"use client";

// Виджет «Телефон»: корпус-смартфон с шапкой, описанием, скролл-контентом и
// нижней панелью статуса.

import type { RoleTask } from "../../types";
import { useInstallLabels } from "../../hooks/useInstallLabels";
import { PhoneHeader } from "./components/PhoneHeader";
import { TaskDescription } from "./components/TaskDescription";
import { TaskContent } from "./components/TaskContent";
import { PhoneFooter } from "./components/PhoneFooter";
import { cn } from "@/utils/cn";

interface Props {
  role?: RoleTask;
  className?: string;
}

export function Phone({ role, className }: Props) {
  const labels = useInstallLabels();

  if (!role) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-xs text-muted-foreground">
        {labels.selectRole}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex-1 flex flex-col min-h-0 overflow-hidden",
        "rounded-[28px] border-2 border-border",
        "bg-surface shadow-[var(--shadow-lg)]",
        "mx-2 my-2",
        className,
      )}
    >
      {/* Спикер */}
      <div className="flex items-center justify-center pt-2 pb-1 shrink-0">
        <div className="w-14 h-1 rounded-full bg-border" />
      </div>

      {/* Шапка */}
      <PhoneHeader role={role} />

      {/* Описание */}
      <TaskDescription roleId={role.id} description={role.task.description} />

      {/* Контент — скролл */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <TaskContent role={role} />
      </div>

      {/* Плашка статуса внизу */}
      <PhoneFooter role={role} />

      {/* Индикатор */}
      <div className="flex items-center justify-center pt-1 pb-2 shrink-0">
        <div className="w-24 h-1 rounded-full bg-border" />
      </div>
    </div>
  );
}