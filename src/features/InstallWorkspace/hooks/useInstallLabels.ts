"use client";

// Обёртка над useTranslations для фичи «InstallWorkspace».

import { useTranslations } from "./useTranslations";
import type { RoleKey, StatusKey } from "../types";

export const useInstallLabels = () => {
  const { str } = useTranslations();

  const roleLabel = (key: RoleKey | string): string => str(`roles.${key}`) ?? key;
  const statusLabel = (key: StatusKey | string): string => str(`statuses.${key}`) ?? key;

  return {
    roleLabel, statusLabel,
    done: str("common.done") ?? "Выполнено",
    emptyRole: str("common.emptyRole") ?? "Роль не выбрана",
    emptyTask: str("common.emptyTask") ?? "Нет данных задачи",
    noTraces: str("traces.empty") ?? "Трасс нет",
    toggleDescription: str("task.toggleDescription") ?? "Показать описание",
    selectRole: str("phone.selectRole") ?? "Выберите роль",
    file: str("viewer.file") ?? "Файл",
    viewerStub: str("viewer.stub") ?? "План не загружен",
  };
};