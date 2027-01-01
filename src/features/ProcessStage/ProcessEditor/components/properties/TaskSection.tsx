"use client";

import type { TemplateTask } from "../../../ProcessShared/types/models";
import { FieldRow, TextField, DangerButton } from "../fields";
import { ReorderButtons } from "../ReorderButtons";
import { useTranslations } from "../../../ProcessShared/hooks/useTranslations";
import { PlusIcon } from "../../../ProcessShared/components/icons";

/**
 * Секция свойств задачи: перемещение, code/title/subtitle,
 * счётчик операций + «Добавить операцию», «Удалить задачу».
 */

interface Props {
  task: TemplateTask;                                     // Задача
  canMoveUp: boolean;                                     // Можно ли вверх
  canMoveDown: boolean;                                   // Можно ли вниз
  onUpdate: (patch: Partial<TemplateTask>) => void;       // Обновить поля
  onAddOperation: () => void;                             // Добавить операцию
  onMoveUp: () => void;                                   // Переместить вверх
  onMoveDown: () => void;                                 // Переместить вниз
  onDelete: () => void;                                   // Открыть подтверждение удаления
}

export function TaskSection({
  task,
  canMoveUp,
  canMoveDown,
  onUpdate,
  onAddOperation,
  onMoveUp,
  onMoveDown,
  onDelete,
}: Props) {
  const { str } = useTranslations();
  return (
    <div className="flex flex-col gap-md">
      {/* Панель перемещения */}
      <ReorderButtons canUp={canMoveUp} canDown={canMoveDown} onUp={onMoveUp} onDown={onMoveDown} />

      {/* Поля */}
      <FieldRow label={str("editor.task.code")}>
        <TextField value={task.code} onChange={(v) => onUpdate({ code: v })} />
      </FieldRow>
      <FieldRow label={str("editor.task.title")}>
        <TextField value={task.title} onChange={(v) => onUpdate({ title: v })} />
      </FieldRow>
      <FieldRow label={str("editor.task.subtitle")}>
        <TextField value={task.subtitle} onChange={(v) => onUpdate({ subtitle: v })} />
      </FieldRow>

      {/* Счётчик операций + добавить */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <span className="text-xs text-muted-foreground">
          {str("editor.task.operationsCount")}: <span className="text-foreground">{task.operations.length}</span>
        </span>
        <button
          type="button"
          onClick={onAddOperation}
          className="flex items-center gap-xs px-2.5 py-1.5 rounded-[var(--radius-sm)] border border-border bg-background text-foreground text-xs hover:border-primary transition-colors"
        >
          <PlusIcon className="w-[1em] h-[1em]" />
          <span>{str("editor.task.addOperation")}</span>
        </button>
      </div>

      {/* Удалить задачу */}
      <div className="pt-2 border-t border-border">
        <DangerButton onClick={onDelete}>{str("editor.task.delete")}</DangerButton>
      </div>
    </div>
  );
}