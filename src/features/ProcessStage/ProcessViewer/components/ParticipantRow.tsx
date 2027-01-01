"use client";

import type { OperationParticipant, RoleCatalogItem } from "../../ProcessShared/types/models";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";

/**
 * Кликабельная строка участника: должность + ФИО (или «не назначен»).
 * Без hover-фона — только курсор-указатель.
 */

interface Props {
  participant: OperationParticipant; // Участник операции
  role?: RoleCatalogItem;            // Роль из каталога (для названия должности)
  onClick: () => void;               // Клик → открыть модалку формы
}

export function ParticipantRow({ participant, role, onClick }: Props) {
  const { str } = useTranslations();
  const name = participant.employee?.fullName ?? str("phone.notAssigned");
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-start text-left text-sm cursor-pointer"
    >
      <span className="text-xs text-muted-foreground">{role?.title ?? participant.roleId}</span>
      <span className="text-foreground font-[var(--font-weight-medium)]">{name}</span>
    </button>
  );
}