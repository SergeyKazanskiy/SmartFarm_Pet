// ============================================================================
// validateTemplate.ts — Валидация шаблона перед сохранением
// ============================================================================

import type { ProcessTemplate } from "../../ProcessShared/types/models";
import type { ValidationError } from "../types/types";

/** Результат валидации. */
export interface ValidationResult {
  ok: boolean;                // true — ошибок нет
  errors: ValidationError[];  // список ошибок
}

/**
 * Проверяет:
 *  - уникальность taskId, opId;
 *  - dependsOn ссылаются на существующие (taskCode, opId);
 *  - roleId / docTypeId / equipmentId / kitId существуют в catalogs (или null);
 *  - в формах checklist/fields — непустые и уникальные ключи.
 */
export function validateTemplate(template: ProcessTemplate): ValidationResult {
  const errors: ValidationError[] = [];

  // --- Уникальность taskId ---
  const taskIds = new Set<string>();
  for (const t of template.tasks) {
    if (taskIds.has(t.taskId)) {
      errors.push({ path: `task.${t.taskId}`, message: `Дублирующийся taskId: ${t.taskId}` });
    }
    taskIds.add(t.taskId);
  }

  // --- Уникальность opId (глобально) ---
  const opIds = new Set<string>();
  for (const t of template.tasks) {
    for (const o of t.operations) {
      if (opIds.has(o.opId)) {
        errors.push({ path: `op.${o.opId}`, message: `Дублирующийся opId: ${o.opId}` });
      }
      opIds.add(o.opId);
    }
  }

  // --- Валидность dependsOn ---
  const validPairs = new Set<string>();
  for (const t of template.tasks) {
    for (const o of t.operations) {
      validPairs.add(`${t.code}::${o.opId}`);
    }
  }
  for (const t of template.tasks) {
    for (const o of t.operations) {
      for (const d of o.dependsOn) {
        if (!validPairs.has(`${d.taskCode}::${d.opId}`)) {
          errors.push({
            path: `op.${o.opId}.dependsOn`,
            message: `Зависимость ${d.taskCode}/${d.opId} не найдена`,
          });
        }
      }
    }
  }

  // --- Справочники ---
  const roles = new Set(template.catalogs.roles.map((r) => r.roleId));
  const docs = new Set(template.catalogs.documents.map((d) => d.docTypeId));
  const equipment = new Set(template.catalogs.equipment.map((e) => e.eqId));
  const kits = new Set(template.catalogs.toolKits.map((k) => k.kitId));

  for (const t of template.tasks) {
    for (const o of t.operations) {
      // Участники + формы
      for (const p of o.participants) {
        if (!roles.has(p.roleId)) {
          errors.push({
            path: `op.${o.opId}.participants`,
            message: `Роль ${p.roleId} не найдена в каталоге`,
          });
        }
        // Формы: уникальность ключей
        if (p.form.kind === "checklist") {
          const seen = new Set<string>();
          for (const item of p.form.items ?? []) {
            if (!item.key.trim()) {
              errors.push({ path: `op.${o.opId}.form`, message: "Пустой ключ в чек-листе" });
            } else if (seen.has(item.key)) {
              errors.push({ path: `op.${o.opId}.form`, message: `Дублирующийся ключ ${item.key}` });
            }
            seen.add(item.key);
          }
        }
        if (p.form.kind === "fields" || p.form.kind === "readings") {
          const seen = new Set<string>();
          for (const f of p.form.fields ?? []) {
            if (!f.key.trim()) {
              errors.push({ path: `op.${o.opId}.form`, message: "Пустой ключ поля" });
            } else if (seen.has(f.key)) {
              errors.push({ path: `op.${o.opId}.form`, message: `Дублирующийся ключ ${f.key}` });
            }
            seen.add(f.key);
          }
        }
      }

      // Документы
      for (const docId of o.requiredDocs) {
        if (!docs.has(docId)) {
          errors.push({
            path: `op.${o.opId}.requiredDocs`,
            message: `Документ ${docId} не найден в каталоге`,
          });
        }
      }

      // Оборудование
      if (o.equipmentId && !equipment.has(o.equipmentId)) {
        errors.push({
          path: `op.${o.opId}.equipmentId`,
          message: `Оборудование ${o.equipmentId} не найдено`,
        });
      }

      // Комплект инструментов
      if (o.kitId && !kits.has(o.kitId)) {
        errors.push({
          path: `op.${o.opId}.kitId`,
          message: `Комплект ${o.kitId} не найден`,
        });
      }
    }
  }

  return { ok: errors.length === 0, errors };
}