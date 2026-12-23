"use client";

// Обёртка над useTranslations для фичи «Макросы».

import { useTranslations } from "./useTranslations";

export const useMacrosLabels = () => {
  const { str } = useTranslations();

  return {
    title: str("macros.title") ?? "Макросы",
    run: str("macros.run") ?? "Выполнить",
    typeLabel: str("macros.typeLabel") ?? "type:",
    typeEmpty: str("macros.typeEmpty") ?? "—",
    loopForEach: str("macros.loopForEach") ?? "для каждого",
    loopDefaultTarget: str("macros.loopDefaultTarget") ?? "привода",
    indentRight: str("macros.indentRight") ?? "Вложить в цикл",
    indentLeft: str("macros.indentLeft") ?? "Вынести из цикла",
    toggleTypePanelOpen: str("macros.toggleTypePanelOpen") ?? "Открыть панель type",
    toggleTypePanelClose: str("macros.toggleTypePanelClose") ?? "Скрыть панель type",
    collapse: str("macros.collapse") ?? "Свернуть макрос",
    expand: str("macros.expand") ?? "Развернуть макрос",
    emptyList: str("macros.emptyList") ?? "Список макросов пуст",
    emptyPicker: str("macros.emptyPicker") ?? "Нет доступных учебников",

    menuOpen: str("book.menu.open") ?? "Открыть",
    menuEdit: str("book.menu.edit") ?? "Редактировать",
    menuMove: str("book.menu.move") ?? "Переместить",
    menuReplace: str("book.menu.replace") ?? "Заменить",
    menuDelete: str("book.menu.delete") ?? "Удалить",
    ariaAdd: str("book.ariaAdd") ?? "Добавить учебник",
    ariaMenu: str("book.ariaMenu") ?? "Меню учебника",
    ariaMoving: str("book.ariaMoving") ?? "Перемещение учебника. Нажмите для отмены",

    pickerAdd: str("picker.add") ?? "Добавить",
    pickerReplace: str("picker.replace") ?? "Заменить",
    pickerClose: str("picker.close") ?? "Закрыть",
    pickerPropertiesTitle: str("picker.propertiesTitle") ?? "Свойства учебника",
    pickerCode: str("picker.code") ?? "Код",
    pickerCreatedAt: str("picker.createdAt") ?? "Дата",
    pickerTypeDependency: str("picker.typeDependency") ?? "Зависимость type",
    pickerTypeAny: str("picker.typeAny") ?? "Без ограничений (любой type)",
    pickerDescription: str("picker.description") ?? "Описание",

    confirmDeleteTitle: str("confirm.deleteTitle") ?? "Удалить учебник?",
    confirmDeleteDescription: str("confirm.deleteDescription") ?? "Учебник будет удалён из макроса.",
    confirmConfirm: str("confirm.confirm") ?? "Удалить",
    confirmCancel: str("confirm.cancel") ?? "Отмена",
  };
};