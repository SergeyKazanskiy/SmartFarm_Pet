"use client";

// Данные фичи «DesignWorkspace» (без персиста).
// Объект проектирования, роли, задачи, трассы. «Сохранение» — заглушка:
// данные уже в сторе; позже — отправка на сервер.

import { create } from "zustand";
import type { DesignAsset, RoleKey, RoleTask, StatusKey, Trace } from "../types";
import { createEmptyTrace, genEntityId } from "../utils";

interface DesignerDataState {
  asset: DesignAsset | null; // Объект проектирования
  _initialized: boolean;     // Флаг первичной загрузки

  _loadInitial: (asset: DesignAsset) => void; // Загрузить объект (мок)

  // ─── Роли ───
  role_add: (roleKey: RoleKey) => string;             // Добавить роль (возвращает id)
  role_remove: (roleId: string) => void;              // Удалить роль
  role_setKey: (roleId: string, roleKey: RoleKey) => void; // Сменить тип роли
  role_move: (roleId: string, direction: -1 | 1) => void;  // Переместить роль
  role_toggleDone: (roleId: string) => void;          // Переключить флаг «выполнено»

  // ─── Задача ───
  task_setStatus: (roleId: string, statusKey: StatusKey) => void; // Сменить статус (синхр. done)
  task_save: (roleId: string) => void;                // «Сохранить» (заглушка)

  // ─── Трассы ───
  trace_add: (roleId: string, centerX: number, centerY: number) => string; // Добавить трассу (id)
  trace_remove: (roleId: string, traceId: string) => void;                 // Удалить трассу
  trace_update: (roleId: string, traceId: string, patch: Partial<Trace>) => void; // Обновить поля
  trace_setPoint: (roleId: string, traceId: string, which: "start" | "end", x: number, y: number) => void; // Установить координаты точки
  trace_moveLabel: (roleId: string, traceId: string, which: "start" | "end", offsetX: number, offsetY: number) => void; // Сместить букву
}

export const useDesignerData = create<DesignerDataState>((set, get) => ({
  asset: null,
  _initialized: false,

  _loadInitial: (asset) => set({ asset, _initialized: true }),

  // ─── Роли ───
  role_add: (roleKey) => {
    const asset = get().asset;
    if (!asset) return "";

    const id = genEntityId("role");
    const taskId = genEntityId("task");
    const newRole: RoleTask = {
      id,
      roleKey,
      done: false,
      task: {
        id: taskId,
        title: "",           // заполнит инженер (позже)
        description: "",
        statusKey: "not_started",
        data: roleKey === "traces"
          ? { kind: "traces", traces: [] }
          : { kind: "empty" },
      },
    };

    set({ asset: { ...asset, roles: [...asset.roles, newRole] } });
    return id;
  },

  role_remove: (roleId) => {
    const asset = get().asset;
    if (!asset) return;
    set({ asset: { ...asset, roles: asset.roles.filter((r) => r.id !== roleId) } });
  },

  role_setKey: (roleId, roleKey) => {
    const asset = get().asset;
    if (!asset) return;
    set({
      asset: {
        ...asset,
        roles: asset.roles.map((r) => {
          if (r.id !== roleId) return r;
          // При смене roleKey — пересоздать data (трассы сбрасываются)
          const nextData =
            roleKey === "traces" ? { kind: "traces" as const, traces: [] } : { kind: "empty" as const };
          return { ...r, roleKey, task: { ...r.task, data: nextData } };
        }),
      },
    });
  },

  role_move: (roleId, direction) => {
    const asset = get().asset;
    if (!asset) return;
    const idx = asset.roles.findIndex((r) => r.id === roleId);
    if (idx === -1) return;
    const target = idx + direction;
    if (target < 0 || target >= asset.roles.length) return;
    const next = [...asset.roles];
    [next[idx], next[target]] = [next[target], next[idx]];
    set({ asset: { ...asset, roles: next } });
  },

  role_toggleDone: (roleId) => {
    const asset = get().asset;
    if (!asset) return;
    const role = asset.roles.find((r) => r.id === roleId);
    if (!role) return;
    // Чекбокс и статус синхронизированы: done → status "done", иначе "in_progress"
    get().task_setStatus(roleId, role.done ? "in_progress" : "done");
  },

  // ─── Задача ───
  task_setStatus: (roleId, statusKey) => {
    const asset = get().asset;
    if (!asset) return;
    set({
      asset: {
        ...asset,
        roles: asset.roles.map((r) =>
          r.id === roleId
            ? { ...r, done: statusKey === "done", task: { ...r.task, statusKey } }
            : r,
        ),
      },
    });
  },

  task_save: (_roleId) => {
    // Заглушка: данные уже в сторе; позже — fetch на сервер.
    // Точка расширения — серверная синхронизация.
  },

  // ─── Трассы ───
  trace_add: (roleId, centerX, centerY) => {
    const asset = get().asset;
    if (!asset) return "";

    const newTrace = createEmptyTrace(centerX, centerY);
    set({
      asset: {
        ...asset,
        roles: asset.roles.map((r) => {
          if (r.id !== roleId) return r;
          if (r.task.data.kind !== "traces") return r;
          return {
            ...r,
            task: {
              ...r.task,
              data: { ...r.task.data, traces: [...r.task.data.traces, newTrace] },
            },
          };
        }),
      },
    });
    return newTrace.id;
  },

  trace_remove: (roleId, traceId) => {
    const asset = get().asset;
    if (!asset) return;
    set({
      asset: {
        ...asset,
        roles: asset.roles.map((r) => {
          if (r.id !== roleId) return r;
          if (r.task.data.kind !== "traces") return r;
          return {
            ...r,
            task: {
              ...r.task,
              data: {
                ...r.task.data,
                traces: r.task.data.traces.filter((t) => t.id !== traceId),
              },
            },
          };
        }),
      },
    });
  },

  trace_update: (roleId, traceId, patch) => {
    const asset = get().asset;
    if (!asset) return;
    set({
      asset: {
        ...asset,
        roles: asset.roles.map((r) => {
          if (r.id !== roleId) return r;
          if (r.task.data.kind !== "traces") return r;
          return {
            ...r,
            task: {
              ...r.task,
              data: {
                ...r.task.data,
                traces: r.task.data.traces.map((t) =>
                  t.id === traceId ? { ...t, ...patch } : t,
                ),
              },
            },
          };
        }),
      },
    });
  },

  trace_setPoint: (roleId, traceId, which, x, y) => {
    const patch: Partial<Trace> =
      which === "start" ? { startX: x, startY: y } : { endX: x, endY: y };
    get().trace_update(roleId, traceId, patch);
  },

  trace_moveLabel: (roleId, traceId, which, offsetX, offsetY) => {
    const patch: Partial<Trace> =
      which === "start"
        ? { startLabelOffsetX: offsetX, startLabelOffsetY: offsetY }
        : { endLabelOffsetX: offsetX, endLabelOffsetY: offsetY };
    get().trace_update(roleId, traceId, patch);
  },
}));