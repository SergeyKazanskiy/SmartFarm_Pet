/* Навигация назад между уровнями (3 -> 2 и 2 -> 1) */

import { ENTER_DURATION_MS, EXIT_DURATION_MS } from "../../types";
import { useWorkpiecesState } from "../useWorkpiecesState";
import { scheduleNavigation } from "./timers";

/** Возврат 3 -> 2 или 2 -> 1. */
export function goBack() {
  const { currentLevel, phase, setPatch } = useWorkpiecesState.getState();
  if (phase !== "idle" || currentLevel === 1) return;

  // Возврат с 3-го уровня на 2-й
  if (currentLevel === 3) {
    setPatch({
      direction: "backward",
      phase: "exiting",
    });

    scheduleNavigation(() => {
      useWorkpiecesState.getState().setPatch({
        currentLevel: 2,
        selectedTypeId: null,
        selectedProductId: null,
        detailViewMode: "2d",
        phase: "entering",
      });

      scheduleNavigation(() => {
        useWorkpiecesState.getState().setPatch({ phase: "idle" });
      }, ENTER_DURATION_MS);
    }, EXIT_DURATION_MS);

    return;
  }

  // Возврат со 2-го уровня на 1-й
  setPatch({
    incomingLevel: null, // Без второй подложки
    direction: "backward", // Направление назад
    phase: "exiting", // Сворачивание крыльев на 2-м уровне
  });

  scheduleNavigation(() => {
    useWorkpiecesState.getState().setPatch({
      currentLevel: 1, // Возврат на 1-й уровень
      selectedTypeId: null, // Сброс типа
      originRect: null, // Сброс координат
      phase: "entering", // Плавное проявление 1-го уровня
    });

    scheduleNavigation(() => {
      useWorkpiecesState.getState().setPatch({
        selectedCategoryId: null, // Сброс категории после завершения
        phase: "idle", // Готово к следующему клику
      });
    }, EXIT_DURATION_MS);
  }, ENTER_DURATION_MS);
}