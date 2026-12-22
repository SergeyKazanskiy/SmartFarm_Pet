"use client";

// Обёртка над useTranslations: возвращает только нужные строкам фичи.

import { useTranslations } from "./useTranslations";
import { SHELF_TITLE_ORDER, type ShelfTitleKey } from "../types";

export const useLibraryLabels = () => {
  const { str } = useTranslations();

  const shelfTitles = SHELF_TITLE_ORDER.reduce<Record<ShelfTitleKey, string>>(
    (acc, key) => {
      acc[key] = str(`shelf.titles.${key}`) ?? key;
      return acc;
    },
    {} as Record<ShelfTitleKey, string>,
  );

  return {
    shelfTitles,
    shelfCollapse: str("shelf.collapse") ?? "Свернуть",
    shelfExpand: str("shelf.expand") ?? "Развернуть",
    shelfChooseTitle: str("shelf.chooseTitle") ?? "Название полки",

    bookMenuOpen: str("book.menu.open") ?? "Открыть",
    bookMenuEdit: str("book.menu.edit") ?? "Редактировать",
    bookMenuMove: str("book.menu.move") ?? "Переместить",
    bookMenuDelete: str("book.menu.delete") ?? "Удалить",
    bookConstructorCreate: str("book.constructor.titleCreate") ?? "Новая книга",
    bookConstructorView: str("book.constructor.titleView") ?? "Просмотр книги",
    bookConstructorEdit: str("book.constructor.titleEdit") ?? "Редактирование книги",
    bookConstructorStub: str("book.constructor.stub") ?? "Заглушка",
    bookConstructorSubmit: str("book.constructor.create") ?? "Создать",
    bookAriaAdd: str("book.ariaAdd") ?? "Добавить книгу",
    bookAriaMenu: str("book.ariaMenu") ?? "Меню книги",
    bookAriaMoving: str("book.ariaMoving") ?? "Перемещение книги",

    confirmDeleteTitle: str("confirm.deleteTitle") ?? "Удалить?",
    confirmDeleteDescription: str("confirm.deleteDescription") ?? "",
    confirmConfirm: str("confirm.confirm") ?? "Удалить",
    confirmCancel: str("confirm.cancel") ?? "Отмена",

    bookshelfDefaultTitle: str("bookshelf.defaultTitle") ?? "Шкаф",
    bookshelfNewShelfTitle: str("bookshelf.newShelfTitle") ?? "Новая полка",
  };
};