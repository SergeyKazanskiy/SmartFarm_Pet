"use client";

import { useModelDesignerState } from "../stores/useModelDesignerState";
import { useTranslations } from "../hooks/useTranslations";
import { cn } from "@/utils/cn";

/**
 * Переключатель режимов «Редактирование» и «Просмотр» в шапке фичи.
 */

interface Props {
  className?: string; // Дополнительные классы панели
}

export function DesignerModeBar({ className }: Props) {
  const { str } = useTranslations();
  const mode = useModelDesignerState((s) => s.mode);
  const setMode = useModelDesignerState((s) => s.setMode);

  return (
    <div className={cn("flex items-center gap-sm", className)}>
      <button
        type="button"
        data-interactive
        onClick={() => setMode("edit")}
        className={cn(
          "raised-button px-3 py-1 text-xs rounded-[var(--radius-sm)] border border-border",
          mode === "edit" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground",
        )}
      >
        {str("modes.edit")}
      </button>
      <button
        type="button"
        data-interactive
        onClick={() => setMode("view")}
        className={cn(
          "raised-button px-3 py-1 text-xs rounded-[var(--radius-sm)] border border-border",
          mode === "view" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground",
        )}
      >
        {str("modes.view")}
      </button>
    </div>
  );
}