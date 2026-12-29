/**
 * Вспомогательные типы для UI-состояния и меню ModelDesigner.
 */

export type DesignerMode = "edit" | "view"; // Режим работы конструктора

export type MenuKind = "group" | "table"; // Тип открытого popup-меню

export interface MenuAnchor {
  x: number; // Координата X (fixed)
  y: number; // Координата Y (fixed)
}

export interface MenuTarget {
  kind: MenuKind; // Группа или таблица
  id: string; // ID группы или таблицы
}

export type SelectionTarget =
  | { kind: "table"; tableId: string } // Выбрана сама таблица (клик по шапке)
  | { kind: "field"; tableId: string; fieldId: string } // Выбрано конкретное поле таблицы
  | null; // Ничего не выбрано

export type RenameTarget = {
  kind: MenuKind; // Переименовываем группу или таблицу
  id: string; // ID переименовываемого элемента
} | null; // Режим переименования не активен

export interface ClipboardItem {
  tableId: string; // ID вырезанной таблицы для вставки как дочерней
}