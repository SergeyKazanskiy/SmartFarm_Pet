// Константы фичи «InstallWorkspace».

import type { RoleKey, StatusKey, TraySectionDef } from "./feature";

export const WORLD_DEFAULT_W = 50;
export const WORLD_DEFAULT_H = 40;
export const WORLD_MIN_SIZE_M = 10;
export const WORLD_MAX_VIEW_W = 200;

export const POINT_SIZE_PX = 2;
export const LABEL_FONT_SIZE_PX = 12;
export const LABEL_PADDING_PX = 4;
export const TRACE_STROKE_PX = 2;           // Обычная трасса
export const TRACE_STROKE_PX_DONE = 4;      // Выполненная трасса (толще)
export const TRACE_OPACITY_NORMAL = 0.7;    // Обычная — приглушена
export const TRACE_OPACITY_DONE = 1;        // Выполненная — контрастная
export const TRACE_SELECTED_GLOW_PX = 6;

export const TRACE_COLOR_VARS = [
  "var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)",
  "var(--color-chart-4)", "var(--color-chart-5)", "var(--color-chart-6)",
] as const;

export const TRAY_SECTIONS: TraySectionDef[] = [
  { key: "s50x50", label: "50×50", width: 50, height: 50 },
  { key: "s100x50", label: "100×50", width: 100, height: 50 },
  { key: "s100x100", label: "100×100", width: 100, height: 100 },
  { key: "s150x50", label: "150×50", width: 150, height: 50 },
  { key: "s200x100", label: "200×100", width: 200, height: 100 },
];

export interface RoleDef {
  key: RoleKey;
  color: string;
}

export const ROLE_DEFS: RoleDef[] = [
  { key: "traces", color: "var(--color-chart-4)" },
  { key: "lighting", color: "var(--color-chart-3)" },
  { key: "signaling", color: "var(--color-chart-1)" },
];

export const DEFAULT_ROLE_COLOR = "var(--color-muted-foreground)";

export const STATUS_DEFS: StatusKey[] = [
  "not_started", "in_progress", "on_review", "done", "blocked", "paused",
];

export const LEFT_COLUMN_WIDTH_PX = 320;   // Ширина правой колонки (роли+телефон)
export const ROLES_STRIP_HEIGHT_PX = 96;