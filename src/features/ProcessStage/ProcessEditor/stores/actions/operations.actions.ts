// ============================================================================
// operations.actions.ts — Сценарии для операций (create / delete / move)
// ============================================================================

import type { TemplateOperation } from "../../../ProcessShared/types/models";
import { useProcessEditorData } from "../useProcessEditorData";
import { useProcessEditorState } from "../useProcessEditorState";
import { generateId } from "../../utils/generateIds";

/**
 * Создать новую операцию в задаче и выбрать её.
 * opId = OP-NN (глобально уникальный), имя = «Новая операция».
 */
export function createOperation(taskId: string): void {
  const data = useProcessEditorData.getState();
  const allOpIds: string[] = [];
  for (const t of data.template.tasks) {
    for (const o of t.operations) allOpIds.push(o.opId);
  }
  const opId = generateId("OP", allOpIds);

  const op: TemplateOperation = {
    opId,
    name: "Новая операция",
    description: "",
    infographic: "",
    dependsOn: [],
    participants: [],
    requiredDocs: [],
    equipmentId: null,
    kitId: null,
    normTimeMin: 0,
    qtyPlanned: 1,
  };
  data.addOperation(taskId, op);
  useProcessEditorState.getState().setSelectedNode({
    kind: "operation",
    taskId,
    opId,
  });
}

/**
 * Удалить операцию из задачи и снять выделение, если она была выбрана.
 * Зависимости на удалённую операцию чистятся в сторе (cleanDanglingDeps).
 */
export function deleteOperation(taskId: string, opId: string): void {
  useProcessEditorData.getState().removeOperation(taskId, opId);
  const sel = useProcessEditorState.getState().selectedNode;
  if (sel && sel.kind === "operation" && sel.opId === opId) {
    useProcessEditorState.getState().setSelectedNode(null);
  }
}

/**
 * Переместить операцию на одну позицию вверх/вниз внутри её задачи (swap).
 */
export function moveOperation(taskId: string, opId: string, dir: -1 | 1): void {
  useProcessEditorData.getState().reorderOperation(taskId, opId, dir);
}