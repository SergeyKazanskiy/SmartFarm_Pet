// Типы данных фичи «Макросы»: шаг-макрос, книга, каталог-пикер и пропсы API.

export type MacroKind = "normal" | "loop"; // Обычный шаг или цикл по массиву

export type MacroIndent = 0 | 1; // Глубина вложенности (максимум 1 уровень: 0 или 60px)

export type PickerMode = "add" | "replace"; // Режим правого выезжающего шкафа-пикера

export interface MacroBookData {
  id: string; // Уникальный идентификатор книги на полке
  title: string; // Название учебника/книги
  color: string; // CSS-цвет обложки
  textColor?: string; // Опциональный цвет текста
  createdAt: string; // Дата создания
  typeDependency?: string; // Зависимость от type объекта (аналог switch/case)
  description?: string; // Краткое описание для панели свойств
  code?: string; // Код/артикул учебника
}

export interface MacroShelfData {
  id: string; // Идентификатор макроса
  title: string; // Базовое название шага
  kind: MacroKind; // Тип макроса
  loopTargetLabel?: string; // Имя коллекции/привода для отображения в цикле
  indent: MacroIndent; // Сдвиг вправо на 60px (0 или 1)
  collapsed: boolean; // Свёрнуто ли тело макроса
  typePanelOpen: boolean; // Открыта ли панель type: высотой 60px
  books: MacroBookData[]; // Книги на полке макроса
}

export interface PickerCatalogData {
  shelfId: string; // ID шкафа-пикера
  shelfTitle: string; // Заголовок шкафа-пикера (напр. «Учебники»)
  books: MacroBookData[]; // Доступные для выбора учебники
}

export interface MacroBookTarget {
  macroId: string; // ID макроса
  bookId?: string; // ID книги
}

export interface MenuAnchor {
  x: number; // Координата X в viewport (px)
  y: number; // Координата Y в viewport (px)
}

export interface PickerSession {
  mode: PickerMode; // Добавить или заменить книгу
  macroId: string; // Целевой макрос
  targetBookId?: string; // ID заменяемой книги (для mode="replace")
  selectedBookId?: string; // Выбранная в шкафу книга (активна, свойства снизу)
}

export interface MacrosProps {
  label?: string; // Заголовок области (опционально)
  className?: string; // Доп. классы контейнера
  macros?: MacroShelfData[]; // Внешний список макросов (если не передан — мок-стор)
  catalog?: PickerCatalogData; // Внешний шкаф-пикер (если не передан — мок-каталог)
  selectedMacroId?: string; // Выбранный макрос
  selectedBookId?: string; // Выбранная книга
  isActive?: boolean; // Активна ли область фичи
  
  onMacroSelect?: (macroId: string) => void; // Выбор макроса
  onBookSelect?: (target: MacroBookTarget) => void; // Выбор/открытие книги
  onRunMacro?: (macroId: string) => void; // Заглушка запуска макроса
  onIndentChange?: (macroId: string, indent: MacroIndent) => void; // Сдвиг влево/вправо
  onTypePanelToggle?: (macroId: string) => void; // Тоггл панели type: (60px)
  onCollapseToggle?: (macroId: string) => void; // Сворачивание полки макроса
  onAddBook?: (macroId: string, book: MacroBookData) => void; // Добавление копии книги
  onReplaceBook?: (macroId: string, oldBookId: string, book: MacroBookData) => void; // Замена книги
  onRemoveBook?: (macroId: string, bookId: string) => void; // Удаление книги
  onMoveBook?: (from: MacroBookTarget, toMacroId: string) => void; // Перемещение книги
  onTypeSlotClick?: (macroId: string, bookId: string) => void; // Клик по TypePlaceholder
}