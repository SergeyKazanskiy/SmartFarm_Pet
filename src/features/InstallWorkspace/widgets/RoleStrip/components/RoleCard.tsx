"use client";

// Карточка роли (read-only): человечек, название, индикатор «выполнено»
// (производный от statusKey === "done"). Клик — выбрать роль.

import type { RoleTask } from "../../../types";
import { ROLE_DEFS, DEFAULT_ROLE_COLOR } from "../../../types";
import { useInstallLabels } from "../../../hooks/useInstallLabels";
import { useInstallState } from "../../../stores/useInstallState";
import { handleSelectRole } from "../../../stores/actions/install.actions";
import { HumanIcon, CheckIcon } from "../../../components/icons";
import { cn } from "@/utils/cn";

interface Props {
  role: RoleTask;
  isSelected: boolean;
}

export function RoleCard({ role, isSelected }: Props) {
  const labels = useInstallLabels();
  const roleDef = ROLE_DEFS.find((d) => d.key === role.roleKey);
  const color = roleDef?.color ?? DEFAULT_ROLE_COLOR;
  const isDone = role.task.statusKey === "done";

  return (
    <div
      onClick={() => handleSelectRole(role.id)}
      className={cn(
        "relative flex flex-col items-center justify-center gap-1",
        "w-[64px] h-full shrink-0 px-1 select-none cursor-pointer",
        "rounded-[var(--radius-md)] transition-colors duration-fast",
        isSelected ? "bg-accent/40" : "hover:bg-accent/20",
      )}
    >
      {/* Индикатор «выполнено» (только если статус done) */}
      {isDone && (
        <span
          className={cn(
            "absolute top-1 left-1 w-3.5 h-3.5 flex items-center justify-center",
            "rounded-[var(--radius-xs)] bg-primary text-primary-foreground",
          )}
          aria-label={labels.done}
        >
          <CheckIcon className="w-2.5 h-2.5" />
        </span>
      )}

      {/* Человечек */}
      <div style={{ color }} className="w-6 h-6 flex items-center justify-center">
        <HumanIcon className="w-6 h-6" />
      </div>

      {/* Название роли */}
      <span className="text-xs text-muted-foreground text-center leading-tight truncate w-full">
        {labels.roleLabel(role.roleKey)}
      </span>
    </div>
  );
}