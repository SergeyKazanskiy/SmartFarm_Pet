"use client";

import type { ProcessOperation } from "../types/models";
import { StatusBadge } from "../components/StatusBadge";

/**
 * Шапка телефона операции.
 */

interface Props {
  operation: ProcessOperation;  // Операция
}

export function OperationCardHeader({ operation }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      {/* Код и бейдж */}
      <div className="flex items-center gap-sm">
        <span className="text-xs text-muted-foreground font-[var(--font-weight-medium)]">
          {operation.opId}
        </span>
        <StatusBadge status={operation.status} className="ml-auto" />
      </div>
      {/* Название — меньше */}
      <h3 className="text-base font-[var(--font-weight-semibold)]">{operation.name}</h3>
      {/* Описание — тоже меньше */}
      <p className="text-xs text-muted-foreground leading-snug">{operation.description}</p>
    </div>
  );
}