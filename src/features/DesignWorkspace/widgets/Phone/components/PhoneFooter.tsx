"use client";

// Плашка внизу «телефона»: слева «Редактировать» (work), справа — Select статуса.

import type { RoleTask, StatusKey } from "../../../types";
import { useDesignerState } from "../../../stores/useDesignerState";
import { useDesignerLabels } from "../../../hooks/useDesignerLabels";
import { handleToggleEditPanel, handleSetStatus } from "../../../stores/actions/designer.actions";
import { EditIcon } from "../../../components/icons";
import { StatusSelect } from "./StatusSelect";
import { cn } from "@/utils/cn";

/**
 * Плашка: [✏️] ............ [Статус ▾].
 */

interface Props {
  role: RoleTask; // Роль-задача
}

export function PhoneFooter({ role }: Props) {
  const labels = useDesignerLabels();
  const mode = useDesignerState((s) => s.mode);
  const editPanelOpen = useDesignerState((s) => s.editPanelOpen);
  const canEdit = mode === "work";
  const canChangeStatus = mode === "work";

  return (
    <div className="flex items-center justify-between gap-2 px-2 py-2 border-t border-border bg-surface">
      {/* Кнопка «Редактировать» (work) */}
      {canEdit ? (
        <button
          type="button"
          onClick={handleToggleEditPanel}
          aria-label={labels.edit}
          className={cn(
            "w-7 h-7 flex items-center justify-center",
            "rounded-[var(--radius-sm)] border border-border",
            "bg-surface text-foreground",
            "hover:bg-accent hover:text-accent-foreground transition-colors duration-fast",
            editPanelOpen && "bg-accent/40",
          )}
          data-interactive
        >
          <EditIcon className="w-4 h-4" />
        </button>
      ) : (
        <span className="w-7 h-7" />
      )}

      {/* Select статуса */}
      <StatusSelect
        value={role.task.statusKey as StatusKey}
        onChange={(k) => handleSetStatus(role.id, k)}
        disabled={!canChangeStatus}
      />
    </div>
  );
}