// ============================================================================
// save.actions.ts — Сохранение шаблона (заглушка сервера + сценарий)
// ============================================================================

import type { ProcessTemplate } from "../../../ProcessShared/types/models";
import { useProcessEditorData } from "../useProcessEditorData";
import { useProcessEditorState } from "../useProcessEditorState";
import { validateTemplate } from "../../utils/validateTemplate";
import { slugify } from "../../utils/slug";

/**
 * Заглушка «сервера»: имитирует асинхронное сохранение шаблона.
 * Позже сюда придёт реальный server action (сериализация в YAML на сервере).
 */
async function saveTemplateStub(
  template: ProcessTemplate,
): Promise<{ ok: boolean; fileName?: string; error?: string }> {
  await new Promise((r) => setTimeout(r, 300));
  const fileName = `${slugify(template.meta.name)}-v${template.meta.version}.yaml`;
  return { ok: true, fileName };
}

/**
 * Сценарий сохранения: валидация → вызов сервера (заглушка).
 * Управляет saveStatus и validationErrors в useProcessEditorState.
 *
 * - Если валидация не прошла: ошибки пишутся в validationErrors, статус "error".
 * - Если прошла: статус "saving" → результат "saved" | "error".
 */
export async function save(): Promise<void> {
  const data = useProcessEditorData.getState();
  const state = useProcessEditorState.getState();

  // 1. Валидация
  const res = validateTemplate(data.template);
  if (!res.ok) {
    state.setValidationErrors(res.errors);
    state.setSaveStatus("error");
    return;
  }

  // 2. Сохранение (заглушка)
  state.setValidationErrors([]);
  state.setSaveStatus("saving");
  try {
    const result = await saveTemplateStub(data.template);
    if (result.ok) {
      state.setSaveStatus("saved");
      state.setLastFileName(result.fileName ?? null);
    } else {
      state.setSaveStatus("error");
    }
  } catch {
    state.setSaveStatus("error");
  }
}