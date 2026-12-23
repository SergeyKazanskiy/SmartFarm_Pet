"use client";

// Действия фичи «Макросы» (координируют сторы данных и UI).

import type { MacroBookData, MacroBookTarget, MacroIndent, MacroShelfData } from "../../types";
import { getNextIndent } from "../../utils";
import { useMacrosData } from "../useMacrosData";
import { useMacrosState } from "../useMacrosState";

// Переключить сдвиг макроса (0/1) с учётом соседних макросов.
export const toggleMacroIndent = (
  macroId: string,
  externalMacros?: MacroShelfData[],
  onIndentChange?: (macroId: string, indent: MacroIndent) => void,
) => {
  const macros = externalMacros ?? useMacrosData.getState().macros;
  const idx = macros.findIndex((m) => m.id === macroId);
  if (idx === -1) return;
  const nextIndent = getNextIndent(macros, idx);
  if (onIndentChange) {
    onIndentChange(macroId, nextIndent);
  } else {
    useMacrosData.getState().macro_setIndent(macroId, nextIndent);
  }
};

// Добавить или заменить книгу в макросе через пикер.
export const commitPickerBook = (
  book: MacroBookData,
  callbacks?: {
    onAddBook?: (macroId: string, book: MacroBookData) => void;
    onReplaceBook?: (macroId: string, oldBookId: string, book: MacroBookData) => void;
  },
) => {
  const picker = useMacrosState.getState().picker;
  if (!picker) return;

  if (picker.mode === "add") {
    if (callbacks?.onAddBook) callbacks.onAddBook(picker.macroId, book);
    else useMacrosData.getState().book_addClone(picker.macroId, book);
  } else if (picker.mode === "replace" && picker.targetBookId) {
    if (callbacks?.onReplaceBook) {
      callbacks.onReplaceBook(picker.macroId, picker.targetBookId, book);
    } else {
      useMacrosData.getState().book_replace(picker.macroId, picker.targetBookId, book);
    }
  }

  useMacrosState.getState().closePicker();
};

// Переместить книгу из одного макроса в другой.
export const moveMacroBook = (
  from: MacroBookTarget,
  toMacroId: string,
  onMoveBook?: (from: MacroBookTarget, toMacroId: string) => void,
) => {
  if (!from.bookId) return;
  if (onMoveBook) onMoveBook(from, toMacroId);
  else useMacrosData.getState().book_move(from.macroId, from.bookId, toMacroId);
  useMacrosState.getState().cancelMove();
};