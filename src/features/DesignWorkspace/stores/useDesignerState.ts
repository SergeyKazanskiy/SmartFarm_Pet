"use client";

// UI-состояние фичи «DesignWorkspace»: режим, выбор роли/трассы/точки,
// раскрытие описаний, панель «Редактировать», меню, файл, сетка, viewport.

import { create } from "zustand";
import type { WorkspaceMode } from "../types";
import { GRID_STEPS_CM, WORLD_DEFAULT_H, WORLD_DEFAULT_W } from "../types";

interface Viewport {
  x: number; // X начала viewBox (м)
  y: number; // Y начала viewBox (м)
  w: number; // ширина viewBox (м)
  h: number; // высота viewBox (м)
}

interface DesignerState {
  mode: WorkspaceMode;                        // Режим фичи (из props)
  setMode: (mode: WorkspaceMode) => void;     // Установить режим

  selectedRoleId?: string;                    // Выбранная роль
  selectRole: (roleId: string) => void;       // Выбрать роль (сброс трассы/точки)

  selectedTraceId?: string;                   // Выбранная трасса
  selectTrace: (traceId?: string) => void;    // Выбрать трассу (undefined — снять)

  selectedPoint: "start" | "end";             // Выбранная точка для джойстика
  setSelectedPoint: (p: "start" | "end") => void; // Переключить точку

  expandedDescriptions: Record<string, boolean>;  // Раскрытые описания (по roleId)
  toggleDescription: (roleId: string) => void;    // Раскрыть/свернуть

  editPanelOpen: boolean;                     // Открыта панель «Редактировать»
  toggleEditPanel: () => void;                // Открыть/закрыть
  closeEditPanel: () => void;                 // Закрыть

  menuTargetRoleId?: string;                  // Роль с открытым меню
  openRoleMenu: (roleId: string, anchor: { x: number; y: number }) => void; // Открыть меню с якорем
  closeRoleMenu: () => void;                  // Закрыть меню

  selectedFileId?: string;                    // Выбранный файл Viewer
  selectFile: (fileId: string) => void;       // Выбрать файл

  gridStepCm: number | null;                  // Шаг сетки (см); null — «—»
  setGridStep: (cm: number | null) => void;   // Установить шаг

  viewport: Viewport;                         // Видимая область мира (pan/zoom)
  setViewport: (v: Viewport) => void;         // Установить viewport
  resetViewport: () => void;                  // Сбросить к начальному
  fitViewport: (v: Viewport) => void;         // Подогнать (init + запомнить)

  _initialViewport: Viewport;                 // Для resetViewport

  menuAnchor?: { x: number; y: number };      // Координаты открытого меню (px, экран)
}

export const useDesignerState = create<DesignerState>((set) => ({
  mode: "work",
  setMode: (mode) => set({ mode }),

  selectedRoleId: undefined,
  selectRole: (roleId) =>
    set({
      selectedRoleId: roleId,
      selectedTraceId: undefined, // при смене роли трасса сбрасывается
      selectedPoint: "start",
      editPanelOpen: false,
    }),

  selectedTraceId: undefined,
  selectTrace: (traceId) =>
    set({ selectedTraceId: traceId, selectedPoint: "start" }), // сброс точки при смене трассы

  selectedPoint: "start",
  setSelectedPoint: (p) => set({ selectedPoint: p }),

  expandedDescriptions: {},
  toggleDescription: (roleId) =>
    set((s) => ({
      expandedDescriptions: {
        ...s.expandedDescriptions,
        [roleId]: !s.expandedDescriptions[roleId],
      },
    })),

  editPanelOpen: false,
  toggleEditPanel: () => set((s) => ({ editPanelOpen: !s.editPanelOpen })),
  closeEditPanel: () => set({ editPanelOpen: false }),

  menuTargetRoleId: undefined,

  selectedFileId: undefined,
  selectFile: (fileId) => set({ selectedFileId: fileId }),

  gridStepCm: GRID_STEPS_CM[0], // по умолчанию — минимальный шаг (10 см)
  setGridStep: (cm) => set({ gridStepCm: cm }),

  viewport: { x: 0, y: 0, w: WORLD_DEFAULT_W, h: WORLD_DEFAULT_H },
  setViewport: (v) => set({ viewport: v }),
  resetViewport: () => set((s) => ({ viewport: s._initialViewport })),
  fitViewport: (v) => set({ viewport: v, _initialViewport: v }),

  _initialViewport: { x: 0, y: 0, w: WORLD_DEFAULT_W, h: WORLD_DEFAULT_H },

  // Реализация в create (заменить openRoleMenu/closeRoleMenu):
  menuAnchor: undefined,
  openRoleMenu: (roleId, anchor) => set({ menuTargetRoleId: roleId, menuAnchor: anchor }),
  closeRoleMenu: () => set({ menuTargetRoleId: undefined, menuAnchor: undefined }),
}));