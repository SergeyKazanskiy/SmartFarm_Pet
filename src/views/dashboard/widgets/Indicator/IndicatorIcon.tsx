import React, { memo } from "react";
import { IndicatorSize } from "./indicator-types";

interface IndicatorIconProps {
  icon: React.ReactNode;
  color?: string;
  size?: number;
  sizePreset: IndicatorSize;
}

const defaultSizes: Record<IndicatorSize, number> = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 40,
};

export const IndicatorIcon = memo(function IndicatorIcon({
  icon: IconComponent,
  color,
  size,
  sizePreset,
}: IndicatorIconProps) {
  const finalSize = size || defaultSizes[sizePreset];

  if (!IconComponent) return null;

  return (
    <div
      className="inline-flex items-center justify-center transition-colors duration-300"
      style={{ color, fontSize: finalSize }}
      aria-hidden="true"
    >
      {typeof IconComponent === "function" || (typeof IconComponent === "object" && "render" in (IconComponent as object)) ? (
        // @ts-ignore
        <IconComponent size={finalSize} style={{ width: finalSize, height: finalSize }} />
      ) : (
        IconComponent
      )}
    </div>
  );
});