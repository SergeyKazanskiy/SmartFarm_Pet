"use client";

// Обёртка над useTranslations для фичи «DesignWorkspace»:
// возвращает плоский набор строк + резолвер ключей ролей/статусов.

import { useTranslations } from "./useTranslations";
import type { RoleKey, StatusKey } from "../types";

export const useDesignerLabels = () => {
  const { str } = useTranslations();

  const roleLabel = (key: RoleKey | string): string =>
    str(`roles.${key}`) ?? key;

  const statusLabel = (key: StatusKey | string): string =>
    str(`statuses.${key}`) ?? key;

  return {
    // Роли / статусы (резолверы)
    roleLabel,
    statusLabel,

    // Общие
    addRole: str("common.addRole") ?? "Добавить роль",
    assign: str("common.assign") ?? "Назначить",
    moveLeft: str("common.moveLeft") ?? "Переместить влево",
    moveRight: str("common.moveRight") ?? "Переместить вправо",
    delete: str("common.delete") ?? "Удалить",
    edit: str("common.edit") ?? "Редактировать",
    save: str("common.save") ?? "Сохранить",
    done: str("common.done") ?? "Работа выполнена",
    emptyRole: str("common.emptyRole") ?? "Роль не выбрана",
    emptyTask: str("common.emptyTask") ?? "Задача ещё не настроена",
    taskEmpty: str("common.taskEmpty") ?? "Нет данных задачи",
    roleMenu: str("common.roleMenu") ?? "Меню роли",

    // План / Viewer
    grid: str("viewer.grid") ?? "Сетка",
    gridNone: str("viewer.gridNone") ?? "—",
    file: str("viewer.file") ?? "Файл",
    path: str("viewer.path") ?? "Путь",
    viewerStub: str("viewer.stub") ?? "План не загружен",

    // Трассы
    tracesTitle: str("traces.title") ?? "Трассы",
    addTrace: str("traces.add") ?? "Добавить трассу",
    noTraces: str("traces.empty") ?? "Трасс пока нет",
    start: str("traces.start") ?? "Начало",
    end: str("traces.end") ?? "Конец",
    color: str("traces.color") ?? "Цвет",
    section: str("traces.section") ?? "Сечение",
    startLetter: str("traces.startLetter") ?? "Буква начала",
    endLetter: str("traces.endLetter") ?? "Буква конца",
    pointStart: str("traces.pointStart") ?? "Начало",
    pointEnd: str("traces.pointEnd") ?? "Конец",
    duplicateTrace: str("traces.duplicate") ?? "Дубликат трассы",

    // Описание
    toggleDescription: str("task.toggleDescription") ?? "Показать описание",
    editPanelStub: str("phone.editPanelStub") ?? "Настройка формы и инструментов — скоро",
    selectRole: str("phone.selectRole") ?? "Выберите роль",
    selectTrace: str("phone.selectTrace") ?? "Выберите трассу",
    description: str("phone.description") ?? "Описание",
    emptyTracesHint: str("traces.emptyHint") ?? "Нажмите «+», чтобы добавить трассу",
  };
};