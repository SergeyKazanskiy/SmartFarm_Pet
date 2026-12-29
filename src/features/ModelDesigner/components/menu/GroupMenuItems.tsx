"use client";

import { useModelDesignerState } from "../../stores/useModelDesignerState";
import { createGroupBelow, deleteGroup } from "../../stores/actions";
import { useTranslations } from "../../hooks/useTranslations";
import { MENU_ITEM_CLASS, MENU_ITEM_DANGER_CLASS } from "../../types/constants";

/**
 * Пункты popup-меню для групповой ноды: «Переименовать», «Создать», «Удалить».
 */

interface Props {
  groupId: string; // ID группы
}

export function GroupMenuItems({ groupId }: Props) {
  const { str } = useTranslations();
  const startRename = useModelDesignerState((s) => s.startRename);
  const closeMenu = useModelDesignerState((s) => s.closeMenu);

  return (
    <>
      <button
        type="button"
        role="menuitem"
        className={MENU_ITEM_CLASS}
        onClick={() => startRename({ kind: "group", id: groupId })}
      >
        {str("group.menu.rename")}
      </button>

      <button
        type="button"
        role="menuitem"
        className={MENU_ITEM_CLASS}
        onClick={() => {
          createGroupBelow(groupId, str("group.defaultTitle"), str("table.defaultTitle"));
          closeMenu();
        }}
      >
        {str("group.menu.create")}
      </button>

      <button
        type="button"
        role="menuitem"
        className={MENU_ITEM_DANGER_CLASS}
        onClick={() => {
          deleteGroup(groupId);
          closeMenu();
        }}
      >
        {str("group.menu.delete")}
      </button>
    </>
  );
}