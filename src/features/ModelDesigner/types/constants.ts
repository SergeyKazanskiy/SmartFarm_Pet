import type { FieldType } from "./models";

/**
 * Константы размеров, раскладки, префиксов handles и базовых классов.
 */

export const TABLE_WIDTH = 165; // Ширина таблицы (px)
export const TABLE_HEADER_HEIGHT = 36; // Высота шапки таблицы (px)
export const TABLE_FOOTER_HEIGHT = 34; // Высота подвала с кнопкой «+» (px)
export const FIELD_ROW_HEIGHT = 28; // Высота одной строки поля (px)

export const TABLE_OFFSET_X = 32; // Начальное смещение X таблицы внутри группы (px)
export const TABLE_OFFSET_Y = 16; // Начальное смещение Y таблицы внутри группы (px)
export const TABLE_STEP_X = 240; // Горизонтальный шаг вправо для дочерней таблицы (px)
export const TABLE_STEP_Y = 140; // Вертикальный шаг вниз для следующей дочерней таблицы (px)
export const TABLE_ESTIMATED_HEIGHT = 150; // Оценочная высота таблицы для расчёта авто-роста группы (px)

export const NODE_TYPE_TABLE = "schemaTable"; // Тип ноды таблицы ReactFlow

export const GROUP_DEFAULT_WIDTH = 720; // Минимальная ширина тела группы (px)
export const GROUP_DEFAULT_HEIGHT = 120; // Минимальная высота тела группы (px)
export const GROUP_PADDING_X = 32; // Горизонтальный запас при авто-росте группы (px)
export const GROUP_PADDING_Y = 16; // Верхний и нижний отступ тела группы (px)
export const GROUP_PADDING = 48; // Внутренний запас при авто-росте группы (px)


export const MENU_MARGIN = 8; // Отступ popup-меню от края экрана (px)
export const MENU_ESTIMATED_WIDTH = 180; // Оценочная ширина popup-меню для клампа (px)
export const MENU_ESTIMATED_HEIGHT = 200; // Оценочная высота popup-меню для клампа (px)

export const EDITABLE_FIELD_TYPES: FieldType[] = [
  "string",
  "number",
  "boolean",
  "constants",
  "request",
]; // Типы, доступные для выбора пользователем

export const HANDLE_SOURCE_PREFIX = "src:"; // Префикс ID исходного handle поля
export const HANDLE_TARGET_PREFIX = "tgt:"; // Префикс ID целевого handle поля

export const MENU_POPUP_CLASS =
  "fixed z-50 min-w-[160px] flex flex-col rounded-[var(--radius-md)] border border-border bg-popover shadow-[var(--shadow-lg)] p-1"; // Базовый стиль popup-меню

export const MENU_ITEM_CLASS =
  "text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-fast"; // Пункт popup-меню

export const MENU_ITEM_DANGER_CLASS =
  "text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] text-indicator-danger hover:bg-accent transition-colors duration-fast"; // Опасный пункт popup-меню

export const DEFAULT_SYSTEM_FIELD_NAME = "id"; // Имя системного поля по умолчанию
export const DEFAULT_SYSTEM_FIELD_TYPE: FieldType = "int"; // Тип системного поля по умолчанию