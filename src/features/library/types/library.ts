// Типы данных фичи «Библиотека»: книга, полка, шкаф.

// Ключи предустановленных названий полок (локализуются через locales фичи)
export type ShelfTitleKey =
  | "manuals"      // Методички
  | "textbooks"    // Учебники
  | "references"   // Справочники
  | "templates"    // Шаблоны
  | "catalogs";    // Каталоги

// Порядок для рендера dropdown выбора названия полки
export const SHELF_TITLE_ORDER: ShelfTitleKey[] = [
  "manuals",
  "textbooks",
  "references",
  "templates",
  "catalogs",
];

// Ключи дисциплин для названий шкафов (локализуются через locales фичи)
export type DisciplineKey =
  | "electric"          // Электрика
  | "plumbing"          // Сантехника
  | "ventilation"       // Вентиляция
  | "heating"           // Отопление
  | "airConditioning"   // Кондиционирование
  | "lowVoltage"        // Слаботочные системы
  | "fireSafety"        // Пожарная безопасность
  | "structures"        // Строительные конструкции
  | "finishing"         // Отделочные работы
  | "roofing"           // Кровля
  | "facades"           // Фасады
  | "landscaping";      // Благоустройство

// Порядок для рендера dropdown выбора дисциплины шкафа
export const DISCIPLINE_ORDER: DisciplineKey[] = [
  "electric",
  "plumbing",
  "ventilation",
  "heating",
  "airConditioning",
  "lowVoltage",
  "fireSafety",
  "structures",
  "finishing",
  "roofing",
  "facades",
  "landscaping",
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
  titleKey: DisciplineKey; // Ключ локализации названия (дисциплина)
  shelves: ShelfData[];    // Полки шкафа
}