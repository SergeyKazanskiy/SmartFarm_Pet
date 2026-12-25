"use client";

// Публичный API и оркестратор (машина состояний) фичи «Макросы»:
// отвечает за загрузку данных, композицию View, реакции на useMacrosState
// и модальные/контекстные оверлеи.

import { useEffect } from "react";
import type { MacrosProps } from "./types";
import { PAGE_HEADER_HEIGHT_PX, PICKER_DRAWER_WIDTH_PX } from "./types";
import { useMacrosData } from "./stores/useMacrosData";
import { useMacrosState } from "./stores/useMacrosState";
import { mockMacrosData, mockPickerCatalog } from "./tests/mockData";
import { MacrosListView } from "./views/MacrosListView";
import { PickerView } from "./views/PickerView";
import { ConfirmDeleteView } from "./views/ConfirmDeleteView";
import { MacroMenu } from "./components/MacroMenu";
import { cn } from "@/utils/cn";

export { useMacrosData } from "./stores/useMacrosData";
export { useMacrosState } from "./stores/useMacrosState";
export type {
  MacrosProps,
  MacroShelfData,
  MacroBookData,
  MacroKind,
  MacroIndent,
  PickerCatalogData,
  MacroBookTarget,
} from "./types";

export function Macros(props: MacrosProps) {
  const { label, className, macros, catalog, selectedMacroId, selectedBookId, isActive = true, onMacroSelect, onBookSelect, onRunMacro, onIndentChange, onTypePanelToggle, onCollapseToggle, onAddBook, onReplaceBook, onRemoveBook, onTypeSlotClick } = props;

  const menuTarget = useMacrosState((s) => s.menuTarget);
  const closeMenu = useMacrosState((s) => s.closeMenu);
  const picker = useMacrosState((s) => s.picker);
  const confirmTarget = useMacrosState((s) => s.confirmTarget);
  const closeConfirm = useMacrosState((s) => s.closeConfirm);

  const isPickerOpen = Boolean(picker);

  // Первичная загрузка моков (в будущем — fetch / server action)
  useEffect(() => {
    if (!macros && !useMacrosData.getState()._initialized) {
      useMacrosData.getState()._loadInitial(mockMacrosData, mockPickerCatalog);
    }
  }, [macros]);

  // Машина состояний меню: клик вне меню закрывает его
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
      {/* Основная область: список макросов */}
      <div className="flex-1 min-w-0 h-full">
        <MacrosListView
          label={label}
          macros={macros}
          selectedMacroId={selectedMacroId}
          selectedBookId={selectedBookId}
          onMacroSelect={onMacroSelect}
          onBookSelect={onBookSelect}
          onRunMacro={onRunMacro}
          onIndentChange={onIndentChange}
          onTypePanelToggle={onTypePanelToggle}
          onCollapseToggle={onCollapseToggle}
          onTypeSlotClick={onTypeSlotClick}
        />
      </div>

      {/* Выезжающий шкаф-пикер (состояние управляется через useMacrosState.picker) */}
      <div
        style={{
          width: isPickerOpen ? PICKER_DRAWER_WIDTH_PX : 0,
          transition: "width var(--duration-normal) var(--ease-in-out-soft)",
        }}
        className="shrink-0 h-full overflow-hidden"
      >
        <div style={{ width: PICKER_DRAWER_WIDTH_PX }} className="h-full">
          <PickerView
            catalog={catalog}
            onAddBook={onAddBook}
            onReplaceBook={onReplaceBook}
          />
        </div>
      </div>

      {/* Контекстное меню книги */}
      <MacroMenu onBookOpen={onBookSelect} />

      {/* Модальное подтверждение удаления */}
      {confirmTarget?.bookId && (
        <ConfirmDeleteView
          target={confirmTarget}
          onRemoveBook={onRemoveBook}
          onDone={closeConfirm}
        />
      )}
    </div>
  );
}

export default Macros;