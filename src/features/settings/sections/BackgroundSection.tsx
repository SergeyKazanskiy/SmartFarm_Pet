"use client";

import { useTranslations } from "../locales/useTranslations";
import { IconButton } from "@/components/icons/icon-button";
import { useUIStore } from "@/stores/useUIStore";
import { EFFECT_SLOTS, EFFECTS, type EffectId } from "@/types/effects";
import { CollapsibleSection } from "../ui/CollapsibleSection";
import { tByPath } from "../helpers";
import { cn } from "@/utils/cn";

/*
EffectsSection — компонент, который отображает секцию настроек эффектов.
*/

export function BackgroundSection() {
  const t = useTranslations();
  const effects = useUIStore((s) => s.effects);
  const setEffect = useUIStore((s) => s.setEffect);

  const isModified = EFFECT_SLOTS.some((slot) => effects[slot.id] !== "none");

  return (
    <CollapsibleSection
      title={t.settings.sections.effects}
      actions={
        isModified ? (
          <IconButton
            name="undo"
            label={t.settings.actions.resetSection}
            size={14}
            buttonSize={28}
            onClick={() => {
              for (const slot of EFFECT_SLOTS) setEffect(slot.id, "none");
            }}
          />
        ) : null
      }
    >
      <div className="flex flex-col gap-3">
        {EFFECT_SLOTS.map((slot) => {
          const available = EFFECTS.filter((e) => e.slots.includes(slot.id));
          const selectedId = effects[slot.id];

          return (
            <div key={slot.id} className="flex flex-col gap-1.5">
              <span className="text-xs text-[var(--color-muted-foreground)]">
                {tByPath(t as unknown as Record<string, unknown>, slot.labelKey)}
              </span>
              <div className="flex flex-wrap gap-1">
                {available.map((effect) => (
                  <button
                    key={effect.id}
                    type="button"
                    onClick={() => setEffect(slot.id, effect.id as EffectId)}
                    className={cn(
                      "rounded-[var(--radius-sm)] px-2 py-1 text-xs transition-colors",
                      selectedId === effect.id
                        ? "bg-[var(--color-primary)] text-[var(--color-primary-foreground)]"
                        : "text-[var(--color-foreground)] hover:bg-[var(--color-muted)]",
                    )}
                  >
                    {tByPath(t as unknown as Record<string, unknown>, effect.labelKey)}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </CollapsibleSection>
  );
}