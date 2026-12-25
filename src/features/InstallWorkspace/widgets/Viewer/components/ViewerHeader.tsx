"use client";

// Шапка Viewer: read-only label пути файла (без селектов).

import type { DesignAsset } from "../../../types";
import { useInstallLabels } from "../../../hooks/useInstallLabels";

interface Props {
  asset: DesignAsset;
}

export function ViewerHeader({ asset }: Props) {
  const labels = useInstallLabels();
  const file = asset.files[0];

  return (
    <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-surface">
      <span className="text-xs text-muted-foreground shrink-0">{labels.file}</span>
      <span className="text-xs text-foreground truncate">{file?.label ?? file?.path ?? "—"}</span>
    </div>
  );
}