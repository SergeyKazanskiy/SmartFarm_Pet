// ============================================================================
// init.actions.ts — Инициализация редактора (пустой / из шаблона)
// ============================================================================

import type { ProcessTemplate } from "../../../ProcessShared/types/models";
import { useProcessEditorData, EMPTY_TEMPLATE } from "../useProcessEditorData";
import { useProcessEditorState } from "../useProcessEditorState";

/**
 * Инициализация пустым шаблоном.
 * Выбирает корневой узел и сбрасывает статусы сохранения.
 */
export function initEmpty(): void {
  useProcessEditorData.getState().setTemplate(EMPTY_TEMPLATE);
  useProcessEditorState.getState().setSelectedNode({ kind: "process" });
  useProcessEditorState.getState().resetStatus();
}

/**
 * Инициализация из готового шаблона.
 * Выбирает корневой узел и сбрасывает статусы сохранения.
 */
export function initFromTemplate(template: ProcessTemplate): void {
  useProcessEditorData.getState().setTemplate(template);
  useProcessEditorState.getState().setSelectedNode({ kind: "process" });
  useProcessEditorState.getState().resetStatus();
}