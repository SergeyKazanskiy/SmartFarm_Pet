"use client";

// Описание задачи (плавно раскрывается под шапкой). Локальный стейт в сторе.

import { useDesignerState } from "../../../stores/useDesignerState";

/**
 * Описание задачи: плавный коллапс через grid-template-rows.
 */

interface Props {
  roleId: string;       // ID роли (ключ в expandedDescriptions)
  description: string;  // Текст описания
}

export function TaskDescription({ roleId, description }: Props) {
  const expanded = useDesignerState((s) => Boolean(s.expandedDescriptions[roleId]));

  return (
    <div
      style={{
        display: "grid",
        gridTemplateRows: expanded ? "1fr" : "0fr",
        transition: "grid-template-rows var(--duration-normal) var(--ease-in-out-soft)",
      }}
      className="border-b border-border"
    >
      <div className="min-h-0 overflow-hidden">
        <p className="px-3 py-2 text-xs text-muted-foreground whitespace-pre-wrap">
          {description || "—"}
        </p>
      </div>
    </div>
  );
}