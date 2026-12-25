"use client";

// Оркестратор фичи «InstallWorkspace»: зеркальная раскладка —
// [Viewer] [Роли + Телефон].

import { useEffect } from "react";
import type { InstallWorkspaceProps } from "./types";
import { LEFT_COLUMN_WIDTH_PX } from "./types";
import { useInstallData } from "./stores/useInstallData";
import { useInstallState } from "./stores/useInstallState";
import { mockInstallAsset } from "./tests/mockDataSources";
import { RolesView } from "./views/RolesView";
import { PhoneView } from "./views/PhoneView";
import { ViewerView } from "./views/ViewerView";
import { cn } from "@/utils/cn";

export { useInstallData } from "./stores/useInstallData";
export { useInstallState } from "./stores/useInstallState";
export type {
  InstallWorkspaceProps, WorkspaceMode, DesignAsset, DesignFile, RoleTask,
  DesignTask, TaskData, TraceTaskData, Trace, PlanLayer, PlanElement,
  RoleKey, StatusKey, TraySectionDef,
} from "./types";

export function InstallWorkspace(props: InstallWorkspaceProps) {
  const { mode, asset: externalAsset, className } = props;

  const asset = useInstallData((s) => s.asset);
  const initialized = useInstallData((s) => s._initialized);
  const selectedRoleId = useInstallState((s) => s.selectedRoleId);

  useEffect(() => {
    useInstallState.getState().setMode(mode);
  }, [mode]);

  useEffect(() => {
    if (initialized) return;
    const initial = externalAsset ?? mockInstallAsset;
    useInstallData.getState()._loadInitial(initial);
    if (initial.roles.length > 0) {
      useInstallState.getState().selectRole(initial.roles[0].id);
    }
  }, [initialized, externalAsset]);

  useEffect(() => {
    if (!externalAsset) return;
    const current = useInstallData.getState().asset;
    if (current?.id === externalAsset.id) return;
    useInstallData.getState()._loadInitial(externalAsset);
    if (externalAsset.roles.length > 0) {
      useInstallState.getState().selectRole(externalAsset.roles[0].id);
    }
  }, [externalAsset]);

  if (!asset) {
    return (
      <div className={cn("flex w-full min-h-0 bg-background text-foreground", className)} />
    );
  }

  const selectedRole = asset.roles.find((r) => r.id === selectedRoleId);

  return (
    <div
      className={cn(
        "relative flex w-full min-h-0 overflow-hidden",
        "bg-background text-foreground",
        className,
      )}
    >
      {/* Левая колонка: Viewer */}
      <div className="flex-1 min-w-0 h-full">
        <ViewerView asset={asset} />
      </div>

      {/* Правая колонка: Роли + Телефон */}
      <div
        style={{ width: LEFT_COLUMN_WIDTH_PX }}
        className="flex shrink-0 flex-col border-l border-border h-full"
      >
        <RolesView asset={asset} />
        <PhoneView role={selectedRole} />
      </div>
    </div>
  );
}

export default InstallWorkspace;