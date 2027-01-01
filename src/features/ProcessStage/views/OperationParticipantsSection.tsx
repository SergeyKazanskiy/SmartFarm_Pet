// features/ProcessStage/views/OperationParticipantsSection.tsx
"use client";

import type { OperationParticipant, RoleCatalogItem } from "../types/models";
import { SectionLabel } from "../components/SectionLabel";
import { ParticipantRow } from "../components/ParticipantRow";
import { useTranslations } from "../hooks/useTranslations";

/**
 * Секция «Участники»: по строке на участника, клик → модалка формы.
 */

interface Props {
  participants: OperationParticipant[];                  // Участники
  roles: RoleCatalogItem[];                              // Каталог ролей
  onParticipantClick: (p: OperationParticipant) => void; // Клик → модалка
}

export function OperationParticipantsSection({ participants, roles, onParticipantClick }: Props) {
  const { str } = useTranslations();
  if (participants.length === 0) return null;
  return (
    <div className="flex flex-col gap-xs">
      <SectionLabel>{str("phone.participants")}</SectionLabel>
      {participants.map((p, idx) => (
        <ParticipantRow
          key={`${p.roleId}:${idx}`}
          participant={p}
          role={roles.find((r) => r.roleId === p.roleId)}
          onClick={() => onParticipantClick(p)}
        />
      ))}
    </div>
  );
}