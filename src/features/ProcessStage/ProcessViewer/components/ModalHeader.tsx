// features/ProcessStage/components/ModalHeader.tsx
"use client";

import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { CloseIcon } from "../../ProcessShared/components/icons";

/**
 * Заголовок модалки: title + кнопка-крестик.
 */

interface Props {
  title: string;    // Заголовок
  onClose: () => void; // Закрыть
}

export function ModalHeader({ title, onClose }: Props) {
  const { str } = useTranslations();
  return (
    <div className="flex items-center justify-between px-5 py-3 border-b border-border">
      <h2 className="text-lg font-[var(--font-weight-semibold)]">{title}</h2>
      <button
        type="button"
        onClick={onClose}
        data-interactive
        aria-label={str("formModal.close")}
        className="p-1 text-base rounded-[var(--radius-sm)] text-muted-foreground hover:text-foreground"
      >
        <CloseIcon />
      </button>
    </div>
  );
}