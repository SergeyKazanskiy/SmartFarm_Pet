// ============================================================================
// types.ts — Вспомогательные типы фичи ProcessEditor
// ============================================================================

/** Что сейчас выбрано в графе. null — ничего не выбрано. */
export type SelectedNode =
  | { kind: "process" }                             // Корневой узел
  | { kind: "task"; taskId: string }                // Узел задачи
  | { kind: "operation"; taskId: string; opId: string } // Узел операции
  | null;

/** Статус сохранения в шапке. */
export type SaveStatus = "idle" | "saving" | "saved" | "error";

/** Одна ошибка валидации. */
export interface ValidationError {
  path: string;    // Путь до проблемного поля (для подсветки/логов)
  message: string; // Человекочитаемое сообщение
}

/** Режим графа (редактор / будущий viewer). */
export type GraphMode = "edit" | "view";