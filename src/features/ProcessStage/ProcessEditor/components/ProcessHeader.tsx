"use client";

import { useState } from "react";
import { useProcessEditorData } from "../stores/useProcessEditorData";
import { useProcessEditorState } from "../stores/useProcessEditorState";
import { createTask, save } from "../stores/actions";
import { PlusIcon, SaveIcon } from "../../ProcessShared/components/icons";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { SavePopup } from "./SavePopup";
import { cn } from "@/utils/cn";

/**
 * Шапка фичи: название и версия процесса + кнопки «+ Задача» и «Сохранить».
 * Справа под кнопкой «Сохранить» — попап со статусом и ошибками валидации.
 */

interface Props {
  className?: string; // Доп. классы
}

export function ProcessHeader({ className }: Props) {
  const { str } = useTranslations();
  const template = useProcessEditorData((s) => s.template);
  const saveStatus = useProcessEditorState((s) => s.saveStatus);
  const validationErrors = useProcessEditorState((s) => s.validationErrors);
  const [popupOpen, setPopupOpen] = useState(false);

  const isSaving = saveStatus === "saving";

  const handleSave = async () => {
    setPopupOpen(true);
    await save();
  };

  const saveLabel = (() => {
    if (saveStatus === "saving") return str("editor.header.saving");
    if (saveStatus === "saved" && validationErrors.length === 0) return str("editor.header.saved");
    if (saveStatus === "error") return str("editor.header.error");
    return str("editor.header.save");
  })();

  const saveDisabled = isSaving;

  return (
    <header
      className={cn(
        "flex items-center justify-between px-4 py-2 border-b border-border bg-surface",
        className,
      )}
    >
      {/* Левая часть — название процесса и версия */}
      <div className="flex items-baseline gap-md min-w-0">
        <h1 className="text-base font-[var(--font-weight-semibold)] truncate">
          {template.meta.name || str("editor.header.untitled")}
        </h1>
        <span className="text-xs text-muted-foreground shrink-0">
          {str("editor.header.version")}{template.meta.version}
        </span>
      </div>

      {/* Правая часть — кнопки */}
      <div className="flex items-center gap-sm relative">
        <button
          type="button"
          onClick={createTask}
          className={cn(
            "flex items-center gap-xs px-3 py-1.5 rounded-[var(--radius-sm)]",
            "border border-border bg-background text-foreground text-xs",
            "hover:border-primary transition-colors",
          )}
        >
          <PlusIcon className="w-[1em] h-[1em]" />
          <span>{str("editor.header.addTask")}</span>
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={handleSave}
            disabled={saveDisabled}
            className={cn(
              "flex items-center gap-xs px-3 py-1.5 rounded-[var(--radius-sm)]",
              "border border-primary bg-primary text-primary-foreground text-xs",
              "hover:opacity-90 transition-opacity",
              saveDisabled && "opacity-60 cursor-not-allowed",
            )}
          >
            <SaveIcon className="w-[1em] h-[1em]" />
            <span>{saveLabel}</span>
          </button>
          <SavePopup open={popupOpen} />
        </div>
      </div>
    </header>
  );
}