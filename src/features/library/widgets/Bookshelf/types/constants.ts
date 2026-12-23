// Константы и классы виджета «Книжный шкаф».

// Фоны (можно переопределить через CSS-переменные на корне страницы)
export const SHELF_BG_IMAGE =
  "var(--library-shelf-bg, url('/library/shelf.png'))";                 // Фон полки
export const SHELF_HEADER_BG_IMAGE =
  "var(--library-shelf-header-bg, url('/library/shelf-header.png'))";   // Фон шапки полки

export const BOOKSHELF_HEADER_BG_IMAGE =
  "var(--library-bookshelf-header-bg, url('/library/bookshelf-header.png'))"; // Фон шапки шкафа
export const BOOKSHELF_HEADER_LABEL_IMAGE =
"var(--library-bookshelf-header-bg, url('/library/shelf-header.png'))"; // Фон названия шапки шкафа
 // "var(--library-bookshelf-header-bg, url('/library/greenTree.jpg'))"; // Фон названия шапки шкафа

// Классы
export const shelfHeaderClasses =
  "sticky top-0 z-10 flex items-center gap-1 px-2 py-1 min-h-[28px]";

export const shelfBodyClasses =
  "flex flex-wrap items-end gap-2 px-4 py-2";

export const bookshelfBadgeClasses =
  "inline-flex items-center justify-center px-4 py-1 rounded-[var(--radius-md)] text-xs";