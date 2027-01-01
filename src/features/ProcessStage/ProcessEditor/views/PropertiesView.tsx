"use client";

import { useState } from "react";
import { useProcessEditorData } from "../stores/useProcessEditorData";
import { useProcessEditorState } from "../stores/useProcessEditorState";
import {
  createOperation,
  deleteTask,
  deleteOperation,
  moveTask,
  moveOperation,
  deselect,
} from "../stores/actions";
import { ProcessSection, TaskSection, OperationSection } from "../components/properties";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { CloseIcon } from "../../ProcessShared/components/icons";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { PANEL_WIDTH } from "../types/constants";
import { cn } from "@/utils/cn";

/**
 * Правая панель свойств: диспатчер по выбранной сущности.
 * Открыта, пока selectedNode не null. Закрывается крестиком/кликом по фону.
 */

interface Props {
  className?: string; // Доп. классы
}

export function PropertiesView({ className }: Props) {
  const { str } = useTranslations();
  const template = useProcessEditorData((s) => s.template);
  const updateMeta = useProcessEditorData((s) => s.updateMeta);
  const updateTask = useProcessEditorData((s) => s.updateTask);
  const updateOperation = useProcessEditorData((s) => s.updateOperation);
  const selectedNode = useProcessEditorState((s) => s.selectedNode);

  // Локальное состояние подтверждения удаления
  const [confirm, setConfirm] = useState<
    | { kind: "task"; taskId: string; message: string }
    | { kind: "operation"; taskId: string; opId: string; message: string }
    | null
  >(null);

  if (!selectedNode) return null;

  // --- Процесс ---
  if (selectedNode.kind === "process") {
    return (
      <aside
        data-material="none"
        style={{ width: PANEL_WIDTH }}
        className={cn(
          "h-full border-l border-border bg-surface text-foreground",
          "flex flex-col overflow-hidden",
          className,
        )}
      >
        <PanelHeader title={str("editor.panel.title.process")} onClose={deselect} />
        <div className="flex-1 min-h-0 overflow-y-auto p-4">
          <ProcessSection meta={template.meta} onUpdate={updateMeta} />
        </div>
      </aside>
    );
  }

  // --- Задача ---
  if (selectedNode.kind === "task") {
    const taskIndex = template.tasks.findIndex((t) => t.taskId === selectedNode.taskId);
    const task = template.tasks[taskIndex];
    if (!task) return null;

    return (
      <aside
        data-material="none"
        style={{ width: PANEL_WIDTH }}
        className={cn(
          "h-full border-l border-border bg-surface text-foreground",
          "flex flex-col overflow-hidden",
          className,
        )}
      >
        <PanelHeader title={str("editor.panel.title.task")} onClose={deselect} />
        <div className="flex-1 min-h-0 overflow-y-auto p-4">
          <TaskSection
            task={task}
            canMoveUp={taskIndex > 0}
            canMoveDown={taskIndex < template.tasks.length - 1}
            onUpdate={(patch) => updateTask(task.taskId, patch)}
            onAddOperation={() => createOperation(task.taskId)}
            onMoveUp={() => moveTask(task.taskId, -1)}
            onMoveDown={() => moveTask(task.taskId, 1)}
            onDelete={() => setConfirm({ kind: "task", taskId: task.taskId, message: str("editor.task.deleteConfirm") })}
          />
        </div>
        <ConfirmDialog
          open={confirm?.kind === "task"}
          title={str("editor.task.delete")}
          message={confirm?.message ?? ""}
          onConfirm={() => {
            if (confirm?.kind === "task") deleteTask(confirm.taskId);
            setConfirm(null);
          }}
          onCancel={() => setConfirm(null)}
        />
      </aside>
    );
  }

  // --- Операция ---
  const taskIndex = template.tasks.findIndex((t) => t.taskId === selectedNode.taskId);
  const task = template.tasks[taskIndex];
  const opIndex = task?.operations.findIndex((o) => o.opId === selectedNode.opId) ?? -1;
  const op = task?.operations[opIndex];
  if (!task || !op) return null;

  return (
    <aside
      data-material="none"
      style={{ width: PANEL_WIDTH }}
      className={cn(
        "h-full border-l border-border bg-surface text-foreground",
        "flex flex-col overflow-hidden",
        className,
      )}
    >
      <PanelHeader title={str("editor.panel.title.operation")} onClose={deselect} />
      <div className="flex-1 min-h-0 overflow-y-auto p-4">
        <OperationSection
          operation={op}
          catalogs={template.catalogs}
          otherTasks={template.tasks}
          canMoveUp={opIndex > 0}
          canMoveDown={opIndex < task.operations.length - 1}
          onUpdate={(patch) => updateOperation(task.taskId, op.opId, patch)}
          onMoveUp={() => moveOperation(task.taskId, op.opId, -1)}
          onMoveDown={() => moveOperation(task.taskId, op.opId, 1)}
          onDelete={() =>
            setConfirm({
              kind: "operation",
              taskId: task.taskId,
              opId: op.opId,
              message: str("editor.operation.deleteConfirm"),
            })
          }
        />
      </div>
      <ConfirmDialog
        open={confirm?.kind === "operation"}
        title={str("editor.operation.delete")}
        message={confirm?.message ?? ""}
        onConfirm={() => {
          if (confirm?.kind === "operation") deleteOperation(confirm.taskId, confirm.opId);
          setConfirm(null);
        }}
        onCancel={() => setConfirm(null)}
      />
    </aside>
  );
}

// --- Внутренний компонент шапки панели ---

/** Заголовок панели с крестиком закрытия. */
function PanelHeader({ title, onClose }: { title: string; onClose: () => void }) {
  const { str } = useTranslations();
  return (
    <div className="shrink-0 flex items-center justify-between px-4 py-2 border-b border-border">
      <h2 className="text-sm font-[var(--font-weight-semibold)]">{title}</h2>
      <button
        type="button"
        onClick={onClose}
        className="p-1 rounded-[var(--radius-sm)] text-muted-foreground hover:text-foreground transition-colors"
        title={str("editor.panel.close")}
        aria-label={str("editor.panel.close")}
      >
        <CloseIcon className="w-[1em] h-[1em] text-base" />
      </button>
    </div>
  );
}