// ============================================================================
// constants.ts — Константы редактора: размеры, отступы, стили рёбер
// ============================================================================

import type { GraphMode } from "./types";

/** Размеры и зазоры для детерминированной раскладки (px). */
export const EDITOR_LAYOUT = {
  rootWidth: 280,    // fallback ширина корня (если задач нет)
  rootHeight: 88,    // высота узла «Процесс»
  taskWidth: 240,    // ширина узла «Задача»
  taskHeight: 88,    // высота узла «Задача»
  opWidth: 240,      // ширина узла «Операция»
  opHeight: 80,      // высота узла «Операция» (хватает на 2 строки имени)
  taskGapX: 48,      // зазор между задачами по X
  rootGapY: 32,      // зазор между корнем и задачами (уменьшено)
  taskToOpGapY: 32,  // зазор между задачей и её первой операцией
  opGapY: 24,        // зазор между операциями
} as const;

/** Стили рёбер (CSS-переменные из colors.css). */
export const EDGE_STYLES = {
  taskOp: {
    stroke: "var(--color-border)",              // задача → операция
    strokeWidth: 1,
  },
  taskNext: {
    stroke: "var(--color-primary)",             // задача → следующая задача (со стрелкой)
    strokeWidth: 1.5,
  },
  dependsOn: {
    stroke: "var(--color-indicator-warning)",   // пунктирная зависимость (со стрелкой)
    strokeWidth: 1.5,
    strokeDasharray: "4 3",
  },
} as const;

/** Ширина правой панели свойств. */
export const PANEL_WIDTH = 380;

/** Уровни zoom для графа. */
export const ZOOM_LIMITS = { min: 0.3, max: 1.8 } as const;

/** Типы узлов xyflow. */
export const NODE_TYPE = {
  process: "process",
  task: "task",
  operation: "operation",
} as const;

/** Параметры графа по умолчанию (для ReactFlow). */
export const GRAPH_CONFIG = {
  fitViewPadding: 0.15,
  proOptions: { hideAttribution: true },
} as const;

/** Режим по умолчанию для редактора. */
export const DEFAULT_MODE: GraphMode = "edit";