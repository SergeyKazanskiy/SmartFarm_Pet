"use client";

import { useModelDesignerState } from "../../stores/useModelDesignerState";
import { addLinkedTable, deleteTable, duplicateTable } from "../../stores/actions";
import { useTranslations } from "../../hooks/useTranslations";
import { MENU_ITEM_CLASS, MENU_ITEM_DANGER_CLASS } from "../../types/constants";

/**
 * Пункты popup-меню для таблицы: «Добавить», «Переименовать», «Дублировать», «Вырезать», «Удалить».
 */

interface Props {
  tableId: string; // ID таблицы
}

export function TableMenuItems({ tableId }: Props) {
  const { str } = useTranslations();
  const startRename = useModelDesignerState((s) => s.startRename);
  const setClipboard = useModelDesignerState((s) => s.setClipboard);
  const closeMenu = useModelDesignerState((s) => s.closeMenu);

  return (
    <>
      <button
        type="button"
        role="menuitem"
        className={MENU_ITEM_CLASS}
        onClick={() => {
          addLinkedTable(tableId, str("table.defaultTitle"));
          closeMenu();
        }}
      >
        {str("table.menu.add")}
      </button>

      <button
        type="button"
        role="menuitem"
        className={MENU_ITEM_CLASS}
        onClick={() => startRename({ kind: "table", id: tableId })}
      >
        {str("table.menu.rename")}
      </button>

      <button
        type="button"
        role="menuitem"
        className={MENU_ITEM_CLASS}
        onClick={() => {
          duplicateTable(tableId);
          closeMenu();
        }}
      >
        {str("table.menu.duplicate")}
      </button>

      <button
        type="button"
        role="menuitem"
        className={MENU_ITEM_CLASS}
        onClick={() => setClipboard({ tableId })}
      >
        {str("table.menu.cut")}
      </button>

      <button
        type="button"
        role="menuitem"
        className={MENU_ITEM_DANGER_CLASS}
        onClick={() => {
          deleteTable(tableId);
          closeMenu();
        }}
      >
        {str("table.menu.delete")}
      </button>
    </>
  );
}