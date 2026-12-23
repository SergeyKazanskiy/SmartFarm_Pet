// Константы и классы фичи «Макросы».

export const PAGE_HEADER_HEIGHT_PX = 64; // Высота внешнего header страницы
export const MACRO_INDENT_WIDTH_PX = 60; // Ширина колонки сдвига вложенности
export const MACRO_TYPE_PANEL_HEIGHT_PX = 44; // Компактная высота выдвижной панели type:
export const MACRO_BOOK_WIDTH_PX = 96; // Ширина книги и TypePlaceholder
export const PICKER_DRAWER_WIDTH_PX = 420; // Ширина выезжающего шкафа-пикера справа

// Фоны в духе фичи Library (переопределяются CSS-переменными на корне страницы)
export const MACRO_SHELF_BG_IMAGE =
  "var(--library-shelf-bg, url('/library/shelf.png'))"; // Фон полки макроса
export const MACRO_HEADER_BG_IMAGE =
  "var(--library-shelf-header-bg, url('/library/shelf-header.png'))"; // Фон шапки макроса
export const PICKER_HEADER_BG_IMAGE =
  "var(--library-bookshelf-header-bg, url('/library/bookshelf-header.png'))"; // Фон шапки пикера

export const MACRO_COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
  "var(--color-chart-6)",
];

export const macroHeaderClasses =
  "sticky top-0 z-10 flex items-center justify-between gap-2 px-3 py-1 min-h-[30px] border-b border-border";

export const macroBodyClasses =
  "flex flex-nowrap items-end gap-2 px-3 py-1.5 min-h-[136px] overflow-x-auto";