"use client";

import { cn } from "@/utils/cn";
import type { SlideTransitionConfig } from "../types/models";
import type { SlideTransitionKind } from "../types/types";
import { useTranslations } from "../hooks/useTranslations";

/**
 * Панель управления переходами и автоплеем на уровне 2.
 */

interface Props {
  config: SlideTransitionConfig; // Текущий конфиг перехода
  autoplayEnabled: boolean; // Состояние автоплея
  disabled?: boolean; // Блокировка во время анимации
  onToggleAutoplay: () => void; // Переключение паузы/автоплея
  onChangeTransition: (patch: Partial<SlideTransitionConfig>) => void; // Смена типа/длительности
}

const TRANSITION_KINDS: SlideTransitionKind[] = ["fade", "slide", "zoom"];

export function PlaybackControls({ config, autoplayEnabled, disabled = false, onToggleAutoplay, onChangeTransition }: Props) {
  const t = useTranslations();

  return (
    <div className="flex items-center gap-sm">
      {/* Тип перехода */}
      <div className="flex items-center rounded-[var(--radius-md)] border border-border bg-surface/70 p-0.5">
        {TRANSITION_KINDS.map((kind) => {
          const active = config.kind === kind;
          return (
            <button
              key={kind}
              type="button"
              data-interactive
              disabled={disabled}
              onClick={() => onChangeTransition({ kind })}
              className={cn(
                "px-2.5 py-1 rounded-[var(--radius-sm)] text-xs cursor-pointer",
                active
                  ? "bg-secondary text-secondary-foreground font-[var(--font-weight-medium)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.str(`transitions.${kind}`)}
            </button>
          );
        })}
      </div>

      {/* Длительность */}
      <select
        aria-label={t.str("transitions.duration")}
        disabled={disabled}
        value={config.durationMs}
        onChange={(e) => onChangeTransition({ durationMs: Number(e.target.value) })}
        className="h-[var(--spacing-control-xs)] px-2 rounded-[var(--radius-md)] border border-border bg-surface text-xs text-foreground cursor-pointer"
      >
        <option value={240}>240ms</option>
        <option value={360}>360ms</option>
        <option value={520}>520ms</option>
      </select>

      {/* Автоплей */}
      <button
        type="button"
        data-interactive
        disabled={disabled}
        onClick={onToggleAutoplay}
        className={cn(
          "raised-button h-[var(--spacing-control-xs)] px-3 rounded-[var(--radius-md)] border text-xs cursor-pointer",
          autoplayEnabled
            ? "border-indicator-success/60 bg-indicator-success/15 text-foreground"
            : "border-border bg-surface text-muted-foreground hover:text-foreground",
        )}
      >
        {autoplayEnabled ? t.str("labels.autoplayOff") : t.str("labels.autoplayOn")}
      </button>
    </div>
  );
}