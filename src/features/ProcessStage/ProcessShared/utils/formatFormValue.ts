// features/ProcessStage/utils/formatFormValue.ts
import type { FormField, FormValue } from "../types/models";

/** Метки для локализации boolean/пустого значения (передаются из компонента). */
export interface FormatValueOptions {
  booleanTrue: string;  // Локализованное «выполнено»
  booleanFalse: string; // Локализованное «не выполнено»
  empty: string;        // Локализованное «—»
}

/**
 * Приводит FormValue к строке для отображения в модалке:
 * boolean → локализованные метки; number → значение + unit; иначе → String.
 */
export function formatFormValue(
  field: FormField,
  value: FormValue | undefined,
  opts: FormatValueOptions,
): string {
  if (value === undefined || value === null || value === "") return opts.empty;
  if (field.type === "boolean") return value ? opts.booleanTrue : opts.booleanFalse;
  if (typeof value === "number") {
    return field.unit ? `${value} ${field.unit}` : String(value);
  }
  return String(value);
}