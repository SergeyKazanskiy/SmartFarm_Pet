"use client";

import { useModelDesignerData } from "../stores/useModelDesignerData";
import { useModelDesignerState } from "../stores/useModelDesignerState";
import { GroupSection } from "../components/GroupSection";
import { ContextMenu } from "../components/ContextMenu";
import { useTranslations } from "../hooks/useTranslations";
import { cn } from "@/utils/cn";

/**
 * Главная область конструктора: вертикальный список групп со скроллом без сжатия.
 */

interface Props {
  className?: string; // Дополнительные классы контейнера
}

export function CanvasView({ className }: Props) {
  const { str } = useTranslations();
  const groups = useModelDesignerData((s) => s.groups);
  const mode = useModelDesignerState((s) => s.mode);
  const clipboard = useModelDesignerState((s) => s.clipboard);
  const closeMenu = useModelDesignerState((s) => s.closeMenu);

  return (
    <div
      onClick={() => closeMenu()}
      className={cn(
        "relative flex-1 min-h-0 h-full overflow-auto bg-background p-4 flex flex-col gap-lg",
        className,
      )}
    >
      {/* Шапка */}
      {mode === "edit" && clipboard && (
        <div className="sticky top-0 z-20 shrink-0 self-start px-3 py-1.5 rounded-[var(--radius-md)] border border-border bg-popover text-xs text-foreground shadow-[var(--shadow-md)]">
          {str("common.cutBanner")}
        </div>
      )}

      {/* Тело */}
      {groups.map((group) => (
        <GroupSection key={group.id} group={group} />
      ))}

      {/* Подвал */}
      <ContextMenu />
    </div>
  );
}