"use client";

import type { EquipmentCatalogItem } from "../types/models";
import { SectionLabel } from "../components/SectionLabel";
import { useTranslations } from "../hooks/useTranslations";

/**
 * Секция «Оборудование»: одна позиция или ничего.
 */

interface Props {
  equipmentId: string | null;             // eq_id операции
  equipment: EquipmentCatalogItem[];      // Каталог оборудования
}

export function OperationEquipmentSection({ equipmentId, equipment }: Props) {
  const { str } = useTranslations();
  if (!equipmentId) return null;
  const eq = equipment.find((e) => e.eqId === equipmentId);
  return (
    <div className="flex flex-col gap-xs">
      <SectionLabel>{str("phone.equipment")}</SectionLabel>
      <div className="text-xs leading-snug">{eq?.name ?? equipmentId}</div>
    </div>
  );
}