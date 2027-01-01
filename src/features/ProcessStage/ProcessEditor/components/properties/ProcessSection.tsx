"use client";

import type { ProcessMeta } from "../../../ProcessShared/types/models";
import { FieldRow, TextField, ListEditor } from "../fields";
import { useTranslations } from "../../../ProcessShared/hooks/useTranslations";
import { PlusIcon, TrashIcon } from "../../../ProcessShared/components/icons";

/**
 * Секция свойств процесса: name, version, templateId, applicableStandards.
 */

interface Props {
  meta: ProcessMeta;                                  // Метаданные
  onUpdate: (patch: Partial<ProcessMeta>) => void;    // Обновить поля
}

export function ProcessSection({ meta, onUpdate }: Props) {
  const { str } = useTranslations();

  const updateStandard = (i: number, patch: Partial<{ code: string; scope: string }>) => {
    onUpdate({
      applicableStandards: meta.applicableStandards.map((s, idx) => (idx === i ? { ...s, ...patch } : s)),
    });
  };
  const addStandard = () => {
    onUpdate({ applicableStandards: [...meta.applicableStandards, { code: "", scope: "" }] });
  };
  const removeStandard = (i: number) => {
    onUpdate({ applicableStandards: meta.applicableStandards.filter((_, idx) => idx !== i) });
  };

  return (
    <div className="flex flex-col gap-md">
      {/* Основные поля */}
      <FieldRow label={str("editor.process.name")}>
        <TextField value={meta.name} onChange={(v) => onUpdate({ name: v })} />
      </FieldRow>
      <FieldRow label={str("editor.process.version")}>
        <TextField value={meta.version} onChange={(v) => onUpdate({ version: v })} />
      </FieldRow>
      <FieldRow label={str("editor.process.templateId")}>
        <TextField value={meta.templateId} onChange={(v) => onUpdate({ templateId: v })} />
      </FieldRow>

      {/* Стандарты */}
      <div className="flex flex-col gap-sm pt-2 border-t border-border">
        <span className="text-xs font-[var(--font-weight-semibold)]">
          {str("editor.process.standards")}
        </span>
        <ListEditor
          items={meta.applicableStandards}
          onAdd={addStandard}
          onRemove={removeStandard}
          addLabel={str("editor.process.addStandard")}
          emptyLabel="—"
          renderItem={(s, i) => (
            <>
              <FieldRow label={str("editor.process.standardCode")}>
                <TextField value={s.code} onChange={(v) => updateStandard(i, { code: v })} />
              </FieldRow>
              <FieldRow label={str("editor.process.standardScope")}>
                <TextField value={s.scope} onChange={(v) => updateStandard(i, { scope: v })} />
              </FieldRow>
            </>
          )}
        />
      </div>
    </div>
  );
}