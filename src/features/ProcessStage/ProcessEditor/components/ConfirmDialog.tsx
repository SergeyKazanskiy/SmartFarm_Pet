"use client";

import { CloseIcon } from "../../ProcessShared/components/icons";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { cn } from "@/utils/cn";

/**
 * Модальное окно подтверждения действия (локальное, без порталов).
 * Используется для подтверждения удаления задач/операций.
 */

interface Props {
  open: boolean;            // Показывать ли диалог
  title: string;            // Заголовок
  message: string;          // Текст сообщения
  confirmLabel?: string;    // Подпись кнопки подтверждения
  cancelLabel?: string;     // Подпись кнопки отмены
  onConfirm: () => void;    // Колбэк подтверждения
  onCancel: () => void;     // Колбэк отмены
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: Props) {
  const { str } = useTranslations();
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/60"
      onClick={onCancel}
    >
      <div
        className={cn(
          "w-[420px] max-w-[90vw] bg-surface border border-border rounded-[var(--radius-lg)]",
          "shadow-[var(--shadow-lg)] flex flex-col",
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Шапка */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h3 className="text-sm font-[var(--font-weight-semibold)]">{title}</h3>
          <button
            type="button"
            onClick={onCancel}
            className="p-1 rounded-[var(--radius-sm)] text-muted-foreground hover:text-foreground transition-colors"
            aria-label={str("editor.panel.close")}
          >
            <CloseIcon className="w-[1em] h-[1em] text-base" />
          </button>
        </div>

        {/* Тело */}
        <div className="px-4 py-3 text-xs text-foreground">{message}</div>

        {/* Подвал */}
        <div className="flex items-center justify-end gap-sm px-4 py-3 border-t border-border">
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-1.5 rounded-[var(--radius-sm)] border border-border bg-background text-foreground text-xs hover:border-primary transition-colors"
          >
            {cancelLabel ?? str("editor.confirm.cancel")}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-3 py-1.5 rounded-[var(--radius-sm)] border border-indicator-danger bg-indicator-danger text-background text-xs hover:opacity-90 transition-opacity"
          >
            {confirmLabel ?? str("editor.confirm.confirm")}
          </button>
        </div>
      </div>
    </div>
  );
}