// ============================================================================
// treeLayout.ts — Детерминированная раскладка графа (без dagre/elk)
// ============================================================================
// Уровень 0 — «Процесс» (root), по центру сверху, шириной на весь ряд задач.
// Уровень 1 — «Задачи» (горизонтальный ряд), связаны друг с другом стрелкой.
// Уровень 2 — «Операции» (вертикальная колонка под своей задачей,
//              левый край совпадает с левым краем задачи).
// Рёбра: task → operation (сплошные), task → next task (стрелка),
//        dependsOn (пунктир warning + стрелка).

import { MarkerType, type Edge, type Node } from "@xyflow/react";
import type { ProcessTemplate } from "../../ProcessShared/types/models";
import type { SelectedNode } from "../types/types";
import { EDITOR_LAYOUT, EDGE_STYLES, NODE_TYPE } from "../types/constants";

// --- Данные узлов (type, не interface — для совместимости с Node<>) --------

/** data корневого узла. */
export type ProcessNodeData = {
  kind: "process";      // Тип узла (для сужения)
  name: string;         // Название процесса
  version: string;      // Версия
  taskCount: number;    // Количество задач
  isSelected: boolean;  // Выбран ли узел
};

/** data узла задачи. */
export type TaskNodeData = {
  kind: "task";         // Тип узла
  taskId: string;       // ID задачи
  code: string;         // Код задачи
  title: string;        // Название
  subtitle: string;     // Подзаголовок
  opCount: number;      // Кол-во операций
  isSelected: boolean;  // Выбран ли узел
  isFirst: boolean;     // Первая задача (нет входящего handle слева)
  isLast: boolean;      // Последняя задача (нет исходящего handle справа)
};

/** data узла операции. */
export type OperationNodeData = {
    kind: "operation";          // Тип узла
    taskId: string;             // ID родительской задачи
    opId: string;               // ID операции
    name: string;               // Название операции
    description: string;        // Описание
    isSelected: boolean;        // Выбран ли узел
    isLastInColumn: boolean;    // Последняя в колонке (скрыть нижний handle)
    hasCrossTaskIn: boolean;    // Есть зависимость от операции из другой задачи → нужен left handle
    hasCrossTaskOut: boolean;   // Есть зависимость на операцию из другой задачи → нужен right handle
  };

/** Объединённый тип data. */
export type EditorNodeData = ProcessNodeData | TaskNodeData | OperationNodeData;

/** Узел xyflow с нашими data. */
export type EditorNode = Node<EditorNodeData, string>;

// --- Публичная функция -----------------------------------------------------

/**
 * Строит nodes/edges по шаблону и текущему выделению.
 * Чистая функция — вызывается на каждый рендер графа.
 */
