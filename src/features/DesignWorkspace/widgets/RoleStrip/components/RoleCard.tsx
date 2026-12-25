"use client";

// Карточка роли: человечек (цвет по roleKey), название, чекбокс (done),
// три точки (меню, только в edit) — при hover карточки.

import type { RoleTask } from "../../../types";
import { ROLE_DEFS, DEFAULT_ROLE_COLOR } from "../../../types";
import { useDesignerLabels } from "../../../hooks/useDesignerLabels";
import { useDesignerState } from "../../../stores/useDesignerState";
import {
  handleSelectRole,
  handleOpenRoleMenu,
  handleToggleRoleDone,
} from "../../../stores/actions/designer.actions";
import { HumanIcon, DotsIcon, CheckIcon } from "../../../components/icons";
import { cn } from "@/utils/cn";

/**
 * Карточка роли в верхней зоне (80px × h-full).
 * - клик по карточке → выбрать роль;
 * - чекбокс (work) — переключить «работа выполнена»;
 * - три точки (edit) — открыть меню роли.
 */

interface Props {
  role: RoleTask;       // Роль-задача
  isSelected: boolean;  // Выбрана ли
}

export function RoleCard({ role, isSelected }: Props) {
  const labels = useDesignerLabels();
  const mode = useDesignerState((s) => s.mode);

  const roleDef = ROLE_DEFS.find((d) => d.key === role.roleKey);
  const color = roleDef?.color ?? DEFAULT_ROLE_COLOR;

  const canManageRoles = mode === "edit"; // точки → меню
  const canToggleDone = mode === "work";  // чекбокс кликабелен

  return (
    <div
      id={`role-card-${role.id}`}
      onClick={() => handleSelectRole(role.id)}
      className={cn(
        "group relative flex flex-col items-center justify-center gap-1",
        "w-[80px] h-full shrink-0 px-1 select-none cursor-pointer",
        "rounded-[var(--radius-md)] transition-colors duration-fast",
        isSelected ? "bg-accent/40" : "hover:bg-accent/20",
      )}
    >
      {/* Чекбокс (слева сверху) */}
      <button
        type="button"
        disabled={!canToggleDone}
        onClick={(e) => {
          e.stopPropagation();
          if (canToggleDone) handleToggleRoleDone(role.id);
        }}
        className={cn(
          "absolute top-1 left-1 w-4 h-4 flex items-center justify-center",
          "rounded-[var(--radius-xs)] border border-border",
          role.done ? "bg-primary text-primary-foreground" : "bg-transparent",
          !canToggleDone && "opacity-60",
        )}
        aria-label={labels.done}
      >
        {role.done && <CheckIcon className="w-3 h-3" />}
      </button>

      {/* Три точки (справа сверху, hover) — только в edit */}
      {canManageRoles && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            const rect = e.currentTarget.getBoundingClientRect();
            handleOpenRoleMenu(role.id, { x: rect.left, y: rect.bottom + 4 });
          }}
          className={cn(
            "absolute top-1 right-1 w-5 h-5 flex items-center justify-center",
            "rounded-[var(--radius-xs)] text-muted-foreground",
            "invisible group-hover:visible",
            "hover:bg-accent hover:text-foreground transition-colors duration-fast",
          )}
          aria-label={labels.roleMenu}
          data-interactive
        >
          <DotsIcon className="w-3.5 h-3.5" />
        </button>
      )}

      {/* Человечек */}
      <div style={{ color }} className="w-6 h-6 flex items-center justify-center">
        <HumanIcon className="w-6 h-6" />
      </div>

      {/* Название роли */}
      <span className="text-xs text-muted-foreground text-center leading-tight">
        {labels.roleLabel(role.roleKey)}
      </span>
    </div>
  );
}