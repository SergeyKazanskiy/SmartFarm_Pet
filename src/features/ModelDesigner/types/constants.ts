import type { FieldType } from "./models";

/**
 * Константы размеров, типов и базовых классов для ModelDesigner.
 */

export const NODE_TYPE_GROUP = "schemaGroup"; // Тип групповой ноды ReactFlow
export const NODE_TYPE_TABLE = "schemaTable"; // Тип ноды таблицы ReactFlow

export const GROUP_DEFAULT_WIDTH = 640; // Ширина группы по умолчанию (px)
export const GROUP_DEFAULT_HEIGHT = 360; // Высота группы по умолчанию (px)
export const GROUP_GAP_Y = 48; // Вертикальный отступ при создании новой группы ниже текущей (px)

export const TABLE_OFFSET_X = 32; // Начальное смещение X таблицы внутри группы (px)
export const TABLE_OFFSET_Y = 56; // Начальное смещение Y таблицы внутри группы (px)
export const TABLE_STEP_X = 280; // Горизонтальный шаг при добавлении связанной таблицы (px)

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
  "fixed z-40 min-w-[160px] flex flex-col rounded-[var(--radius-md)] border border-border bg-popover shadow-[var(--shadow-lg)] p-1"; // Базовый стиль popup-меню

export const MENU_ITEM_CLASS =
  "text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-fast"; // Пункт popup-меню

export const MENU_ITEM_DANGER_CLASS =
  "text-left text-xs px-2 py-1.5 rounded-[var(--radius-sm)] text-indicator-danger hover:bg-accent transition-colors duration-fast"; // Опасный пункт popup-меню

export const DEFAULT_SYSTEM_FIELD_NAME = "id"; // Имя системного поля по умолчанию
export const DEFAULT_SYSTEM_FIELD_TYPE: FieldType = "int"; // Тип системного поля по умолчанию