"use client";

import { useEffect } from "react";
import { useProcessEditorData } from "./stores/useProcessEditorData";
import { initEmpty, initFromTemplate } from "./stores/actions";
import { ProcessHeader } from "./components/ProcessHeader";
import { GraphView } from "./views/GraphView";
import { PropertiesView } from "./views/PropertiesView";
import { useProcessEditorState } from "./stores/useProcessEditorState";
import { DEFAULT_MODE } from "./types/constants";
import type { ProcessTemplate } from "./types/models";
import { mockProcessTemplate } from "./tests/mockTemplate";
import { cn } from "@/utils/cn";

/**
 * Публичный API и оркестратор фичи ProcessEditor.
 *
 * Инициализирует шаблон (из props / mock / пустой), компонует шапку,
 * граф и правую панель свойств. Управляет созданием/удалением через actions.
 */

interface Props {
  initialTemplate?: ProcessTemplate; // Начальный шаблон (если передан — приоритет)
  useMock?: boolean;                 // Использовать ли mockProcessTemplate
  onSave?: (template: ProcessTemplate) => void | Promise<void>; // Колбэк сохранения
  className?: string;                // Доп. классы корня
}

export function ProcessEditorView({ initialTemplate, useMock = false, onSave, className }: Props) {
  const selectedNode = useProcessEditorState((s) => s.selectedNode);

  // --- Инициализация при монтировании ---
  useEffect(() => {
    if (initialTemplate) {
      initFromTemplate(initialTemplate);
      return;
    }
    if (useMock) {
      initFromTemplate(mockProcessTemplate);
      return;
    }
    initEmpty();
  }, [initialTemplate, useMock]);

  // --- Колбэк сохранения (прокидываем наружу, если передан) ---
  // NB: сейчас actions.save() — заглушка. Когда появится onSave,
  // можно будет вызывать его после успешной валидации.
  void onSave;

  return (
    <section
      className={cn(
        "flex flex-col w-full h-[calc(100vh-64px)] overflow-hidden",
        "bg-background text-foreground",
        className,
      )}
    >
      {/* Шапка */}
      <ProcessHeader />

      {/* Тело: граф + выезжающая панель свойств */}
      <div className="flex-1 min-h-0 relative">
        <GraphView mode={DEFAULT_MODE} className="absolute inset-0" />
        {/* Панель свойств рендерится только при выбранном узле */}
        {selectedNode && (
          <div className="absolute right-0 top-0 bottom-0 z-10 shadow-[var(--shadow-lg)]">
            <PropertiesView />
          </div>
        )}
      </div>
    </section>
  );
}

// Реэкспорт типов модели для публичного API
export type {
  ProcessTemplate,
  ProcessMeta,
  TemplateTask,
  TemplateOperation,
  TemplateParticipant,
  OperationForm,
  OperationFormKind,
  ChecklistItem,
  FormField,
  ProcessCatalogs,
  StandardRef,
  DependencyRef,
} from "./types/models";