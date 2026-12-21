"use client";

import { AlertTriangle, AlertOctagon, Info, CheckCircle2 } from "@/features/dashboard/components/icons";
import { AlertWidgetConfig } from "../types/dashboard";
import { useDashboardContext } from "../stores/DashboardContext";
import { cn } from "@/utils/cn";

/**
 * Карточка предупреждения: заголовок, подзаголовок, счётчик.
 * Клик открывает глобальную AlertModal по modalId.
 * Цвет — по severity.
 */

interface Props {
  config: AlertWidgetConfig;
}

// Цветовые классы для каждого уровня severity
const SEVERITY_STYLES = {
  info:    { border: "border-indicator-info/30",    bg: "bg-indicator-info/5",    text: "text-indicator-info",    Icon: Info },
  success: { border: "border-indicator-success/30", bg: "bg-indicator-success/5", text: "text-indicator-success", Icon: CheckCircle2 },
  warning: { border: "border-indicator-warning/30", bg: "bg-indicator-warning/5", text: "text-indicator-warning", Icon: AlertTriangle },
  danger:  { border: "border-indicator-danger/30",  bg: "bg-indicator-danger/5",  text: "text-indicator-danger",  Icon: AlertOctagon },
} as const;

export function AlertCard({ config }: Props) {
  const { openModal } = useDashboardContext();
  const style = SEVERITY_STYLES[config.severity] ?? SEVERITY_STYLES.info;
  const Icon = style.Icon;

  return (
    <button
      onClick={() => openModal(config.modalId)}
      className={cn(
        "w-full rounded-[var(--radius-lg)] border p-4 text-left transition-all duration-fast hover:opacity-90",
        style.border, style.bg,
      )}
    >
      {/* Заголовок: иконка + текст + счётчик */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2 min-w-0">
          <Icon className={cn("h-5 w-5 shrink-0 mt-0.5", style.text)} />
          <div className="min-w-0">
            {config.title && (
              <div className="font-[var(--font-weight-semibold)] text-foreground truncate">
                {config.title}
              </div>
            )}
            {config.subtitle && (
              <div className="text-xs text-muted-foreground truncate">{config.subtitle}</div>
            )}
          </div>
        </div>

        {/* Счётчик */}
        {config.count > 0 && (
          <span className={cn(
            "shrink-0 rounded-full px-2 py-0.5 text-xs font-[var(--font-weight-semibold)] tabular-nums",
            style.text, "bg-background/50",
          )}>
            {config.count}
          </span>
        )}
      </div>
    </button>
  );
}