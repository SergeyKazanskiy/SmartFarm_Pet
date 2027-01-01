// features/ProcessStage/utils/formSteps.ts
import type { ProcessOperation } from "../types/models";

/** Агрегат шагов формы: сколько отмечено и сколько всего пунктов. */
export interface FormSteps {
  done: number;  // Отмечено/заполнено
  total: number; // Всего пунктов
}

/**
 * Считает шаги формы по первому участнику операции.
 * - checklist: count(formState[key] === true) / items.length
 * - fields | readings: count(formState[key] заполнен) / fields.length
 * - list: 0/0 (не поддерживается в MVP)
 */
export function getFormSteps(op: ProcessOperation): FormSteps {
  const p = op.participants[0];
  if (!p) return { done: 0, total: 0 };
  const form = p.form;
  const state = p.formState ?? {};

  if (form.kind === "checklist") {
    const items = form.items ?? [];
    const done = items.filter((i) => state[i.key] === true).length;
    return { done, total: items.length };
  }

  if (form.kind === "fields" || form.kind === "readings") {
    const fields = form.fields ?? [];
    const done = fields.filter((f) => {
      const v = state[f.key];
      return v !== undefined && v !== null && v !== "";
    }).length;
    return { done, total: fields.length };
  }

  return { done: 0, total: 0 };
}