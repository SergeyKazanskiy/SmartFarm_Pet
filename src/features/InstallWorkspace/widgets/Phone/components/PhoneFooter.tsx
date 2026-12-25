"use client";

// Плашка внизу: только Select статуса (без «Редактировать»).

import type { RoleTask, StatusKey } from "../../../types";
import { useInstallState } from "../../../stores/useInstallState";
import { handleSetStatus } from "../../../stores/actions/install.actions";
import { StatusSelect } from "./StatusSelect";

interface Props {
  role: RoleTask;
}

export function PhoneFooter({ role }: Props) {
  const mode = useInstallState((s) => s.mode);
  const canChangeStatus = mode === "work";

  return (
    <div className="flex items-center justify-end gap-2 px-2 py-2 border-t border-border bg-surface">
      <StatusSelect
        value={role.task.statusKey}
        onChange={(k) => handleSetStatus(role.id, k as StatusKey)}
        disabled={!canChangeStatus}
      />
    </div>
  );
}