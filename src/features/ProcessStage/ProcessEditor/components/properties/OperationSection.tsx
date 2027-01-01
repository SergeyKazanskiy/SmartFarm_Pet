"use client";

import type {
  ProcessCatalogs,
  TemplateOperation,
  TemplateTask,
  DependencyRef,
  TemplateParticipant,
} from "../../../ProcessShared/types/models";
import {
  FieldRow,
  TextField,
  TextAreaField,
  NumberField,
  SelectField,
  MultiSelectField,
  ListEditor,
  FileUploadField,
  DangerButton,
} from "../fields";
import { ReorderButtons } from "../ReorderButtons";
import { useTranslations } from "../../../ProcessShared/hooks/useTranslations";

/**
 * Секция свойств операции: перемещение, поля, зависимости, участники,
 * документы, оборудование, инструменты, норма/кол-во, удаление.
 */

interface Props {
  operation: TemplateOperation;                                 // Операция
  catalogs: ProcessCatalogs;                                    // Каталоги (для селектов)
  otherTasks: TemplateTask[];                                   // Все задачи (для dependsOn)
  canMoveUp: boolean;                                           // Можно ли вверх
  canMoveDown: boolean;                                         // Можно ли вниз
  onUpdate: (patch: Partial<TemplateOperation>) => void;        // Обновить поля
  onMoveUp: () => void;                                         // Переместить вверх
  onMoveDown: () => void;                                       // Переместить вниз
  onDelete: () => void;                                         // Открыть подтверждение удаления
}

