import {
    DEFAULT_SYSTEM_FIELD_NAME,
    DEFAULT_SYSTEM_FIELD_TYPE,
    FIELD_ROW_HEIGHT,
    GROUP_DEFAULT_HEIGHT,
    GROUP_DEFAULT_WIDTH,
    GROUP_PADDING_X,
    GROUP_PADDING_Y,
    TABLE_FOOTER_HEIGHT,
    TABLE_HEADER_HEIGHT,
    TABLE_OFFSET_X,
    TABLE_OFFSET_Y,
    TABLE_WIDTH,
  } from "../../types/constants";
  import type { SchemaGroup, SchemaTable, TableField } from "../../types/models";
  
  /** Точная оценочная высота таблицы по числу видимых полей. */
  export const getTableHeight = (table: SchemaTable, isEditMode = true): number => {
    const visibleCount = table.data.fields.filter((f) => f.visible).length;
    return TABLE_HEADER_HEIGHT + visibleCount * FIELD_ROW_HEIGHT + (isEditMode ? TABLE_FOOTER_HEIGHT : 0);
  };
  
  /** Пересчитывает размеры группы так, чтобы все таблицы помещались с отступом 16px сверху и снизу. */
  export const fitGroupToTables = (group: SchemaGroup, groupTables: SchemaTable[], isEditMode = true): SchemaGroup => {
    let maxRight = GROUP_DEFAULT_WIDTH;
    let maxBottom = GROUP_DEFAULT_HEIGHT;
  
    for (const tbl of groupTables) {
      maxRight = Math.max(maxRight, tbl.position.x + TABLE_WIDTH + GROUP_PADDING_X);
      maxBottom = Math.max(maxBottom, tbl.position.y + getTableHeight(tbl, isEditMode) + GROUP_PADDING_Y);
    }
  
    return {
      ...group,
      width: maxRight, // Обновлённая ширина холста
      height: maxBottom, // Обновлённая высота холста
    };
  };

// import {
//     DEFAULT_SYSTEM_FIELD_NAME,
//     DEFAULT_SYSTEM_FIELD_TYPE,
//     GROUP_DEFAULT_HEIGHT,
//     GROUP_DEFAULT_WIDTH,
//     GROUP_PADDING,
//     TABLE_ESTIMATED_HEIGHT,
//     TABLE_OFFSET_X,
//     TABLE_OFFSET_Y,
//     TABLE_WIDTH,
//   } from "../../types/constants";
//   import type { SchemaGroup, SchemaTable, TableField } from "../../types/models";
  
  /** Генератор локальных идентификаторов сущностей схемы. */
  export const uid = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
  
  /** Нормализует имя таблицы для формирования имени внешнего ключа <parent_table>_id. */
  export const toFkFieldName = (tableTitle: string): string => {
    const normalized = tableTitle
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9а-яё]+/gi, "_")
      .replace(/^_+|_+$/g, "");
    return `${normalized || "parent"}_id`;
  };
  
  /** Создаёт системное поле id (int). */
  export const createSystemIdField = (): TableField => ({
    id: uid("fld"), // Уникальный ID системного поля
    name: DEFAULT_SYSTEM_FIELD_NAME, // Системное имя id
    type: DEFAULT_SYSTEM_FIELD_TYPE, // Тип int
    nullable: false, // Системный id не nullable
    visible: true, // Видимо на схеме по умолчанию
    isSystem: true, // Защита от переименования и удаления
  });
  
  /** Создаёт пустую развёрнутую группу с одной таблицей (только поле id). */
  export const createDefaultGroupWithTable = (
    groupTitle: string,
    tableTitle: string,
    position = { x: 0, y: 0 },
  ): { group: SchemaGroup; table: SchemaTable } => {
    const groupId = uid("grp"); // ID новой группы
    const tableId = uid("tbl"); // ID таблицы внутри группы
  
    return {
      group: {
        id: groupId, // ID группы
        title: groupTitle, // Название группы
        collapsed: false, // По умолчанию развёрнута
        position, // Позиция/порядок группы
        width: GROUP_DEFAULT_WIDTH, // Ширина холста группы
        height: GROUP_DEFAULT_HEIGHT, // Высота холста группы
      },
      table: {
        id: tableId, // ID таблицы
        parentId: groupId, // Привязка к группе
        data: {
          id: tableId, // ID данных таблицы
          title: tableTitle, // Заголовок таблицы
          fields: [createSystemIdField()], // Стартовое поле id
        },
        position: { x: TABLE_OFFSET_X, y: TABLE_OFFSET_Y }, // Позиция внутри группы
      },
    };
  };
  
//   /** Пересчитывает размеры группы так, чтобы все таблицы помещались с запасом. */
//   export const fitGroupToTables = (group: SchemaGroup, groupTables: SchemaTable[]): SchemaGroup => {
//     let maxRight = GROUP_DEFAULT_WIDTH;
//     let maxBottom = GROUP_DEFAULT_HEIGHT;
  
//     for (const tbl of groupTables) {
//       const tableHeight = TABLE_ESTIMATED_HEIGHT + tbl.data.fields.length * 28;
//       maxRight = Math.max(maxRight, tbl.position.x + TABLE_WIDTH + GROUP_PADDING);
//       maxBottom = Math.max(maxBottom, tbl.position.y + tableHeight + GROUP_PADDING);
//     }
  
//     return {
//       ...group,
//       width: maxRight, // Обновлённая ширина холста
//       height: maxBottom, // Обновлённая высота холста
//     };
//   };