"use client";

// Шапка «телефона»: шеврон + название задачи + иконка «Сохранить».

import type { RoleTask, DesignAsset } from "../../../types";
import { useDesignerState } from "../../../stores/useDesignerState";
import { useDesignerLabels } from "../../../hooks/useDesignerLabels";
import { handleToggleDescription, handleSave } from "../../../stores/actions/designer.actions";
import { ChevronDownIcon, ChevronRightIcon, SaveIcon } from "../../../components/icons";
import { cn } from "@/utils/cn";

/**
 * Шапка: [▼/▶] Название … [💾].
 * Шеврон раскрывает/сворачивает описание. «Сохранить» активна в edit/work.
 */

interface Props {
  role: RoleTask;                              // Роль-задача
  onSave?: (asset: DesignAsset) => void;       // Колбэк сохранения (проброс)
}

export function PhoneHeader({ role, onSave }: Props) {
  const labels = useDesignerLabels();
  const expanded = useDesignerState((s) => Boolean(s.expandedDescriptions[role.id]));
  const mode = useDesignerState((s) => s.mode);
  const canSave = mode === "edit" || mode === "work";

  const title = role.task.title || labels.roleLabel(role.roleKey);

  return (
    <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-surface">
      {/* Шеврон раскрытия описания */}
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

      {/* Название задачи */}
      <span className="flex-1 text-sm font-[var(--font-weight-semibold)] text-foreground truncate">
        {title}
      </span>

      {/* Кнопка «Сохранить» */}
      <button
        type="button"
        disabled={!canSave}
        onClick={() => handleSave(role.id, onSave)}
        aria-label={labels.save}
        className={cn(
          "w-7 h-7 flex items-center justify-center shrink-0",
          "rounded-[var(--radius-sm)] border border-border",
          "bg-surface text-foreground",
          "hover:bg-accent hover:text-accent-foreground transition-colors duration-fast",
          !canSave && "opacity-50 cursor-not-allowed",
        )}
        data-interactive={canSave ? "" : undefined}
      >
        <SaveIcon className="w-4 h-4" />
      </button>
    </div>
  );
}