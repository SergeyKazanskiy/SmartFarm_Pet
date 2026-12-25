"use client";

// Действия фичи «InstallWorkspace».

import type { StatusKey } from "../../types";
import { canMarkDone } from "../../utils";
import { useInstallData } from "../useInstallData";
import { useInstallState } from "../useInstallState";

/** Выбрать роль. */
export const handleSelectRole = (roleId: string) => {
  useInstallState.getState().selectRole(roleId);
};

/** Выбрать трассу (из списка или с плана). undefined — снять выбор. */
export const handleSelectTrace = (traceId?: string) => {
  useInstallState.getState().selectTrace(traceId);
};

/** Тоггл чекбокса трассы (только work). */
export const handleToggleTraceDone = (roleId: string, traceId: string) => {
  if (useInstallState.getState().mode !== "work") return;
  useInstallData.getState().trace_toggleDone(roleId, traceId);
};

/**
 * Сменить статус задачи (только work).
 * При попытке установить «done» — валидация: все трассы должны быть выполнены.
 */
export const handleSetStatus = (roleId: string, statusKey: StatusKey) => {
  if (useInstallState.getState().mode !== "work") return;
  const data = useInstallData.getState();
  const role = data.asset?.roles.find((r) => r.id === roleId);
  if (!role) return;

  // Валидация «done»: все трассы задачи должны быть выполнены
  if (statusKey === "done" && role.task.data.kind === "traces") {
    if (!canMarkDone(role.task.data.traces)) return; // не переключаем
  }

  data.task_setStatus(roleId, statusKey);
};

/** Раскрыть/свернуть описание. */
export const handleToggleDescription = (roleId: string) => {
  useInstallState.getState().toggleDescription(roleId);
};