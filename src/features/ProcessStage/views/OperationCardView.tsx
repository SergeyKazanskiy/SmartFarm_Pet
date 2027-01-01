"use client";

import type { ProcessCatalogs, ProcessOperation, OperationParticipant } from "../types/models";
import { LAYOUT } from "../types/constants";
import { OperationCardHeader } from "./OperationCardHeader";
import { OperationParticipantsSection } from "./OperationParticipantsSection";
import { OperationDocsSection } from "./OperationDocsSection";
import { OperationEquipmentSection } from "./OperationEquipmentSection";
import { OperationKitsSection } from "./OperationKitsSection";
import { OperationFooterSection } from "./OperationFooterSection";
import { DependsOnPanel } from "../components/DependsOnPanel";
import { operationProgress } from "../utils/operationProgress";
import { cn } from "@/utils/cn";

/**
 * Карточка-«телефон» одной операции.
 * Шапка и футер фиксированы, среднее тело — скроллится.
 */

interface Props {
  operation: ProcessOperation;                            // Операция
  catalogs: ProcessCatalogs;                              // Каталоги
  onParticipantClick: (p: OperationParticipant) => void;  // Клик по участнику
}

export function OperationCardView({ operation, catalogs, onParticipantClick }: Props) {
  const progress = operationProgress(operation);
  return (
    <article
      className={cn(
        "flex flex-col h-full",
        "min-w-[320px] max-w-[360px]",
        "bg-surface border border-border",
        "rounded-[var(--radius-lg)] shadow-[var(--shadow-md)] overflow-hidden",
      )}
    >


      {/* Тело (скроллится) */}
      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-md px-4 py-2">
              {/* Шапка (фиксирована) */}
      <div className="shrink-0 p-4 pb-2">
        <OperationCardHeader operation={operation} />
      </div>
      
        {/* Инфографика */}
        <img
          src={operation.infographic}
          alt={operation.name}
          className="w-full rounded-[var(--radius-sm)] border border-border"
          style={{ aspectRatio: LAYOUT.infographicAspect }}
        />

        {/* Зависимости */}
        <DependsOnPanel dependsOn={operation.dependsOn} />

        {/* Участники */}
        <OperationParticipantsSection
          participants={operation.participants}
          roles={catalogs.roles}
          onParticipantClick={onParticipantClick}
        />

        {/* Документы */}
        <OperationDocsSection docIds={operation.requiredDocs} documents={catalogs.documents} />

        {/* Оборудование */}
        <OperationEquipmentSection equipmentId={operation.equipmentId} equipment={catalogs.equipment} />

        {/* Инструменты */}
        <OperationKitsSection kitId={operation.kitId} kits={catalogs.toolKits} />
      </div>

      {/* Футер (фиксирован) */}
      <div className="shrink-0 p-4 pt-2 border-t border-border">
        <OperationFooterSection operation={operation} progress={progress} />
      </div>
    </article>
  );
}