/* Модели данных и типы состояний фичи Workpieces */

export type WorkpiecesLevel = 1 | 2 | 3; // Уровень вложенности каталога

export type TransitionPhase =
  | "idle"
  | "exiting"
  | "crossfading"
  | "entering"; // Фаза анимации перехода

export type TransitionDirection = "forward" | "backward"; // Направление навигации

export type DetailViewMode = "2d" | "3d"; // Режим просмотра на 3-м уровне

export interface OriginRect {
  left: number; // Координата X левого края
  top: number; // Координата Y верхнего края
  width: number; // Ширина элемента
  height: number; // Высота элемента
}

export interface ProductProperty {
  label: string; // Название свойства
  value: string; // Значение свойства
}

export interface ProductItem {
  id: string; // Идентификатор продукта внутри типа
  title: string; // Краткое название для списка в aside
  fullTitle: string; // Развёрнутое название для верхней панели
  imageSrc: string; // Путь к изображению для 2D-режима
  description?: string; // Опциональное описание
  properties: ProductProperty[]; // Неизменяемые свойства (свойство / значение)
  ifcUrl: string; // Mock-путь к IFC-файлу на сервере
}

export interface ProductTypeItem {
  id: string; // Идентификатор типа продукта
  title: string; // Название типа для «бабочки» и заголовка aside
  imageSrc: string; // Изображение карточки на 2-м уровне
  description?: string; // Краткое описание типа
  products: ProductItem[]; // Список продуктов для 3-го уровня
}

export interface WorkpieceCategory {
  id: string; // Название категории на английском (совпадает с locales categories.<id>)
  title?: string; // Фолбэк, если перевод не найден
  note?: string; // Текст над кнопкой («голова» бабочки)
  emblemSrc?: string; // Изображение без фона под кнопкой
  emblemAlt?: string; // Подпись эмблемы
  types: ProductTypeItem[]; // Типы продуктов
}

export interface WorkpiecesProps {
  className?: string; // Дополнительные классы контейнера
  categories?: WorkpieceCategory[]; // Внешний список категорий (если не передан — mock)
  onSelectType?: (categoryId: string, typeId: string) => void; // Колбэк выбора типа
  onAddToProject?: (categoryId: string, typeId: string, productId: string) => void; // Добавление в проект
}