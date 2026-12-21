import { ReactNode } from "react";
import { IndicatorSize, IconPosition } from "../types";
import { IndicatorIcon } from "./IndicatorIcon";

/**
 * Шапка карточки: заголовок, подзаголовок, иконка справа.
 */

interface Props {
  title?: string;
  subtitle?: string;
  showTitle: boolean;
  showIcon: boolean;
  icon?: ReactNode;
  iconColor?: string;
  iconSize?: number;
  size: IndicatorSize;
  iconPosition: IconPosition;
}

export function IndicatorHeader({ title, subtitle, showTitle, showIcon, icon, iconColor, iconSize, size, iconPosition }: Props) {
  return (
    <div className="flex items-start justify-between gap-sm">
      {/* Левая колонка: заголовок и подзаголовок */}
      <div>
        {showTitle && title && (
          <h4 className="text-xs font-[var(--font-weight-medium)] uppercase tracking-wide text-muted-foreground">
            {title}
          </h4>
        )}
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>

      {/* Иконка справа */}
      {showIcon && icon && iconPosition === "right" && (
        <IndicatorIcon icon={icon} color={iconColor} size={iconSize} sizePreset={size} />
      )}
    </div>
  );
}