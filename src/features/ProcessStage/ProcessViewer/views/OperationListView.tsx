// features/ProcessStage/views/OperationListView.tsx
"use client";

import type { ProcessCatalogs, ProcessTask, OperationParticipant } from "../../ProcessShared/types/models";
import { OperationCardView } from "./OperationCardView";
import { cn } from "@/utils/cn";

/**
 * Горизонтальная лента телефонов-операций.
 */

interface Props {
  task: ProcessTask;                                       // Задача (набор операций)
  catalogs: ProcessCatalogs;                               // Каталоги для резолва id → name
  onParticipantClick: (p: OperationParticipant) => void;   // Клик по участнику
  className?: string;                                      // Доп. классы
}

export function OperationListView({ task, catalogs, onParticipantClick, className }: Props) {
  return (
    <div className={cn("flex-1 min-h-0 overflow-x-auto pl-12 pr-4 py-4", className)}>
      <div className="flex gap-md h-full">
        {task.operations.map((op) => (
          <OperationCardView
            key={op.opId}
            operation={op}
            catalogs={catalogs}
            onParticipantClick={onParticipantClick}
          />
        ))}
      </div>
    </div>
  );
}