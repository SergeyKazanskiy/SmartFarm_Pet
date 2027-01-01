// ============================================================================
// selection.actions.ts — Выделение узлов графа
// ============================================================================

import { useProcessEditorState } from "../useProcessEditorState";
import type { SelectedNode } from "../../types/types";

/**
 * Выбрать узел (открывает панель свойств).
 */
export function selectNode(node: SelectedNode): void {
  useProcessEditorState.getState().setSelectedNode(node);
}

/**
 * Снять выделение (клик по фону графа — закрывает панель свойств).
 */
export function deselect(): void {
  useProcessEditorState.getState().setSelectedNode(null);
}