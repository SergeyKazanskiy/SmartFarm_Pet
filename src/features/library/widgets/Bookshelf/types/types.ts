// Типы виджета «Книжный шкаф».

import type { BookshelfData } from "../../../types";

export interface BookshelfProps {
  bookshelf: BookshelfData;     // Данные шкафа
  className?: string;           // Доп. классы
}