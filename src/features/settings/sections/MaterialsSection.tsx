"use client";

import { useTranslations } from "../locales/useTranslations";
import { IconButton } from "@/components/icons/icon-button";
import { useUIStore } from "@/stores/useUIStore";
import { MATERIAL_FAMILIES, MATERIALS, DEFAULT_MATERIAL_VARIANTS, type ContainerFamily, type MaterialId } from "@/types/materials";
import { CollapsibleSection } from "../ui/CollapsibleSection";
import { tByPath } from "../helpers";
import { cn } from "@/utils/cn";

/*
MaterialsSection — компонент, который отображает секцию настроек материалов.
Позволяет пользователю выбирать варианты материалов для каждой категории материалов.
*/

/** Превью одного материала. */
function MaterialPreview({ id, selected, onClick, label }: {
  id: MaterialId;
  selected: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-label={label}
      title={label}
      data-material={id}
      className={cn(
        "h-9 w-9 shrink-0 cursor-pointer rounded-[var(--radius-md)]",
        "border border-[var(--surface-border,var(--color-border))]",
        "shadow-[var(--surface-shadow,var(--shadow-sm))]",
        "bg-[var(--surface-bg,var(--color-surface))]",
        "transition-transform hover:scale-105",
        selected && "ring-2 ring-[var(--color-primary)] ring-offset-1",
      )}
    />
  );
}

export function MaterialsSection() {
  const t = useTranslations();
  const variants = useUIStore((s) => s.materialFamilyVariants);
  const setFamilyVariant = useUIStore((s) => s.setFamilyVariant);

  const isModified = MATERIAL_FAMILIES.some(
    (f) => variants[f.id] !== DEFAULT_MATERIAL_VARIANTS[f.id],
  );

  return (
    <CollapsibleSection
      title={t.settings.sections.materials}
      actions={
        isModified ? (
          <IconButton
            name="undo"
            label={t.settings.actions.resetSection}
            size={14}
            buttonSize={28}
            onClick={() => {
              for (const f of MATERIAL_FAMILIES) {
                setFamilyVariant(f.id, DEFAULT_MATERIAL_VARIANTS[f.id]);
              }
            }}
          />
        ) : null
      }
    >
      <div className="flex flex-col gap-3">
        {MATERIAL_FAMILIES.map((family) => {
          const options = MATERIALS.filter((m) => m.family === family.id);
          const selectedId = variants[family.id as ContainerFamily];

          return (
            <div key={family.id} className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-xs text-[var(--color-muted-foreground)]">
                <span>{tByPath(t as unknown as Record<string, unknown>, family.labelKey)}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {options.map((option) => (
                  <MaterialPreview
                    key={option.id}
                    id={option.id}
                    selected={option.id === selectedId}
                    onClick={() =>
                      setFamilyVariant(family.id as ContainerFamily, option.id)
                    }
                    label={tByPath(t as unknown as Record<string, unknown>, option.labelKey)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </CollapsibleSection>
  );
}