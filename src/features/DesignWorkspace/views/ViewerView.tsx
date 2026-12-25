"use client";

// View правой колонки: обёртка виджета Viewer.

import type { DesignAsset } from "../types";
import { Viewer } from "../widgets/Viewer";

/**
 * Правая колонка (план): Viewer целиком.
 */

interface Props {
  asset: DesignAsset; // Объект проектирования
}

export function ViewerView({ asset }: Props) {
  return (
    <div className="h-full bg-background">
      <Viewer asset={asset} />
    </div>
  );
}