export function treeLayout(
    template: ProcessTemplate,
    selectedNode: SelectedNode,
  ): { nodes: EditorNode[]; edges: Edge[] } {
    const nodes: EditorNode[] = [];
    const edges: Edge[] = [];
  
    const L = EDITOR_LAYOUT;
    const tasks = template.tasks;
    const taskCount = tasks.length;
  
    // --- Пре-проход: карта всех операций и кросс-задачных зависимостей ------
    const opMeta = new Map<string, { nodeId: string; taskId: string }>();
    for (const t of template.tasks) {
      for (const o of t.operations) {
        opMeta.set(`${t.code}::${o.opId}`, {
          nodeId: `op-${t.taskId}::${o.opId}`,
          taskId: t.taskId,
        });
      }
    }
  
    const hasCrossTaskOut = new Set<string>(); // nodeId источника
    const hasCrossTaskIn = new Set<string>();  // nodeId цели
  
    for (const t of template.tasks) {
      for (const o of t.operations) {
        const targetId = `op-${t.taskId}::${o.opId}`;
        for (const d of o.dependsOn) {
          const src = opMeta.get(`${d.taskCode}::${d.opId}`);
          if (!src || src.nodeId === targetId) continue;
          if (src.taskId !== t.taskId) {
            hasCrossTaskOut.add(src.nodeId);
            hasCrossTaskIn.add(targetId);
          }
        }
      }
    }
  
    // --- Ширина ряда задач -------------------------------------------------
    const rowWidth = taskCount * L.taskWidth + Math.max(0, taskCount - 1) * L.taskGapX;
    const rootWidth = taskCount > 0 ? rowWidth : L.rootWidth;
  
    // --- Уровень 0: корень -------------------------------------------------
    nodes.push({
      id: "root",
      type: NODE_TYPE.process,
      position: { x: 0, y: 0 },
      data: {
        kind: "process",
        name: template.meta.name || "Новый процесс",
        version: template.meta.version || "1.0",
        taskCount,
        isSelected: selectedNode?.kind === "process",
      },
      style: { width: rootWidth, height: L.rootHeight },
      draggable: false,
      selectable: true,
    });
  
    // --- Уровень 1: задачи -------------------------------------------------
    const tasksStartY = L.rootHeight + L.rootGapY;
  
    tasks.forEach((t, i) => {
      const tx = i * (L.taskWidth + L.taskGapX);
      const ty = tasksStartY;
  
      nodes.push({
        id: `task-${t.taskId}`,
        type: NODE_TYPE.task,
        position: { x: tx, y: ty },
        data: {
          kind: "task",
          taskId: t.taskId,
          code: t.code,
          title: t.title,
          subtitle: t.subtitle,
          opCount: t.operations.length,
          isSelected:
            selectedNode?.kind === "task" && selectedNode.taskId === t.taskId,
          isFirst: i === 0,
          isLast: i === taskCount - 1,
        },
        style: { width: L.taskWidth, height: L.taskHeight },
        draggable: false,
        selectable: true,
      });
  
      // task → next task (стрелка)
      if (i < taskCount - 1) {
        const next = tasks[i + 1];
        edges.push({
          id: `e-task-next-${t.taskId}`,
          source: `task-${t.taskId}`,
          target: `task-${next.taskId}`,
          sourceHandle: "right",
          targetHandle: "left",
          type: "smoothstep",
          style: EDGE_STYLES.taskNext,
          markerEnd: { type: MarkerType.ArrowClosed, color: "var(--color-primary)" },
        });
      }
  
      // --- Уровень 2: операции -------------------------------------------
      t.operations.forEach((o, j) => {
        const ox = tx;
        const oy =
          ty + L.taskHeight + L.taskToOpGapY + j * (L.opHeight + L.opGapY);
        const nodeId = `op-${t.taskId}::${o.opId}`;
  
        nodes.push({
          id: nodeId,
          type: NODE_TYPE.operation,
          position: { x: ox, y: oy },
          data: {
            kind: "operation",
            taskId: t.taskId,
            opId: o.opId,
            name: o.name,
            description: o.description,
            isSelected:
              selectedNode?.kind === "operation" &&
              selectedNode.taskId === t.taskId &&
              selectedNode.opId === o.opId,
            isLastInColumn: j === t.operations.length - 1,
            hasCrossTaskIn: hasCrossTaskIn.has(nodeId),
            hasCrossTaskOut: hasCrossTaskOut.has(nodeId),
          },
          style: { width: L.opWidth, height: L.opHeight },
          draggable: false,
          selectable: true,
        });
  
        // task → operation (без стрелки)
        edges.push({
          id: `e-task-op-${t.taskId}-${o.opId}`,
          source: `task-${t.taskId}`,
          target: nodeId,
          sourceHandle: "bottom",
          targetHandle: "top",
          type: "smoothstep",
          style: EDGE_STYLES.taskOp,
        });
      });
    });
  
    // --- Ребра dependsOn (пунктир + стрелка) -------------------------------
    for (const t of template.tasks) {
      for (const o of t.operations) {
        const targetId = `op-${t.taskId}::${o.opId}`;
        for (const d of o.dependsOn) {
          const src = opMeta.get(`${d.taskCode}::${d.opId}`);
          if (!src || src.nodeId === targetId) continue;
  
          const crossTask = src.taskId !== t.taskId;
          edges.push({
            id: `e-dep-${src.nodeId}--${targetId}`,
            source: src.nodeId,
            target: targetId,
            sourceHandle: crossTask ? "right" : "bottom",
            targetHandle: crossTask ? "left" : "top",
            type: "smoothstep",
            style: EDGE_STYLES.dependsOn,
            markerEnd: {
              type: MarkerType.ArrowClosed,
              color: "var(--color-indicator-warning)",
            },
            zIndex: 0,
          });
        }
      }
    }
  
    return { nodes, edges };
  }