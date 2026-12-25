"use client";

// Публичный API и оркестратор (машина состояний) фичи «DesignWorkspace»:
// - принимает mode (edit | work | view), выбранный asset (или грузит мок);
// - композиция View: RoleStrip + PhoneView + ViewerView;
// - связывает views через стор (выбор роли/трассы/точки, меню, панель);
// - отвечает за загрузку мока, реакцию на mode и контекстное меню роли.

import { useEffect } from "react";
import type { DesignWorkspaceProps } from "./types";
import { LEFT_COLUMN_WIDTH_PX } from "./types";
import { useDesignerData } from "./stores/useDesignerData";
import { useDesignerState } from "./stores/useDesignerState";
import { mockDesignAsset } from "./tests/mockDataSources";
import { RolesView } from "./views/RolesView";
import { PhoneView } from "./views/PhoneView";
import { ViewerView } from "./views/ViewerView";
import { RoleMenu } from "./components/RoleMenu";
import { cn } from "@/utils/cn";

export { useDesignerData } from "./stores/useDesignerData";
export { useDesignerState } from "./stores/useDesignerState";
export type {
  DesignWorkspaceProps,
  WorkspaceMode,
  DesignAsset,
  DesignFile,
  RoleTask,
  DesignTask,
  TaskData,
  TraceTaskData,
  Trace,
  PlanLayer,
  PlanElement,
  RoleKey,
  StatusKey,
} from "./types";

export function DesignWorkspace(props: DesignWorkspaceProps) {
  const { mode, asset: externalAsset, className, onSave } = props;

  const asset = useDesignerData((s) => s.asset);
  const initialized = useDesignerData((s) => s._initialized);
  const selectedRoleId = useDesignerState((s) => s.selectedRoleId);
  const menuTargetRoleId = useDesignerState((s) => s.menuTargetRoleId);
  const closeRoleMenu = useDesignerState((s) => s.closeRoleMenu);

  // Режим — из props (синхронизируем со стором, чтобы views читали один источник)
  useEffect(() => {
    useDesignerState.getState().setMode(mode);
  }, [mode]);

  // Первичная загрузка: внешний asset или мок
  useEffect(() => {
    if (initialized) return;
    const initial = externalAsset ?? mockDesignAsset;
    useDesignerData.getState()._loadInitial(initial);
    // Автовыбор первой роли
    if (initial.roles.length > 0) {
      useDesignerState.getState().selectRole(initial.roles[0].id);
    }
    // Автовыбор первого файла
    if (initial.files.length > 0) {
      useDesignerState.getState().selectFile(initial.files[0].id);
    }
  }, [initialized, externalAsset]);

  // Внешний asset приходит позже — обновляем стор
  useEffect(() => {
    if (!externalAsset) return;
    const current = useDesignerData.getState().asset;
    if (current?.id === externalAsset.id) return;
    useDesignerData.getState()._loadInitial(externalAsset);
    if (externalAsset.roles.length > 0) {
      useDesignerState.getState().selectRole(externalAsset.roles[0].id);
    }
    if (externalAsset.files.length > 0) {
      useDesignerState.getState().selectFile(externalAsset.files[0].id);
    }
  }, [externalAsset]);

  // Клик вне меню роли — закрыть
//   useEffect(() => {
//     if (!menuTargetRoleId) return;
//     const onDown = () => closeRoleMenu();
//     window.addEventListener("mousedown", onDown);
//     return () => window.removeEventListener("mousedown", onDown);
//   }, [menuTargetRoleId, closeRoleMenu]);

  // Пока не загружено — пустой контейнер (не мигаем)
  if (!asset) {
    return (
      <div
        style={{ height: "100dvh" }}
        className={cn("flex w-full min-h-0 bg-background text-foreground", className)}
      />
    );
  }

  const selectedRole = asset.roles.find((r) => r.id === selectedRoleId);
  const selectedRoleEl = selectedRoleId
    ? document.getElementById(`role-card-${selectedRoleId}`)
    : null;

  return (
    <div
      className={cn(
        "relative flex w-full min-h-0 overflow-hidden",
        "bg-background text-foreground",
        className,
      )}
    >
      {/* Левая колонка: роли (верх) + телефон (низ) */}
      <div
        style={{ width: LEFT_COLUMN_WIDTH_PX }}
        className="flex shrink-0 flex-col border-r border-border h-full"
      >
        <RolesView asset={asset} />
        <PhoneView role={selectedRole} onSave={onSave} />
      </div>

      {/* Правая колонка: Viewer */}
      <div className="flex-1 min-w-0 h-full">
        <ViewerView asset={asset} />
      </div>

      {/* Контекстное меню роли */}
      <RoleMenu />
    </div>
  );
}

export default DesignWorkspace;