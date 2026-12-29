import { useModelDesignerData } from "../useModelDesignerData";
import { useModelDesignerState } from "../useModelDesignerState";
import { TABLE_STEP_X, TABLE_STEP_Y } from "../../types/constants";
import type { SchemaTable, TableField } from "../../types/models";
import { createSystemIdField, fitGroupToTables, toFkFieldName, uid } from "./schema.helpers";

/**
 * Команда таблицы «Добавить»: создаёт дочернюю таблицу справа (или ниже, если у родителя уже есть дети),
 * добавляет внешний ключ <parent_table>_id и связывает его с id родителя.
 */
export const addLinkedTable = (sourceTableId: string, tableTitle: string) => {
  const { groups, tables, edges, setGroups, setTables, setEdges } = useModelDesignerData.getState();
  const source = tables.find((t) => t.id === sourceTableId);
  if (!source) return;

  const existingChildEdges = edges.filter((e) => e.source === source.id);
  const childIndex = existingChildEdges.length;

  const newTableId = uid("tbl"); // ID новой таблицы
  const pkField = createSystemIdField(); // Системное поле id
  const fkField: TableField = {
    id: uid("fld"), // ID внешнего ключа
    name: toFkFieldName(source.data.title), // Имя <parent_table>_id
    type: "number", // Тип внешнего ключа
    nullable: false, // Обязательный FK
    visible: true, // Видимо на схеме
    isForeignKey: true
  };

  const nextPosition = {
    x: source.position.x + TABLE_STEP_X, // Всегда справа от родителя
    y: source.position.y + childIndex * TABLE_STEP_Y, // Каждая следующая — ниже
  };

  const newTable: SchemaTable = {
    id: newTableId, // ID таблицы
    parentId: source.parentId, // Та же группа
    position: nextPosition, // Рассчитанная позиция
    data: {
      id: newTableId, // ID данных
      title: tableTitle, // Заголовок таблицы
      fields: [pkField, fkField], // id + внешний ключ
    },
  };

  const nextTables = [...tables, newTable];
  setTables(nextTables);

  const sourceIdField = source.data.fields.find((f) => f.isSystem) ?? source.data.fields[0];
  if (sourceIdField) {
    setEdges([
      ...edges,
      {
        id: uid("edg"), // ID связи
        source: source.id, // Родительская таблица
        sourceHandle: sourceIdField.id, // Поле id родителя
        target: newTableId, // Дочерняя таблица
        targetHandle: fkField.id, // Поле <parent_table>_id
      },
    ]);
  }

  const groupTables = nextTables.filter((t) => t.parentId === source.parentId);
  setGroups(groups.map((g) => (g.id === source.parentId ? fitGroupToTables(g, groupTables) : g)));
};

/** Переименовать таблицу. */
export const renameTable = (tableId: string, title: string) => {
  const trimmed = title.trim();
  if (!trimmed) return;
  const { tables, setTables } = useModelDesignerData.getState();
  setTables(tables.map((t) => (t.id === tableId ? { ...t, data: { ...t.data, title: trimmed } } : t)));
};

/** Дублировать таблицу внутри той же группы. */
export const duplicateTable = (tableId: string) => {
  const { groups, tables, setGroups, setTables } = useModelDesignerData.getState();
  const source = tables.find((t) => t.id === tableId);
  if (!source) return;

  const newTableId = uid("tbl"); // ID копии
  const copy: SchemaTable = {
    ...source,
    id: newTableId, // Новый ID таблицы
    position: { x: source.position.x + 28, y: source.position.y + 48 }, // Смещение копии
    data: {
      id: newTableId, // Новый ID данных
      title: `${source.data.title} (copy)`, // Имя копии
      fields: source.data.fields.map((f) => ({
        ...f,
        id: uid("fld"), // Новый ID поля
        constants: f.constants?.map((c) => ({ ...c, id: uid("cnt") })), // Новые ID констант
      })),
    },
  };

  const nextTables = [...tables, copy];
  setTables(nextTables);
  const groupTables = nextTables.filter((t) => t.parentId === source.parentId);
  setGroups(groups.map((g) => (g.id === source.parentId ? fitGroupToTables(g, groupTables) : g)));
};

/** Удалить таблицу и все связанные с ней edges. */
export const deleteTable = (tableId: string) => {
  const { tables, edges, setTables, setEdges } = useModelDesignerData.getState();
  const { selection, setSelection } = useModelDesignerState.getState();

  setTables(tables.filter((t) => t.id !== tableId));
  setEdges(edges.filter((e) => e.source !== tableId && e.target !== tableId));
  if (selection?.tableId === tableId) {
    setSelection(null);
  }
};

/** Вставить вырезанную таблицу как дочернюю (связанную) к целевой. */
export const pasteTableAsChild = (targetTableId: string) => {
  const { clipboard, setClipboard } = useModelDesignerState.getState();
  if (!clipboard || clipboard.tableId === targetTableId) {
    setClipboard(null);
    return;
  }

  const { groups, tables, edges, setGroups, setTables, setEdges } = useModelDesignerData.getState();
  const target = tables.find((t) => t.id === targetTableId);
  const cut = tables.find((t) => t.id === clipboard.tableId);
  if (!target || !cut) {
    setClipboard(null);
    return;
  }

  const childIndex = edges.filter((e) => e.source === target.id).length;
  const nextTables = tables.map((t) =>
    t.id === cut.id
      ? {
          ...t,
          parentId: target.parentId, // Перенос в группу цели
          position: {
            x: target.position.x + TABLE_STEP_X, // Справа от целевой таблицы
            y: target.position.y + childIndex * TABLE_STEP_Y, // Ниже предыдущих детей
          },
        }
      : t,
  );

  const sourceField = target.data.fields.find((f) => f.isSystem) ?? target.data.fields[0];
  const targetField = cut.data.fields.find((f) => f.isSystem) ?? cut.data.fields[0];

  setTables(nextTables);
  if (sourceField && targetField) {
    setEdges([
      ...edges,
      {
        id: uid("edg"), // ID связи
        source: target.id, // Родительская таблица
        sourceHandle: sourceField.id, // Поле родителя
        target: cut.id, // Дочерняя таблица
        targetHandle: targetField.id, // Поле потомка
      },
    ]);
  }

  const groupTables = nextTables.filter((t) => t.parentId === target.parentId);
  setGroups(groups.map((g) => (g.id === target.parentId ? fitGroupToTables(g, groupTables) : g)));
  setClipboard(null);
};