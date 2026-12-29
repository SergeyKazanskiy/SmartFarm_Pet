import {
    DEFAULT_SYSTEM_FIELD_NAME,
    DEFAULT_SYSTEM_FIELD_TYPE,
    GROUP_DEFAULT_HEIGHT,
    GROUP_DEFAULT_WIDTH,
    TABLE_OFFSET_X,
    TABLE_OFFSET_Y,
  } from "../../types/constants";
  import type { SchemaGroup, SchemaTable, TableField } from "../../types/models";
  
  /** Генератор локальных идентификаторов сущностей схемы. */
  export const uid = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
  
  /** Создаёт системное поле id (int). */
  export const createSystemIdField = (): TableField => ({
    id: uid("fld"), // Уникальный ID системного поля
    name: DEFAULT_SYSTEM_FIELD_NAME, // Системное имя id
    type: DEFAULT_SYSTEM_FIELD_TYPE, // Тип int
    nullable: false, // Системный id не nullable
    visible: true, // Видимо на схеме по умолчанию
    isSystem: true, // Защита от переименования и удаления
  });
  
  /** Создаёт пустую группу с одной таблицей (только поле id). */
  export const createDefaultGroupWithTable = (
    groupTitle: string,
    tableTitle: string,
    position = { x: 40, y: 40 },
  ): { group: SchemaGroup; table: SchemaTable } => {
    const groupId = uid("grp"); // ID новой группы
    const tableId = uid("tbl"); // ID таблицы внутри группы
  
    return {
      group: {
        id: groupId, // ID группы
        data: { id: groupId, title: groupTitle }, // Данные группы
        position, // Координаты группы
        width: GROUP_DEFAULT_WIDTH, // Ширина по умолчанию
        height: GROUP_DEFAULT_HEIGHT, // Высота по умолчанию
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