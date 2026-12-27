"use client";

import { useTranslations } from "../hooks/useTranslations";

/**
 * Заглушка 3D IFC Viewer на всю главную область 3-го уровня.
 */

interface Props {
  ifcUrl: string; // Mock-путь к IFC-файлу от сервера
  productTitle: string; // Название выбранного продукта
}

export function IfcViewerPlaceholder({ ifcUrl, productTitle }: Props) {
  const t = useTranslations();

  return (
    <div className="flex w-full h-full items-center justify-center p-6">
      <div className="flex flex-col items-center justify-center gap-3 w-full h-full rounded-[var(--radius-md)] border border-dashed border-primary-foreground/40 bg-black/15 text-primary-foreground">
        <div className="text-xl font-[var(--font-weight-semibold)]">
          {t.str("labels.ifcPlaceholderTitle")}
        </div>
        <p className="text-sm text-primary-foreground/80">
          {t.str("labels.ifcPlaceholderHint")}
        </p>
        <div className="mt-2 rounded-[var(--radius-sm)] border border-primary-foreground/25 px-3 py-1.5 text-xs font-mono text-primary-foreground/90">
          {t.str("labels.ifcSource")}: {ifcUrl} — {productTitle}
        </div>
      </div>
    </div>
  );
}