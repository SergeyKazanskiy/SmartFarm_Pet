"use client";

import { useProcessEditorState } from "../stores/useProcessEditorState";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { CheckIcon, WarningIcon } from "../../ProcessShared/components/icons";
import { cn } from "@/utils/cn";

/**
 * Попап под кнопкой «Сохранить»:
 * показывает статус сохранения (saved / error) и список ошибок валидации.
 */

interface Props {
  open: boolean;      // Показывать ли попап
  className?: string; // Доп. классы
}

export function SavePopup({ open, className }: Props) {
  const { str } = useTranslations();
  const status = useProcessEditorState((s) => s.saveStatus);
  const errors = useProcessEditorState((s) => s.validationErrors);
  const fileName = useProcessEditorState((s) => s.lastFileName);

  if (!open) return null;

  return (
    <div
      className={cn(
        "absolute right-0 top-full mt-2 w-[320px] z-50",
        "bg-popover border border-border rounded-[var(--radius-md)] shadow-[var(--shadow-md)]",
        "p-3 flex flex-col gap-sm",
        className,
      )}
    >
      {/* Успех */}
      {status === "saved" && errors.length === 0 && (
        <div className="flex items-center gap-sm text-xs text-indicator-success">
          <CheckIcon className="w-[1em] h-[1em]" />
          <span>{str("editor.save.success")}</span>
          {fileName && <span className="text-muted-foreground">— {fileName}</span>}
        </div>
      )}

      {/* Ошибка (валидация) */}
      {status === "error" && errors.length > 0 && (
        <div className="flex flex-col gap-xs">
          <div className="flex items-center gap-sm text-xs text-indicator-danger">
            <WarningIcon className="w-[1em] h-[1em]" />
            <span>{str("editor.validation.title")}</span>
          </div>
          <ul className="flex flex-col gap-xs pl-4 list-disc">
            {errors.map((e, i) => (
              <li key={i} className="text-2xs text-muted-foreground">
                <span className="text-foreground">{e.path}:</span> {e.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Ошибка (сервер/сеть) */}
      {status === "error" && errors.length === 0 && (
        <div className="flex items-center gap-sm text-xs text-indicator-danger">
          <WarningIcon className="w-[1em] h-[1em]" />
          <span>{str("editor.save.error")}</span>
        </div>
      )}
    </div>
  );
}