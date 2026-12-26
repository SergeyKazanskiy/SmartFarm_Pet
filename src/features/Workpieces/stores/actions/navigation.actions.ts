/* Экшены навигации: простой цикл 1 <-> 2 без incomingLevel и кроссфейда */

import { ENTER_DURATION_MS, EXIT_DURATION_MS } from "../../types";
import type { OriginRect } from "../../types";
import { useWorkpiecesState } from "../useWorkpiecesState";

let navTimer: number | null = null; // Единый таймер активного перехода

/** Очищает активный таймер навигации. */
export function clearNavigationTimers() {
  if (navTimer !== null) {
    window.clearTimeout(navTimer);
    navTimer = null;
  }
}

/** Переход 1 -> 2: 1-я страница растворяется, затем открывается 2-я. */
export function selectCategory(categoryId: string, originRect: OriginRect) {
  const { phase, setPatch } = useWorkpiecesState.getState();
  if (phase !== "idle") return;

  clearNavigationTimers();

  setPatch({
    currentLevel: 1, // Остаёмся на 1-м уровне на время fade-out
    incomingLevel: null, // Без второй подложки
    selectedCategoryId: categoryId, // Выбранная категория
    originRect, // Координаты клика
    direction: "forward", // Направление вперёд
    phase: "exiting", // Растворение 1-го уровня
  });

  navTimer = window.setTimeout(() => {
    useWorkpiecesState.getState().setPatch({
      currentLevel: 2, // Открываем 2-й уровень
      phase: "entering", // Анимация раскрытия крыльев
    });

    navTimer = window.setTimeout(() => {
      useWorkpiecesState.getState().setPatch({ phase: "idle" });
      navTimer = null;
    }, ENTER_DURATION_MS);
  }, EXIT_DURATION_MS);
}

/** Возврат 2 -> 1: сворачиваем крылья, затем проявляем 1-й уровень. */
export function goBack() {
  const { currentLevel, phase, setPatch } = useWorkpiecesState.getState();
  if (phase !== "idle" || currentLevel !== 2) return;

  clearNavigationTimers();

  setPatch({
    incomingLevel: null, // Без второй подложки
    direction: "backward", // Направление назад
    phase: "exiting", // Сворачивание крыльев на 2-м уровне
  });

  navTimer = window.setTimeout(() => {
    useWorkpiecesState.getState().setPatch({
      currentLevel: 1, // Возврат на 1-й уровень
      selectedTypeId: null, // Сброс типа
      originRect: null, // Сброс координат
      phase: "entering", // Плавное проявление 1-го уровня
    });

    navTimer = window.setTimeout(() => {
      useWorkpiecesState.getState().setPatch({
        selectedCategoryId: null, // Сброс выбранной категории
        phase: "idle", // Готово к следующему клику
      });
      navTimer = null;
    }, EXIT_DURATION_MS);
  }, ENTER_DURATION_MS);
}