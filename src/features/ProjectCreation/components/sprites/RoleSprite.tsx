"use client";

import type { MouseEvent } from "react";
import { cn } from "@/utils/cn";
import type { OriginRect, RoleId } from "../../types/types";
import { RoleIcon } from "../icons";

/**
 * Спрайт роли участника процесса (переход на уровень 2 при клике).
 */

interface Props {
  roleId: RoleId; // Идентификатор роли
  title: string; // Название роли
  disabled?: boolean; // Блокировка во время перехода
  onSelect: (roleId: RoleId, origin: OriginRect) => void; // Переход на уровень 2
  className?: string; // Дополнительные классы
}

export function RoleSprite({ roleId, title, disabled = false, onSelect, className }: Props) {
  const isCurator = roleId === "curator";

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onSelect(roleId, { left: r.left, top: r.top, width: r.width, height: r.height });
  };

  return (
    <button
      type="button"
      data-interactive
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "w-[163px] h-[194px] p-4 rounded-[var(--radius-xl)] border backdrop-blur-md",
        "bg-surface/75 text-foreground shadow-[var(--shadow-sm)]",
        "flex flex-col items-center justify-center gap-md cursor-pointer",
        "duration-fast ease-[var(--ease-in-out-soft)] hover:bg-surface/90 hover:border-primary/50",
        isCurator ? "border-indicator-info/45" : "border-border/60",
        className,
      )}
    >
      {/* Иконка */}
      <RoleIcon id={roleId} className={cn("w-16 h-16", isCurator ? "text-indicator-info" : "text-primary")} />

      {/* Название */}
      <span className="text-lg font-[var(--font-weight-medium)]">{title}</span>
    </button>
  );
}