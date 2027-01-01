// ============================================================================
// useProcessEditorData.ts — Zustand-стор данных шаблона (без персиста)
// ============================================================================

import { create } from "zustand";
import type {
  ProcessMeta,
  ProcessTemplate,
  TemplateOperation,
  TemplateTask,
} from "../../ProcessShared/types/models";
import { cleanDanglingDeps } from "../utils/cleanDanglingDeps";

/** Пустой шаблон по умолчанию (когда нет initialTemplate и useMock=false). */
export const EMPTY_TEMPLATE: ProcessTemplate = {
  meta: {
    templateId: "TPL-NEW",
    name: "Новый процесс",
    version: "1.0",
    applicableStandards: [],
  },
  catalogs: { roles: [], documents: [], equipment: [], toolKits: [] },
  tasks: [],
};

/** Стор данных. */
interface DataState {
  template: ProcessTemplate; // Текущий шаблон

  // --- Установка/сброс ---
  setTemplate: (template: ProcessTemplate) => void; // Полная замена (init)

  // --- Процесс ---
  updateMeta: (patch: Partial<ProcessMeta>) => void; // Обновление meta

  // --- Задачи ---
  addTask: (task: TemplateTask) => void;                     // Добавить задачу
  removeTask: (taskId: string) => void;                      // Удалить задачу + почистить dependsOn
  updateTask: (taskId: string, patch: Partial<TemplateTask>) => void; // Обновить поля задачи
  reorderTask: (taskId: string, dir: -1 | 1) => void;        // Переместить задачу (swap с соседом)

  // --- Операции ---
  addOperation: (taskId: string, op: TemplateOperation) => void; // Добавить операцию в задачу
  removeOperation: (taskId: string, opId: string) => void;       // Удалить операцию + почистить dependsOn
  updateOperation: (
    taskId: string,
    opId: string,
    patch: Partial<TemplateOperation>,
  ) => void; // Обновить поля операции
  reorderOperation: (taskId: string, opId: string, dir: -1 | 1) => void; // Переместить операцию (swap)
}

/**
 * Иммутабельные операции над шаблоном.
 * При изменении tasks всегда прогоняем cleanDanglingDeps, чтобы не тащить битые ссылки.
 */
export const useProcessEditorData = create<DataState>((set) => ({
  template: EMPTY_TEMPLATE,

  setTemplate: (template) => set({ template }),

  updateMeta: (patch) =>
    set((s) => ({
      template: { ...s.template, meta: { ...s.template.meta, ...patch } },
    })),

  addTask: (task) =>
    set((s) => ({
      template: { ...s.template, tasks: [...s.template.tasks, task] },
    })),

  removeTask: (taskId) =>
    set((s) => {
      const next: ProcessTemplate = {
        ...s.template,
        tasks: s.template.tasks.filter((t) => t.taskId !== taskId),
      };
      return { template: cleanDanglingDeps(next) };
    }),

  updateTask: (taskId, patch) =>
    set((s) => ({
      template: {
        ...s.template,
        tasks: s.template.tasks.map((t) =>
          t.taskId === taskId ? { ...t, ...patch } : t,
        ),
      },
    })),

  reorderTask: (taskId, dir) =>
    set((s) => {
      const arr = s.template.tasks;
      const i = arr.findIndex((t) => t.taskId === taskId);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= arr.length) return {};
      const next = [...arr];
      [next[i], next[j]] = [next[j], next[i]];
      return { template: { ...s.template, tasks: next } };
    }),

  addOperation: (taskId, op) =>
    set((s) => ({
      template: {
        ...s.template,
        tasks: s.template.tasks.map((t) =>
          t.taskId === taskId ? { ...t, operations: [...t.operations, op] } : t,
        ),
      },
    })),

  removeOperation: (taskId, opId) =>
    set((s) => {
      const next: ProcessTemplate = {
        ...s.template,
        tasks: s.template.tasks.map((t) =>
          t.taskId === taskId
            ? { ...t, operations: t.operations.filter((o) => o.opId !== opId) }
            : t,
        ),
      };
      return { template: cleanDanglingDeps(next) };
    }),

  updateOperation: (taskId, opId, patch) =>
    set((s) => ({
      template: {
        ...s.template,
        tasks: s.template.tasks.map((t) =>
          t.taskId === taskId
            ? {
                ...t,
                operations: t.operations.map((o) =>
                  o.opId === opId ? { ...o, ...patch } : o,
                ),
              }
            : t,
        ),
      },
    })),

  reorderOperation: (taskId, opId, dir) =>
    set((s) => ({
      template: {
        ...s.template,
        tasks: s.template.tasks.map((t) => {
          if (t.taskId !== taskId) return t;
          const arr = t.operations;
          const i = arr.findIndex((o) => o.opId === opId);
          const j = i + dir;
          if (i < 0 || j < 0 || j >= arr.length) return t;
          const next = [...arr];
          [next[i], next[j]] = [next[j], next[i]];
          return { ...t, operations: next };
        }),
      },
    })),
}));