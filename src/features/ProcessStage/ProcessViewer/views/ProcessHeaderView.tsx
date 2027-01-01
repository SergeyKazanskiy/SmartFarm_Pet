"use client";

import type { ProcessMeta, ProcessRuntime } from "../../ProcessShared/types/models";
import { useTranslations } from "../../ProcessShared/hooks/useTranslations";
import { IconButton } from "../components/IconButton";
import { ClipboardIcon } from "../../ProcessShared/components/icons";
import { formatDate } from "../../ProcessShared/utils/formatDate";
import { cn } from "@/utils/cn";

/**
 * Sticky-шапка процесса в одну строку.
 */

interface Props {
  meta: ProcessMeta;                // Метаданные процесса
  runtime: ProcessRuntime;          // Runtime-состояние процесса
  onExtraRequirements: () => void;  // Открыть stub «Доп. требования»
  className?: string;               // Доп. классы
}

export function ProcessHeaderView({ meta, runtime, onExtraRequirements, className }: Props) {
  const { str } = useTranslations();
  return (
    <header
      className={cn(
        "shrink-0 flex items-center gap-sm px-4 py-2",
        "bg-surface border-b border-border",
        className,
      )}
    >
      {/* Название + версия */}
      <h1 className="text-xl font-[var(--font-weight-semibold)] shrink-0">{meta.name}</h1>
      <span className="text-sm text-muted-foreground shrink-0">
        {str("header.version")}{meta.version}
      </span>

      {/* Разделитель */}
      <span className="text-sm text-muted-foreground shrink-0">·</span>

      {/* Даты, ответственный, прогресс */}
      <span className="text-sm text-muted-foreground shrink-0">
        {formatDate(runtime.plannedStart)} → {formatDate(runtime.plannedEnd)}
      </span>
      <span className="text-sm text-muted-foreground shrink-0">·</span>
      <span className="text-sm text-muted-foreground shrink-0">
        {runtime.responsibleEmployee.fullName}
      </span>
      <span className="text-sm text-muted-foreground shrink-0">·</span>
      <span className="text-base text-foreground font-[var(--font-weight-semibold)] shrink-0">
        {runtime.progressPct}%
      </span>

      {/* Кнопка */}
      <div className="ml-auto shrink-0">
        <IconButton
          icon={<ClipboardIcon />}
          label={str("header.extraRequirements")}
          onClick={onExtraRequirements}
        />
      </div>
    </header>
  );
}