export function OperationSection({
  operation,
  catalogs,
  otherTasks,
  canMoveUp,
  canMoveDown,
  onUpdate,
  onMoveUp,
  onMoveDown,
  onDelete,
}: Props) {
  const { str } = useTranslations();

  // --- Зависимости: список пар (taskCode + opId) из других операций ---
  const allOpsFlat = otherTasks.flatMap((t) =>
    t.operations.map((o) => ({ taskId: t.taskId, taskCode: t.code, opId: o.opId, name: o.name })),
  );

  const addDependency = () => {
    // Подсказка: первая попавшаяся подходящая пара (кроме себя)
    const own = `${otherTasks.find((t) => t.operations.some((o) => o.opId === operation.opId))?.code ?? ""}::${operation.opId}`;
    const candidate = allOpsFlat.find((c) => `${c.taskCode}::${c.opId}` !== own);
    if (!candidate) return;
    onUpdate({
      dependsOn: [...operation.dependsOn, { taskCode: candidate.taskCode, opId: candidate.opId }],
    });
  };
  const updateDependency = (i: number, patch: Partial<DependencyRef>) => {
    onUpdate({
      dependsOn: operation.dependsOn.map((d, idx) => (idx === i ? { ...d, ...patch } : d)),
    });
  };
  const removeDependency = (i: number) => {
    onUpdate({ dependsOn: operation.dependsOn.filter((_, idx) => idx !== i) });
  };

  // --- Участники ---
  const addParticipant = () => {
    const role = catalogs.roles[0];
    if (!role) return;
    const p: TemplateParticipant = {
      roleId: role.roleId,
      form: { kind: "checklist", title: "", items: [] },
    };
    onUpdate({ participants: [...operation.participants, p] });
  };
  const updateParticipantRole = (i: number, roleId: string) => {
    onUpdate({
      participants: operation.participants.map((p, idx) => (idx === i ? { ...p, roleId } : p)),
    });
  };
  const removeParticipant = (i: number) => {
    onUpdate({ participants: operation.participants.filter((_, idx) => idx !== i) });
  };

  // --- Документы ---
  const docOptions = catalogs.documents.map((d) => ({ value: d.docTypeId, label: `${d.code} — ${d.name}` }));

  // --- Оборудование / инструменты ---
  const equipmentOptions = catalogs.equipment.map((e) => ({ value: e.eqId, label: e.name }));
  const kitOptions = catalogs.toolKits.map((k) => ({ value: k.kitId, label: k.name }));
  const roleOptions = catalogs.roles.map((r) => ({ value: r.roleId, label: r.title }));

  return (
    <div className="flex flex-col gap-md">
      {/* Панель перемещения */}
      <ReorderButtons canUp={canMoveUp} canDown={canMoveDown} onUp={onMoveUp} onDown={onMoveDown} />

      {/* Базовые поля */}
      <FieldRow label={str("editor.operation.opId")}>
        <TextField value={operation.opId} onChange={(v) => onUpdate({ opId: v })} />
      </FieldRow>
      <FieldRow label={str("editor.operation.name")}>
        <TextField value={operation.name} onChange={(v) => onUpdate({ name: v })} />
      </FieldRow>
      <FieldRow label={str("editor.operation.description")}>
        <TextAreaField value={operation.description} onChange={(v) => onUpdate({ description: v })} />
      </FieldRow>
      <FieldRow label={str("editor.operation.infographic")}>
        <FileUploadField value={operation.infographic} onChange={(v) => onUpdate({ infographic: v })} />
      </FieldRow>

      {/* Зависимости */}
      <div className="flex flex-col gap-sm pt-2 border-t border-border">
        <span className="text-xs font-[var(--font-weight-semibold)]">{str("editor.operation.dependsOn")}</span>
        <ListEditor
          items={operation.dependsOn}
          onAdd={addDependency}
          onRemove={removeDependency}
          addLabel={str("editor.operation.dependsOnAdd")}
          emptyLabel={str("editor.operation.dependsOnEmpty")}
          renderItem={(d, i) => (
            <FieldRow label={`${d.taskCode} / ${d.opId}`}>
              <SelectField
                value={allOpsFlat.find((c) => c.taskCode === d.taskCode && c.opId === d.opId) ? `${d.taskCode}::${d.opId}` : null}
                options={allOpsFlat.map((c) => ({ value: `${c.taskCode}::${c.opId}`, label: `${c.taskCode} / ${c.opId} — ${c.name}` }))}
                onChange={(v) => {
                  if (!v) return;
                  const [taskCode, opId] = v.split("::");
                  updateDependency(i, { taskCode, opId });
                }}
              />
            </FieldRow>
          )}
        />
      </div>

      {/* Участники */}
      <div className="flex flex-col gap-sm pt-2 border-t border-border">
        <span className="text-xs font-[var(--font-weight-semibold)]">{str("editor.operation.participants")}</span>
        <ListEditor
          items={operation.participants}
          onAdd={addParticipant}
          onRemove={removeParticipant}
          addLabel={str("editor.operation.participantsAdd")}
          emptyLabel="—"
          renderItem={(p, i) => (
            <FieldRow label={str("editor.operation.name")}>
              <SelectField
                value={p.roleId}
                options={roleOptions}
                onChange={(v) => v && updateParticipantRole(i, v)}
              />
            </FieldRow>
          )}
        />
      </div>

      {/* Документы */}
      <div className="flex flex-col gap-sm pt-2 border-t border-border">
        <span className="text-xs font-[var(--font-weight-semibold)]">{str("editor.operation.requiredDocs")}</span>
        <MultiSelectField
          values={operation.requiredDocs}
          options={docOptions}
          onChange={(v) => onUpdate({ requiredDocs: v })}
          emptyLabel="—"
        />
      </div>

      {/* Оборудование */}
      <FieldRow label={str("editor.operation.equipment")}>
        <SelectField
          value={operation.equipmentId}
          options={equipmentOptions}
          onChange={(v) => onUpdate({ equipmentId: v })}
          nullable
          nullLabel={str("editor.operation.none")}
        />
      </FieldRow>

      {/* Инструменты */}
      <FieldRow label={str("editor.operation.kit")}>
        <SelectField
          value={operation.kitId}
          options={kitOptions}
          onChange={(v) => onUpdate({ kitId: v })}
          nullable
          nullLabel={str("editor.operation.none")}
        />
      </FieldRow>

      {/* Норма и количество */}
      <div className="grid grid-cols-2 gap-sm">
        <FieldRow label={str("editor.operation.normTimeMin")}>
          <NumberField value={operation.normTimeMin} onChange={(v) => onUpdate({ normTimeMin: v ?? 0 })} min={0} />
        </FieldRow>
        <FieldRow label={str("editor.operation.qtyPlanned")}>
          <NumberField value={operation.qtyPlanned} onChange={(v) => onUpdate({ qtyPlanned: v ?? 0 })} min={0} />
        </FieldRow>
      </div>

      {/* Удалить операцию */}
      <div className="pt-2 border-t border-border">
        <DangerButton onClick={onDelete}>{str("editor.operation.delete")}</DangerButton>
      </div>
    </div>
  );
}