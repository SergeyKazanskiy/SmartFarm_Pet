"use client";

import { Icon } from "@/components/icons/icon";
import type { IconName } from "@/components/icons/icon-paths";

/*
  HeaderIconButton — круглая иконка-кнопка для шапки.
  Визуал — .app-header-icon (style.css).
*/

interface HeaderIconButtonProps {
  name: IconName;
  label: string; // a11y + title
  onClick?: () => void;
}

export function HeaderIconButton({ name, label, onClick }: HeaderIconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="app-header-icon"
    >
      <Icon name={name} size={15} strokeWidth={1.6} />
    </button>
  );
}