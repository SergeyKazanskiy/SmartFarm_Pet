"use client";

// View левой колонки: Viewer InstallWorkspace.

import type { DesignAsset } from "../types";
import { Viewer } from "../widgets/Viewer";

interface Props {
  asset: DesignAsset;
}

export function ViewerView({ asset }: Props) {
  return (
    <div className="h-full bg-background">
      <Viewer asset={asset} />
    </div>
  );
}