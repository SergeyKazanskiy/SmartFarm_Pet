"use client";

// Обёртка над useTranslations: возвращает только нужные строкам фичи.

import { useTranslations } from "./useTranslations";
import {
  SHELF_TITLE_ORDER,
  DISCIPLINE_ORDER,
  type ShelfTitleKey,
  type DisciplineKey,
} from "../types";

export const useLibraryLabels = () => {
  const { str } = useTranslations();

  const shelfTitles = SHELF_TITLE_ORDER.reduce<Record<ShelfTitleKey, string>>(
    (acc, key) => {
      acc[key] = str(`shelf.titles.${key}`) ?? key;
      return acc;
    },
    {} as Record<ShelfTitleKey, string>,
  );

  const disciplineTitles = DISCIPLINE_ORDER.reduce<Record<DisciplineKey, string>>(
    (acc, key) => {
      acc[key] = str(`bookshelf.titles.${key}`) ?? key;
      return acc;
    },
    {} as Record<DisciplineKey, string>,
  );

  return {
    shelfTitles,
    disciplineTitles,
    shelfCollapse: str("shelf.collapse") ?? "Свернуть",
    shelfExpand: str("shelf.expand") ?? "Развернуть",
    shelfChooseTitle: str("shelf.chooseTitle") ?? "Название полки",

    bookMenuOpen: str("book.menu.open") ?? "Открыть",
    bookMenuEdit: str("book.menu.edit") ?? "Редактировать",
    bookMenuDuplicate: str("book.menu.duplicate") ?? "Дублировать",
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

    bookshelfNewShelfTitle: str("bookshelf.newShelfTitle") ?? "Новая полка",
  };
};