"use client";

import { useEffect } from "react";
import type { MacrosProps, PickerCatalogData } from "../types";
import { useMacrosData } from "../stores/useMacrosData";
import { useMacrosState } from "../stores/useMacrosState";
import { useMacrosLabels } from "../hooks/useMacrosLabels";
import { canIndentMacro } from "../utils";
import { toggleMacroIndent } from "../stores/actions/macros.actions";
import { PAGE_HEADER_HEIGHT_PX, PICKER_DRAWER_WIDTH_PX } from "../types";
import { MacroShelf } from "../widgets/MacroShelf";
import { MacroMenu } from "../components/MacroMenu";
import { PickerDrawer } from "../components/PickerDrawer";
import { cn } from "@/utils/cn";

/**
 * Композиция «Макросы»:
 * - высота уменьшена на PAGE_HEADER_HEIGHT_PX (64px);
 * - левая часть изначально на 100% ширины, сжимается при плавном выезде PickerDrawer.
 */

interface Props extends MacrosProps {
  catalog: PickerCatalogData; // Разрешённый каталог пикера
}

export function MacrosView({
  label,
  className,
  macros: externalMacros,
  catalog,
  selectedMacroId,
  selectedBookId,
  isActive = true,
  onMacroSelect,
  onBookSelect,
  onRunMacro,
  onIndentChange,
  onTypePanelToggle,
  onCollapseToggle,
  onAddBook,
  onReplaceBook,
  onRemoveBook,
  onMoveBook,
  onTypeSlotClick,
}: Props) {
  const labels = useMacrosLabels();
  const storeMacros = useMacrosData((s) => s.macros);
  const toggleCollapseStore = useMacrosData((s) => s.macro_toggleCollapse);
  const toggleTypePanelStore = useMacrosData((s) => s.macro_toggleTypePanel);

  const menuTarget = useMacrosState((s) => s.menuTarget);
  const closeMenu = useMacrosState((s) => s.closeMenu);
  const picker = useMacrosState((s) => s.picker);
  const confirmTarget = useMacrosState((s) => s.confirmTarget);
  const closeConfirm = useMacrosState((s) => s.closeConfirm);
  const removeBookStore = useMacrosData((s) => s.book_remove);

  const macros = externalMacros ?? storeMacros;
  const isPickerOpen = Boolean(picker);

  useEffect(() => {
    if (!menuTarget) return;
    const onDown = () => closeMenu();
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, [menuTarget, closeMenu]);

  return (
    <div
      data-active={isActive ? "true" : "false"}
      style={{ height: `calc(100dvh - ${PAGE_HEADER_HEIGHT_PX}px)` }}
      className={cn(
        "relative flex w-full min-h-0 overflow-hidden",
        "bg-background text-foreground",
        className,
      )}
    >
      {/* Левая часть: растянута на всю ширину, сжимается при появлении PickerDrawer */}
      <div className="flex-1 min-w-0 h-full overflow-y-auto p-3 flex flex-col gap-2.5">
        {label && (
          <div className="text-sm font-[var(--font-weight-semibold)] text-foreground my-1">
            {label}
          </div>
        )}

        {macros.length === 0 ? (
          <div className="text-sm text-muted-foreground">{labels.emptyList}</div>
        ) : (
          macros.map((macro, index) => (
            <MacroShelf
              key={macro.id}
              macro={macro}
              canIndentRight={canIndentMacro(macros, index)}
              isSelected={macro.id === selectedMacroId}
              selectedBookId={selectedBookId}
              onSelect={() => onMacroSelect?.(macro.id)}
              onBookSelect={onBookSelect}
              onRun={() => onRunMacro?.(macro.id)}
              onToggleIndent={() => toggleMacroIndent(macro.id, externalMacros, onIndentChange)}
              onToggleCollapse={() =>
                onCollapseToggle ? onCollapseToggle(macro.id) : toggleCollapseStore(macro.id)
              }
              onToggleTypePanel={() =>
                onTypePanelToggle
                  ? onTypePanelToggle(macro.id)
                  : toggleTypePanelStore(macro.id)
              }
              onTypeSlotClick={(bookId) => onTypeSlotClick?.(macro.id, bookId)}
            />
          ))
        )}
      </div>

      {/* Правая часть: плавно выезжает справа */}
      <div
        style={{
          width: isPickerOpen ? PICKER_DRAWER_WIDTH_PX : 0,
          transition: "width var(--duration-normal) var(--ease-in-out-soft)",
        }}
        className="shrink-0 h-full overflow-hidden"
      >
        <div style={{ width: PICKER_DRAWER_WIDTH_PX }} className="h-full">
          <PickerDrawer
            catalog={catalog}
            onAddBook={onAddBook}
            onReplaceBook={onReplaceBook}
          />
        </div>
      </div>

      {/* Контекстное меню книги (портал в body) */}
      <MacroMenu onBookOpen={onBookSelect} />

      {/* Подтверждение удаления книги */}
      {confirmTarget?.bookId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/70"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <div className="w-[340px] rounded-[var(--radius-md)] border border-border bg-popover text-popover-foreground shadow-[var(--shadow-lg)] p-4 flex flex-col gap-3">
            <div className="text-sm font-[var(--font-weight-semibold)]">
              {labels.confirmDeleteTitle}
            </div>
            <p className="text-xs text-muted-foreground">{labels.confirmDeleteDescription}</p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={closeConfirm}
                className="px-3 py-1.5 text-xs rounded-[var(--radius-sm)] border border-border bg-secondary text-secondary-foreground cursor-pointer"
              >
                {labels.confirmCancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirmTarget.bookId) {
                    if (onRemoveBook) onRemoveBook(confirmTarget.macroId, confirmTarget.bookId);
                    else removeBookStore(confirmTarget.macroId, confirmTarget.bookId);
                  }
                  closeConfirm();
                }}
                className="px-3 py-1.5 text-xs rounded-[var(--radius-sm)] bg-primary text-primary-foreground cursor-pointer"
              >
                {labels.confirmConfirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}