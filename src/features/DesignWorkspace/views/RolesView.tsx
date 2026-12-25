"use client";

// View верхней зоны левой колонки: ряд ролей (120px).
// Подключается к asset через props (оркестратор передаёт объект).

import type { DesignAsset } from "../types";
import { ROLES_STRIP_HEIGHT_PX } from "../types";
import { RoleStrip } from "../widgets/RoleStrip";
import { cn } from "@/utils/cn";

/**
 * Верхняя зона левой колонки — горизонтальный ряд ролей.
 */

interface Props {
  asset: DesignAsset;  // Объект проектирования
}

export function RolesView({ asset }: Props) {
  return (
    <div
      style={{ height: ROLES_STRIP_HEIGHT_PX }}
      className={cn("shrink-0 border-b border-border bg-surface")}
    >
      <RoleStrip roles={asset.roles} />
    </div>
  );
}