// features/ProcessStage/views/RoleFormModalView.tsx
"use client";

import type { OperationParticipant } from "../../ProcessShared/types/models";
import { ModalShell } from "../components/ModalShell";
import { FormChecklistRow } from "../components/FormChecklistRow";
import { FormFieldRow } from "../components/FormFieldRow";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { formatFormValue } from "../../ProcessShared/utils/formatFormValue";

/**
 * Модалка формы участника операции (read-only, единственная «живая»).
 * Рендер по form.kind: checklist | fields | readings | list.
 */

interface Props {
  participant: OperationParticipant; // Участник с form + formState
  onClose: () => void;               // Закрыть
}

export function RoleFormModalView({ participant, onClose }: Props) {
  const { str } = useTranslations();
  const form = participant.form;
  const state = participant.formState ?? {};
  const opts = {
    booleanTrue: str("formModal.checked"),
    booleanFalse: str("formModal.notChecked"),
    empty: str("formModal.empty"),
  };

  return (
    <ModalShell title={form.title} onClose={onClose}>
      {/* Чек-лист */}
      {form.kind === "checklist" &&
        (form.items ?? []).map((item) => (
          <FormChecklistRow
            key={item.key}
            label={item.label}
            checked={Boolean(state[item.key])}
            required={item.required}
          />
        ))}

      {/* Поля / замеры */}
      {(form.kind === "fields" || form.kind === "readings") &&
        (form.fields ?? []).map((field) => (
          <FormFieldRow
            key={field.key}
            label={field.label}
            value={formatFormValue(field, state[field.key], opts)}
            required={field.required}
          />
        ))}

      {/* Простой список */}
      {form.kind === "list" &&
        (form.list ?? []).map((line, idx) => (
          <div key={idx} className="text-sm">{line}</div>
        ))}
    </ModalShell>
  );
}