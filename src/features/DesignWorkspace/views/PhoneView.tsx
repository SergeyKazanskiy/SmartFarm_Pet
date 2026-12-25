"use client";

// View средней/нижней части левой колонки: контейнер-обёртка + Phone.

import type { RoleTask, DesignAsset } from "../types";
import { Phone } from "../widgets/Phone";

interface Props {
  role?: RoleTask;
  onSave?: (asset: DesignAsset) => void;
}

export function PhoneView({ role, onSave }: Props) {
  return (
    <div className="flex-1 min-h-0 flex">
      <Phone role={role} onSave={onSave} />
    </div>
  );
}