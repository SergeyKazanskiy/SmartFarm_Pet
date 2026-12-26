/* Типы доменной модели и машины состояний фичи Workpieces */

export type WorkpiecesLevel = 1 | 2 | 3; // Текущий уровень каталога

export type TransitionPhase =
  | "idle" // Спокойное состояние без анимаций
  | "exiting" // Анимация выхода текущего слоя (следующий слой готовится снизу с opacity: 0)
  | "crossfading" // Кроссфейд opacity между текущим и новым слоями
  | "entering"; // Анимация входа нового слоя

export type TransitionDirection = "forward" | "backward"; // Направление перехода

export interface OriginRect {
  left: number; // Левая граница выбранной ячейки относительно сцены
  top: number; // Верхняя граница выбранной ячейки относительно сцены
  width: number; // Ширина выбранной ячейки
  height: number; // Высота выбранной ячейки
}

export interface ProductTypeItem {
  id: string; // Уникальный идентификатор типа продукта
  title: string; // Название типа (например: «Арочная», «Двускатная»)
  imageSrc: string; // Путь к изображению в папке public
  description?: string; // Краткая подпись (опционально)
}

export interface WorkpieceCategory {
  id: string; // Уникальный идентификатор категории
  title: string; // Одно слово для сетки первого уровня
  note?: string; // Небольшой второстепенный текст над кнопкой («голова» бабочки)
  types: ProductTypeItem[]; // Типы продуктов (по умолчанию 4–6 шт., раскладываются на 2 крыла)
}

export interface WorkpiecesProps {
  className?: string; // Дополнительные классы для корневого контейнера
  categories?: WorkpieceCategory[]; // Внешние данные (если не переданы — берутся моки)
  onSelectType?: (categoryId: string, typeId: string) => void; // Колбэк клика по карточке 2-го уровня (задел под 3-й уровень)
}

export interface WorkpieceCategory {
    id: string; // Уникальный идентификатор категории
    title: string; // Одно слово для сетки первого уровня
    note?: string; // Текст над кнопкой («голова» бабочки)
    emblemSrc?: string; // Изображение без фона под кнопкой (например, кролик)
    emblemAlt?: string; // Подпись эмблемы
    types: ProductTypeItem[]; // Типы продуктов
  }