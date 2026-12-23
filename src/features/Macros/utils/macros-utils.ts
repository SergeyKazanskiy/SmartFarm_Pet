// Чистые утилиты для расчёта вложенности и форматирования заголовков макросов.

import type { MacroBookData, MacroIndent, MacroShelfData } from "../types";

/** Проверяет, можно ли сдвинуть макрос вправо (только если предыдущий — цикл и текущий на уровне 0). */
export const canIndentMacro = (macros: MacroShelfData[], index: number): boolean => {
  if (index <= 0) return false;
  const current = macros[index];
  const prev = macros[index - 1];
  if (!current || !prev) return false;
  return current.indent === 0 && prev.kind === "loop";
};

/** Проверяет, можно ли сдвинуть макрос влево. */
export const canOutdentMacro = (macro: MacroShelfData): boolean => macro.indent > 0;

/** Вычисляет следующий уровень вложенности (0 или 1). */
export const getNextIndent = (macros: MacroShelfData[], index: number): MacroIndent => {
  const current = macros[index];
  if (!current) return 0;
  if (current.indent === 1) return 0;
  return canIndentMacro(macros, index) ? 1 : 0;
};

/** Формирует отображаемое название макроса: «Расчет ... <для каждого> <привода>». */
export const formatMacroTitle = (
  macro: MacroShelfData,
  forEachLabel: string,
  defaultTargetLabel: string,
): string => {
  if (macro.kind !== "loop") return macro.title;
  const target = macro.loopTargetLabel || defaultTargetLabel;
  return `${macro.title} <${forEachLabel}> <${target}>`;
};

/** Создаёт копию книги с новым уникальным id для вставки в макрос. */
export const cloneBookForMacro = (book: MacroBookData): MacroBookData => ({
  ...book,
  id: `mbook_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
});