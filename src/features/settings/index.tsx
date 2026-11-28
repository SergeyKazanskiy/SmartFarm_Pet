"use client";

import { useTranslations } from "./locales/useTranslations";
import { IconButton } from "@/components/icons/icon-button";
import { useUIStore } from "@/stores/useUIStore";
import { CollapsibleSection } from "./ui/CollapsibleSection";
import { ColorsSection } from "./sections/ColorsSection";
import { BackgroundSection } from "./sections/BackgroundSection";
import { MaterialsSection } from "./sections/MaterialsSection";
import { EffectsSection } from "./sections/EffectsSection";
import { UISection } from "./sections/UISection";
import { cn } from "@/utils/cn";

/*
SettingsPanel — компонент, который отображает панель настроек (popup справа). Пять сворачиваемых групп:
  1. Цвета         (существующая — ColorsSection)
  2. Материалы     (MaterialsSection)
  3. Эффекты       (EffectsSection)
  4. UI            (UISection)
  5. Фон           (существующая — BackgroundSection)
*/

interface SettingsPanelProps {
  onClose: () => void;
}

export function SettingsPanel({ onClose }: SettingsPanelProps) {
  const t = useTranslations();
  const resetAll = useUIStore((s) => s.resetAll);

  return (
    <div
      className={cn(
        "flex h-full w-[360px] flex-col",
        "bg-[var(--color-surface)] text-[var(--color-foreground)]",
        "border-l border-[var(--color-border)]",
      )}
    >
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-[var(--color-border)] px-4">
        <h2 className="text-sm font-[var(--font-weight-semibold)]">
          {t.settings.title}
        </h2>
        <div className="flex items-center gap-1">
          <IconButton name="undo"
            label={t.settings.actions.resetAll}
            size={16}
            buttonSize={32}
            onClick={resetAll}
          />
          <IconButton name="close"
            label={t.settings.actions.close}
            size={16}
            buttonSize={32}
            onClick={onClose}
          />
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {/* <CollapsibleSection title={t.settings.sections.colors}> */}
          <ColorsSection />
        {/* </CollapsibleSection> */}

        {/* <CollapsibleSection title={t.settings.sections.background} defaultOpen={false}> */}
          <BackgroundSection />
        {/* </CollapsibleSection> */}

        <MaterialsSection />
        <EffectsSection />
        <UISection />
      </div>
    </div>
  );
}