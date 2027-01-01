// features/ProcessStage/components/FormChecklistRow.tsx
"use client";

import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { CheckIcon } from "../../ProcessShared/components/icons";
import { cn } from "@/utils/cn";

/**
 * Строка чек-листа в модалке формы (read-only).
 */

interface Props {
  label: string;      // Текст пункта
  checked: boolean;   // Отмечен ли пункт
  required?: boolean; // Обязательный (звёздочка)
}

export function FormChecklistRow({ label, checked, required }: Props) {
  const { str } = useTranslations();
  return (
    <div className="flex items-center gap-sm text-sm">
      {/* Квадратик-галочка */}
      <span
        className={cn(
          "flex items-center justify-center w-4 h-4 rounded-[var(--radius-xs)] border border-border shrink-0",
          checked ? "bg-primary text-primary-foreground" : "bg-background text-transparent",
        )}
        aria-label={checked ? str("formModal.checked") : str("formModal.notChecked")}
      >
        <CheckIcon className="text-xs" />
      </span>
      <span className="flex-1">{label}</span>
      {required && <span className="text-indicator-danger text-xs">*</span>}
    </div>
  );
}