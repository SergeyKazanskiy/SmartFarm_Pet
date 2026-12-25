"use client";

// View верхней зоны (роли). В InstallWorkspace — в правой колонке.

import type { DesignAsset } from "../types";
import { ROLES_STRIP_HEIGHT_PX } from "../types";
import { RoleStrip } from "../widgets/RoleStrip";

interface Props {
  asset: DesignAsset;
}

export function RolesView({ asset }: Props) {
  return (
    <div
      style={{ height: ROLES_STRIP_HEIGHT_PX }}
      className="shrink-0 border-b border-border bg-surface"
    >
      <RoleStrip roles={asset.roles} />
    </div>
  );
}