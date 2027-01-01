// ============================================================================
// cleanDanglingDeps.ts — Удаляет зависит-ссылки на несуществующие операции
// ============================================================================

import type { ProcessTemplate } from "../../ProcessShared/types/models";

/**
 * Возвращает новый шаблон, в котором из dependsOn удалены ссылки
 * на пары (taskCode, opId), которых нет в текущем шаблоне.
 * Используется после удаления задачи/операции.
 */
export function cleanDanglingDeps(template: ProcessTemplate): ProcessTemplate {
  // Множество валидных пар "taskCode::opId"
  const valid = new Set<string>();
  for (const t of template.tasks) {
    for (const o of t.operations) {
      valid.add(`${t.code}::${o.opId}`);
    }
  }

  return {
    ...template,
    tasks: template.tasks.map((t) => ({
      ...t,
      operations: t.operations.map((o) => ({
        ...o,
        dependsOn: o.dependsOn.filter((d) => valid.has(`${d.taskCode}::${d.opId}`)),
      })),
    })),
  };
}