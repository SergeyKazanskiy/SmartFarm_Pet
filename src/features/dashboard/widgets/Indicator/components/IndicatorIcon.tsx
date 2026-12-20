import { ReactNode } from "react";
import { IndicatorSize } from "../types";
import { iconDefaultSizes } from "../types";

/**
 * Иконка показателя. Масштабируется через --font-size-scale:
 * fontSize на контейнере, SVG внутри подхватывает через [&_svg]:w/h-[1em].
 */

interface Props {
  icon: ReactNode;
  color?: string;
  size?: number;
  sizePreset: IndicatorSize;
}

export function IndicatorIcon({ icon, color, size, sizePreset }: Props) {
  if (!icon) return null;
  const finalSize = size ?? iconDefaultSizes[sizePreset];

  return (
    <div
      className="inline-flex items-center justify-center transition-colors duration-ind-normal [&_svg]:w-[1em] [&_svg]:h-[1em]"
      style={{ color, fontSize: `calc(${finalSize}px * var(--font-size-scale,1))` }}
      aria-hidden="true"
    >
      {icon}
    </div>
  );
}