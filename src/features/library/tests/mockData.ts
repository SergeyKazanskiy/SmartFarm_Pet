// Тестовые данные для библиотеки (пока нет API).
// Грузятся один раз в index.tsx через useLibraryData._loadInitial.

import type { BookshelfData, BookData, ShelfData, ShelfTitleKey, DisciplineKey } from "../types";

// Палитра обложек (те же цвета, что и в конструкторе книги)
const COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
  "var(--color-chart-6)",
];

// Хелпер: книга без id (id присваивается при сборке полки)
const mkBook = (title: string, idx: number, date: string): Omit<BookData, "id"> => ({
  title,
  color: COLORS[idx % COLORS.length],
  createdAt: date,
});

// Хелпер: полка с книгами
const mkShelf = (
  id: string,
  titleKey: ShelfTitleKey,
  books: Array<Omit<BookData, "id">> = [],
): ShelfData => ({
  id,
  titleKey,
  collapsed: false,
  books: books.map((b, i) => ({ ...b, id: `${id}_book_${i + 1}` })),
});

// Хелпер: шкаф с 3 полками
const mkBookshelf = (
  id: string,
  titleKey: DisciplineKey,
  booksPerShelf: Array<Array<Omit<BookData, "id">>>,
): BookshelfData => ({
  id,
  titleKey,
  shelves: [
    mkShelf(`${id}_shelf_1`, "manuals", booksPerShelf[0] ?? []),
    mkShelf(`${id}_shelf_2`, "textbooks", booksPerShelf[1] ?? []),
    mkShelf(`${id}_shelf_3`, "references", booksPerShelf[2] ?? []),
  ],
});

// Исходные данные: 3 шкафа, часть полок заполнена
export const mockLibraryData: BookshelfData[] = [
  mkBookshelf("bs_1", "electric", [
    [
      mkBook("ПУЭ 7", 0, "12.03.2024"),
      mkBook("Электротехника", 1, "05.06.2024"),
      mkBook("Кабельные линии", 2, "20.01.2024"),
    ],
    [
      mkBook("Осветительные сети", 3, "10.02.2024"),
    ],
    [],
  ]),
  mkBookshelf("bs_2", "plumbing", [
    [
      mkBook("СП 30.13330", 4, "01.04.2024"),
    ],
    [],
    [
      mkBook("Водопровод и канализаци", 5, "14.05.2024"),
    ],
  ]),
  mkBookshelf("bs_3", "ventilation", [
    [],
    [],
    [mkBook("Тест переноса", 0, "22.12.2024")],   // ← книга на последней полке
  ]),
];