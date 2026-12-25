"use client";

// Горизонтальный ряд ролей (read-only). Без placeholder и меню.

import type { RoleTask } from "../../types";
import { useInstallState } from "../../stores/useInstallState";
import { useInstallLabels } from "../../hooks/useInstallLabels";
import { RoleCard } from "./components/RoleCard";
import { cn } from "@/utils/cn";

interface Props {
  roles: RoleTask[];
  className?: string;
}

export function RoleStrip({ roles, className }: Props) {
  const selectedRoleId = useInstallState((s) => s.selectedRoleId);
  const labels = useInstallLabels();

  return (
    <div className={cn("flex items-center h-full gap-1 px-2 overflow-x-auto", className)}>
      {roles.map((role) => (
        <RoleCard key={role.id} role={role} isSelected={role.id === selectedRoleId} />
      ))}
      {roles.length === 0 && (
        <span className="text-xs text-muted-foreground px-2">{labels.emptyRole}</span>
      )}
    </div>
  );
}