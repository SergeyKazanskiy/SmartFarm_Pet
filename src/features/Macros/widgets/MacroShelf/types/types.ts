import type { MacroBookTarget, MacroShelfData } from "../../../types";

export interface MacroShelfWidgetProps {
  macro: MacroShelfData; // Данные шага-макроса
  canIndentRight: boolean; // Доступна ли стрелка вправо (предыдущий — цикл)
  isSelected?: boolean; // Выбран ли макрос
  selectedBookId?: string; // Выбранная книга
  
  onSelect?: () => void; // Выбор макроса
  onBookSelect?: (target: MacroBookTarget) => void; // Выбор/открытие книги
  onRun?: () => void; // Заглушка запуска
  onToggleIndent?: () => void; // Сдвиг влево/вправо
  onToggleCollapse?: () => void; // Свернуть/развернуть
  onToggleTypePanel?: () => void; // Открыть/скрыть панель type:
  onTypeSlotClick?: (bookId: string) => void; // Клик по TypePlaceholder
}