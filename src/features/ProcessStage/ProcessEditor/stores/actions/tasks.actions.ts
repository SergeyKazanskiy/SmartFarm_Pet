// ============================================================================
// tasks.actions.ts — Сценарии для задач (create / delete / move)
// ============================================================================

import type { TemplateTask } from "../../../ProcessShared/types/models";
import { useProcessEditorData } from "../useProcessEditorData";
import { useProcessEditorState } from "../useProcessEditorState";
import { generateId, generateTaskCode } from "../../utils/generateIds";

/**
 * Создать новую задачу (пустую) и выбрать её в графе.
 * taskId = NODE-NN, code = ЗАДАЧА-N.
 */
export function createTask(): void {
  const data = useProcessEditorData.getState();
  const existingIds = data.template.tasks.map((t) => t.taskId);
  const existingCodes = data.template.tasks.map((t) => t.code);
  const taskId = generateId("NODE", existingIds);
  const code = generateTaskCode(existingCodes);

  const task: TemplateTask = {
    taskId,
    code,
    title: "Новая задача",
    subtitle: "",
    operations: [],
  };
  data.addTask(task);
  useProcessEditorState.getState().setSelectedNode({ kind: "task", taskId });
}

/**
 * Удалить задачу и снять выделение, если оно указывало на эту задачу
 * или на одну из её операций.
 * Зависимости на удалённые операции чистятся в сторе (cleanDanglingDeps).
 */
export function deleteTask(taskId: string): void {
  useProcessEditorData.getState().removeTask(taskId);
  const sel = useProcessEditorState.getState().selectedNode;
  if (sel && sel.kind === "task" && sel.taskId === taskId) {
    useProcessEditorState.getState().setSelectedNode(null);
  }
  if (sel && sel.kind === "operation" && sel.taskId === taskId) {
    useProcessEditorState.getState().setSelectedNode(null);
  }
}

/**
 * Переместить задачу на одну позицию вверх/вниз (swap с соседом).
 */
export function moveTask(taskId: string, dir: -1 | 1): void {
  useProcessEditorData.getState().reorderTask(taskId, dir);
}