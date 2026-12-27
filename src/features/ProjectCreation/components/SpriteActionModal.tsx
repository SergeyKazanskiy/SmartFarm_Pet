"use client";

import type { CSSProperties } from "react";
import { cn } from "@/utils/cn";
import type { OriginRect, SpriteModalActionId } from "../types/types";
import { useTranslations } from "../hooks/useTranslations";

/**
 * Заглушка модального окна для элементов уровня 1, не ведущих на уровень 2.
 */

interface Props {
  actionId: SpriteModalActionId | null; // Идентификатор выбранного элемента
  originRect: OriginRect | null; // Координаты кнопки для стартовой точки
  onClose: () => void; // Закрытие модального окна
}

function resolveActionLabelKey(actionId: SpriteModalActionId): string {
  if (actionId === "client") return "nodes.client";
  if (actionId === "solutions") return "nodes.solutionsTitle";
  if (actionId === "knowledge") return "nodes.knowledge";
  if (actionId === "project") return "nodes.digitalModel";
  if (actionId === "design" || actionId === "production" || actionId === "logistics" || actionId === "assembly" || actionId === "launch") {
    return `stages.${actionId}`;
  }
  if (actionId === "schemes" || actionId === "tables" || actionId === "drawings" || actionId === "dashboards" || actionId === "reports") {
    return `docs.${actionId}`;
  }
  return `ops.${actionId}`;
}

export function SpriteActionModal({ actionId, originRect, onClose }: Props) {
  const t = useTranslations();

  if (!actionId) return null;

  const modalStyle: CSSProperties = {
    "--pc-modal-origin-x": originRect ? `${originRect.left + originRect.width / 2}px` : "50%",
    "--pc-modal-origin-y": originRect ? `${originRect.top + originRect.height / 2}px` : "50%",
  } as CSSProperties;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pc-stub-modal-title"
      onClick={onClose}
      className={cn(
        "fixed inset-0 z-40 flex items-center justify-center p-6",
        "bg-background/65 backdrop-blur-sm overlay-fade-in",
      )}
    >
      {/* Карточка */}
      <div
        style={modalStyle}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "w-full max-w-[460px] p-6 rounded-[var(--radius-xl)]",
          "border border-border bg-popover text-foreground shadow-[var(--shadow-lg)]",
          "overlay-modal-in flex flex-col gap-md",
        )}
      >
        {/* Шапка */}
        <div className="flex items-start justify-between gap-md">
          <div>
            <p className="text-xs text-muted-foreground">{t.str("labels.modalStubTitle")}</p>
            <h3 id="pc-stub-modal-title" className="text-xl font-[var(--font-weight-semibold)] mt-1">
              {t.str(resolveActionLabelKey(actionId))}
            </h3>
          </div>
          <span className="px-2.5 py-1 rounded-[var(--radius-sm)] bg-surface border border-border text-xs text-muted-foreground">
            {actionId}
          </span>
        </div>

        {/* Тело */}
        <p className="text-sm text-muted-foreground leading-relaxed">
          {t.str("labels.modalStubBody")}
        </p>

        {/* Подвал */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            data-interactive
            onClick={onClose}
            className={cn(
              "raised-button h-[var(--spacing-control-md)] px-5",
              "rounded-[var(--radius-md)] border border-border bg-primary text-primary-foreground",
              "text-sm font-[var(--font-weight-medium)] cursor-pointer",
            )}
          >
            {t.str("labels.closeModal")}
          </button>
        </div>
      </div>
    </div>
  );
}