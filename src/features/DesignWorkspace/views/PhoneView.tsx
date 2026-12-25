"use client";

// View средней/нижней части левой колонки: контейнер-обёртка + Phone.

import type { RoleTask, DesignAsset } from "../types";
import { Phone } from "../widgets/Phone";
import { cn } from "@/utils/cn";

/**
 * Обёртка Phone в левой колонке (под рядом ролей).
 */

interface Props {
  role?: RoleTask;                        // Роль-задача
  onSave?: (asset: DesignAsset) => void;  // Колбэк сохранения
}

export function PhoneView({ role, onSave }: Props) {
  return (
    <div className={cn("flex-1 min-h-0 p-2 flex")}>
      <Phone role={role} onSave={onSave} />
    </div>
  );
}