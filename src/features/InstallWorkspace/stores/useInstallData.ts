"use client";

// Данные фичи «InstallWorkspace» (без персиста).

import { create } from "zustand";
import type { DesignAsset, StatusKey } from "../types";

interface InstallDataState {
  asset: DesignAsset | null;
  _initialized: boolean;

  _loadInitial: (asset: DesignAsset) => void;      // Загрузка объекта (мок)
  trace_toggleDone: (roleId: string, traceId: string) => void; // Тоггл чекбокса трассы
  task_setStatus: (roleId: string, statusKey: StatusKey) => void; // Установить статус
}

export const useInstallData = create<InstallDataState>((set) => ({
  asset: null,
  _initialized: false,

  _loadInitial: (asset) => set({ asset, _initialized: true }),

  trace_toggleDone: (roleId, traceId) =>
    set((s) => {
      if (!s.asset) return s;
      return {
        asset: {
          ...s.asset,
          roles: s.asset.roles.map((r) => {
            if (r.id !== roleId) return r;
            if (r.task.data.kind !== "traces") return r;
            return {
              ...r,
              task: {
                ...r.task,
                data: {
                  ...r.task.data,
                  traces: r.task.data.traces.map((t) =>
                    t.id === traceId ? { ...t, done: !t.done } : t,
                  ),
                },
              },
            };
          }),
        },
      };
    }),

  task_setStatus: (roleId, statusKey) =>
    set((s) => {
      if (!s.asset) return s;
      return {
        asset: {
          ...s.asset,
          roles: s.asset.roles.map((r) =>
            r.id === roleId ? { ...r, task: { ...r.task, statusKey } } : r,
          ),
        },
      };
    }),
}));