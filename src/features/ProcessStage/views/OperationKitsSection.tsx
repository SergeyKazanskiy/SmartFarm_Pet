"use client";

import type { ToolKitCatalogItem } from "../types/models";
import { SectionLabel } from "../components/SectionLabel";
import { useTranslations } from "../hooks/useTranslations";

/**
 * Секция «Инструменты»: один комплект или ничего.
 */

interface Props {
  kitId: string | null;                 // kit_id операции
  kits: ToolKitCatalogItem[];           // Каталог комплектов
}

export function OperationKitsSection({ kitId, kits }: Props) {
  const { str } = useTranslations();
  if (!kitId) return null;
  const kit = kits.find((k) => k.kitId === kitId);
  return (
    <div className="flex flex-col gap-xs">
      <SectionLabel>{str("phone.kits")}</SectionLabel>
      <div className="text-xs leading-snug">{kit?.name ?? kitId}</div>
    </div>
  );
}