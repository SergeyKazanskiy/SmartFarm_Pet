/* Действия 1-го уровня каталога (сетка категорий) */

import { ENTER_DURATION_MS, EXIT_DURATION_MS } from "../../types";
import type { OriginRect } from "../../types";
import { useWorkpiecesState } from "../useWorkpiecesState";
import { scheduleNavigation } from "./timers";

/** Переход 1 -> 2: растворяем сетку категорий, затем открываем «бабочку». */
export function selectCategory(categoryId: string, originRect: OriginRect) {
  const { phase, setPatch } = useWorkpiecesState.getState();
  if (phase !== "idle") return;

  setPatch({
    currentLevel: 1, // Остаёмся на 1-м уровне на время fade-out
    incomingLevel: null, // Без второй подложки
    selectedCategoryId: categoryId, // Выбранная категория
    selectedTypeId: null, // Сбрасываем выбранный тип
    originRect, // Координаты клика
    direction: "forward", // Направление вперёд
    phase: "exiting", // Растворение 1-го уровня
  });

  scheduleNavigation(() => {
    useWorkpiecesState.getState().setPatch({
      currentLevel: 2, // Открываем 2-й уровень
      phase: "entering", // Анимация раскрытия крыльев
    });

    scheduleNavigation(() => {
      useWorkpiecesState.getState().setPatch({ phase: "idle" });
    }, ENTER_DURATION_MS);
  }, EXIT_DURATION_MS);
}