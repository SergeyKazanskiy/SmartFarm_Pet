"use client";

import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";

/**
 * Поле inline-переименования с подтверждением по Enter/blur и отменой по Escape.
 */

interface Props {
  value: string; // Текущее название
  className?: string; // Дополнительные классы поля ввода
  onCommit: (nextValue: string) => void; // Сохранить новое значение
  onCancel: () => void; // Отменить редактирование
}

export function InlineRenameInput({ value, className, onCommit, onCancel }: Props) {
  const [draft, setDraft] = useState(value); // Локальный черновик названия

  useEffect(() => {
    setDraft(value);
  }, [value]);

  return (
    <input
      type="text"
      value={draft}
      autoFocus
      onChange={(e) => setDraft(e.target.value)}
      onBlur={() => onCommit(draft)}
      onKeyDown={(e) => {
        if (e.key === "Enter") onCommit(draft);
        if (e.key === "Escape") {
          setDraft(value);
          onCancel();
        }
      }}
      onMouseDown={(e) => e.stopPropagation()}
      className={cn(
        "bg-popover text-foreground border border-border rounded-[var(--radius-xs)] px-1.5 py-0.5 outline-none",
        className,
      )}
    />
  );
}