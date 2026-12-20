// Статические цвета линий жизненного цикла. Не зависят от темы и настроек.
export const GANTT_LIFECYCLE_COLORS: Record<string, string> = {
    A: "#6E7F86", // Анализ
    C: "#7C6A8A", // Согласование
    P: "#4F6E7F", // Проектирование
    F: "#8A6A4F", // Изготовление
    D: "#6B7A55", // Доставка
    M: "#8A5A4A", // Монтаж
    N: "#4C6E62", // Пусконаладка
    V: "#5A6470", // Ввод
  };
  
  // Fallback, если lifecycleId не найден в словаре.
  export const GANTT_FALLBACK_COLOR = "#8C8C8C";