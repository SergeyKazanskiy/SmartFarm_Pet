"use client";

import { useTranslations } from "../locales/useTranslations";
import { IconButton } from "@/components/icons/icon-button";
import { useUIStore } from "@/stores/useUIStore";
import { UI_SCALES, type UIScaleKey } from "@/types/ui-scales";
import { CollapsibleSection } from "../ui/CollapsibleSection";
import { TokenRow } from "../ui/TokenRow";
import { SliderControl } from "../ui/SliderControl";
import { tByPath } from "../helpers";

/*
UISection — компонент, который отображает секцию настроек пользовательского интерфейса.
*/

export function UISection() {
  const t = useTranslations();
  const scales = useUIStore((s) => s.scales);
  const setScale = useUIStore((s) => s.setScale);

  const modifiedCount = UI_SCALES.filter(
    (s) => Math.abs(scales[s.key] - s.defaultValue) > 0.001,
  ).length;

  return (
    <CollapsibleSection
      title={t.settings.sections.ui}
      actions={
        modifiedCount > 0 ? (
          <IconButton
            name="undo"
            label={t.settings.actions.resetSection}
            size={14}
            buttonSize={28}
            onClick={() => {
              for (const s of UI_SCALES) setScale(s.key, s.defaultValue);
            }}
          />
        ) : null
      }
    >
      {UI_SCALES.map((s) => {
        const value = scales[s.key as UIScaleKey];
        const isModified = Math.abs(value - s.defaultValue) > 0.001;
        return (
          <TokenRow
            key={s.key}
            label={tByPath(t as unknown as Record<string, unknown>, s.labelKey)}
            isModified={isModified}
            onReset={() => setScale(s.key, s.defaultValue)}
            resetLabel={t.settings.actions.reset}
            modifiedLabel={t.settings.controls.modified}
          >
            <SliderControl
              value={value}
              min={s.min}
              max={s.max}
              step={s.step}
              onChange={(v) => setScale(s.key, v)}
            />
          </TokenRow>
        );
      })}
    </CollapsibleSection>
  );
}