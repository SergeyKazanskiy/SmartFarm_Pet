"use client";

import { ProcessEditorView } from "../index";
import { mockProcessTemplate } from "./mockTemplate";

/**
 * Тестовая страница ProcessEditor.
 * Рендерит редактор с mock-шаблоном. Роут повесь сам (app/.../page.tsx).
 */

export default function TestProcessEditor() {
  return <ProcessEditorView initialTemplate={mockProcessTemplate} />;
}