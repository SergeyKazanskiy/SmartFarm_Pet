"use client";

// Шапка «телефона»: шеврон + название задачи (read-only, без кнопки «Сохранить»).

import type { RoleTask } from "../../../types";
import { useInstallState } from "../../../stores/useInstallState";
import { useInstallLabels } from "../../../hooks/useInstallLabels";
import { handleToggleDescription } from "../../../stores/actions/install.actions";
import { ChevronDownIcon, ChevronRightIcon } from "../../../components/icons";
import { cn } from "@/utils/cn";

interface Props {
  role: RoleTask;
}

export function PhoneHeader({ role }: Props) {
  const labels = useInstallLabels();
  const expanded = useInstallState((s) => Boolean(s.expandedDescriptions[role.id]));
  const title = role.task.title || labels.roleLabel(role.roleKey);

  return (
    <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-surface">
      <button
        type="button"
        onClick={() => handleToggleDescription(role.id)}
        aria-label={labels.toggleDescription}
        className={cn(
          "w-5 h-5 flex items-center justify-center shrink-0",
          "rounded-[var(--radius-xs)] text-muted-foreground",
          "hover:bg-accent hover:text-foreground transition-colors duration-fast",
        )}
      >
        {expanded ? <ChevronDownIcon className="w-4 h-4" /> : <ChevronRightIcon className="w-4 h-4" />}
      </button>
      <span className="flex-1 text-sm font-[var(--font-weight-semibold)] text-foreground truncate">
        {title}
      </span>
    </div>
  );
}