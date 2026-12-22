// Типы данных фичи «Библиотека»: книга, полка, шкаф.

// Ключи предустановленных названий полок (локализуются через locales фичи)
export type ShelfTitleKey =
  | "manuals"      // Методички
  | "textbooks"    // Учебники
  | "references"   // Справочники
  | "templates"    // Шаблоны
  | "catalogs";    // Каталоги

// Порядок для рендера dropdown выбора названия
export const SHELF_TITLE_ORDER: ShelfTitleKey[] = [
  "manuals",
  "textbooks",
  "references",
  "templates",
  "catalogs",
];

// Книга
export interface BookData {
  id: string;              // Уникальный идентификатор
  title: string;           // Название книги
  color: string;           // CSS-цвет обложки (var(--...) или hex)
  textColor?: string;      // CSS-цвет текста на обложке (опционально)
  createdAt: string;       // Дата создания (ISO)
}

// Полка
export interface ShelfData {
  id: string;              // Уникальный идентификатор
  titleKey: ShelfTitleKey; // Ключ локализации названия
  collapsed: boolean;      // Свёрнута ли полка
  books: BookData[];       // Книги на полке (в порядке добавления)
}

// Шкаф
export interface BookshelfData {
  id: string;              // Уникальный идентификатор
  title: string;           // Название шкафа (пользовательское)
  shelves: ShelfData[];    // Полки шкафа
}