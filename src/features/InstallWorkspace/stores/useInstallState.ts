"use client";

// UI-состояние фичи «InstallWorkspace».

import { create } from "zustand";
import type { WorkspaceMode } from "../types";
import { WORLD_DEFAULT_H, WORLD_DEFAULT_W } from "../types";

interface Viewport {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface InstallState {
  mode: WorkspaceMode;
  setMode: (mode: WorkspaceMode) => void;

  selectedRoleId?: string;
  selectRole: (roleId: string) => void;

  selectedTraceId?: string;
  selectTrace: (traceId?: string) => void;

  expandedDescriptions: Record<string, boolean>;
  toggleDescription: (roleId: string) => void;

  viewport: Viewport;
  setViewport: (v: Viewport) => void;

  _initialViewport: Viewport;
}

export const useInstallState = create<InstallState>((set) => ({
  mode: "work",
  setMode: (mode) => set({ mode }),

  selectedRoleId: undefined,
  selectRole: (roleId) => set({ selectedRoleId: roleId, selectedTraceId: undefined }),

  selectedTraceId: undefined,
  selectTrace: (traceId) => set({ selectedTraceId: traceId }),

  expandedDescriptions: {},
  toggleDescription: (roleId) =>
    set((s) => ({
      expandedDescriptions: {
        ...s.expandedDescriptions,
        [roleId]: !s.expandedDescriptions[roleId],
      },
    })),

  viewport: { x: 0, y: 0, w: WORLD_DEFAULT_W, h: WORLD_DEFAULT_H },
  setViewport: (v) => set({ viewport: v }),

  _initialViewport: { x: 0, y: 0, w: WORLD_DEFAULT_W, h: WORLD_DEFAULT_H },
}));