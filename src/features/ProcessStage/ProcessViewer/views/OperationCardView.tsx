"use client";

import type { ProcessCatalogs, ProcessOperation, OperationParticipant } from "../../ProcessShared/types/models";
import { LAYOUT } from "../../ProcessShared/types/constants";
import { StatusBadge } from "../components/StatusBadge";
import { SectionLabel } from "../components/SectionLabel";
import { ParticipantRow } from "../components/ParticipantRow";
import { DocRow } from "../components/DocRow";
import { ProgressBar } from "../components/ProgressBar";
import { ProgressFooter } from "../components/ProgressFooter";
import { DependsOnPanel } from "../components/DependsOnPanel";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { operationProgress } from "../../ProcessShared/utils/operationProgress";
import { getFormSteps } from "../../ProcessShared/utils/formSteps";
import { cn } from "@/utils/cn";

/**
 * Карточка-«телефон» одной операции.
 * Шапка и футер фиксированы, среднее тело — скроллится.
 * Внутри — все секции операции (участники, документы, оборудование,
 * инструменты, зависимости) и футер с прогрессом.
 */

interface Props {
  operation: ProcessOperation;                           // Операция
  catalogs: ProcessCatalogs;                             // Каталоги (роли, документы, оборудование, инструменты)
  onParticipantClick: (p: OperationParticipant) => void; // Клик по участнику → модалка формы
}

export function OperationCardView({ operation, catalogs, onParticipantClick }: Props) {
  const { str } = useTranslations();

  // Производные значения (чистые вычисления, без useMemo)
  const progress = operationProgress(operation);
  const steps = getFormSteps(operation);
  const normTotal = operation.normTimeMin * operation.qtyPlanned;
  const equipmentName = operation.equipmentId
    ? catalogs.equipment.find((e) => e.eqId === operation.equipmentId)?.name ?? operation.equipmentId
    : null;
  const kitName = operation.kitId
    ? catalogs.toolKits.find((k) => k.kitId === operation.kitId)?.name ?? operation.kitId
    : null;

  return (
    <article
      className={cn(
        "flex flex-col h-full",
        "min-w-[320px] max-w-[360px]",
        "bg-surface border border-border",
        "rounded-[var(--radius-lg)] shadow-[var(--shadow-md)] overflow-hidden",
      )}
    >
      {/* Шапка (фиксирована) */}
      <div className="shrink-0 p-4 pb-2 flex flex-col gap-1.5">
        {/* Код операции и бейдж статуса */}
        <div className="flex items-center gap-sm">
          <span className="text-xs text-muted-foreground font-[var(--font-weight-medium)]">
            {operation.opId}
          </span>
          <StatusBadge status={operation.status} className="ml-auto" />
        </div>
        {/* Название */}
        <h3 className="text-base font-[var(--font-weight-semibold)]">{operation.name}</h3>
        {/* Описание */}
        <p className="text-xs text-muted-foreground leading-snug">{operation.description}</p>
      </div>

      {/* Тело (скроллится) */}
      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-md px-4 py-2">
        {/* Инфографика */}
        <img
          src={operation.infographic}
          alt={operation.name}
          className="w-full rounded-[var(--radius-sm)] border border-border"
          style={{ aspectRatio: LAYOUT.infographicAspect }}
        />

        {/* Зависимости (контрастная панель) */}
        <DependsOnPanel dependsOn={operation.dependsOn} />

        {/* Участники */}
        {operation.participants.length > 0 && (
          <div className="flex flex-col gap-xs">
            <SectionLabel>{str("phone.participants")}</SectionLabel>
            {operation.participants.map((p, idx) => (
              <ParticipantRow
                key={`${p.roleId}:${idx}`}
                participant={p}
                role={catalogs.roles.find((r) => r.roleId === p.roleId)}
                onClick={() => onParticipantClick(p)}
              />
            ))}
          </div>
        )}

        {/* Документы */}
        {operation.requiredDocs.length > 0 && (
          <div className="flex flex-col gap-xs">
            <SectionLabel>{str("phone.documents")}</SectionLabel>
            {operation.requiredDocs.map((id) => {
              const doc = catalogs.documents.find((d) => d.docTypeId === id);
              return <DocRow key={id} code={doc?.code} name={doc?.name ?? id} />;
            })}
          </div>
        )}

        {/* Оборудование */}
        {equipmentName && (
          <div className="flex flex-col gap-xs">
            <SectionLabel>{str("phone.equipment")}</SectionLabel>
            <div className="text-xs leading-snug">{equipmentName}</div>
          </div>
        )}

        {/* Инструменты */}
        {kitName && (
          <div className="flex flex-col gap-xs">
            <SectionLabel>{str("phone.kits")}</SectionLabel>
            <div className="text-xs leading-snug">{kitName}</div>
          </div>
        )}
      </div>

      {/* Футер (фиксирован) */}
      <div className="shrink-0 p-4 pt-2 border-t border-border flex flex-col gap-xs">
        <ProgressBar value={progress} />
        <ProgressFooter
          stepsDone={steps.done}
          stepsTotal={steps.total}
          actualMin={operation.actualMin}
          normMinTotal={normTotal}
        />
      </div>
    </article>
  );
}