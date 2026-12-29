import { useModelDesignerData } from "../useModelDesignerData";
import { useModelDesignerState } from "../useModelDesignerState";
import { TABLE_STEP_X } from "../../types/constants";
import type { SchemaTable } from "../../types/models";
import { createSystemIdField, uid } from "./schema.helpers";

/** Команда таблицы «Добавить»: создаёт связанную таблицу в той же группе. */
export const addLinkedTable = (sourceTableId: string, tableTitle: string) => {
  const { tables, edges, setTables, setEdges } = useModelDesignerData.getState();
  const source = tables.find((t) => t.id === sourceTableId);
  if (!source) return;

  const newTableId = uid("tbl"); // ID новой таблицы
  const newIdField = createSystemIdField(); // Системное поле id
  const sourceIdField = source.data.fields.find((f) => f.isSystem) ?? source.data.fields[0];

  const newTable: SchemaTable = {
    id: newTableId, // ID таблицы
    parentId: source.parentId, // Та же группа
    data: {
      id: newTableId, // ID данных
      title: tableTitle, // Заголовок
      fields: [newIdField], // Поле id
    },
    position: { x: source.position.x + TABLE_STEP_X, y: source.position.y }, // Смещение вправо
  };

  setTables([...tables, newTable]);

  if (sourceIdField) {
    setEdges([
      ...edges,
      {
        id: uid("edg"), // ID связи
        source: source.id, // Исходная таблица
        sourceHandle: sourceIdField.id, // Поле-источник
        target: newTableId, // Целевая таблица
        targetHandle: newIdField.id, // Поле-приёмник
      },
    ]);
  }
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
  const { tables, setTables } = useModelDesignerData.getState();
  const source = tables.find((t) => t.id === tableId);
  if (!source) return;

  const newTableId = uid("tbl"); // ID копии
  const copy: SchemaTable = {
    ...source,
    id: newTableId, // Новый ID таблицы
    position: { x: source.position.x + 32, y: source.position.y + 32 }, // Смещение копии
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

  setTables([...tables, copy]);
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

  const { tables, edges, setTables, setEdges } = useModelDesignerData.getState();
  const target = tables.find((t) => t.id === targetTableId);
  const cut = tables.find((t) => t.id === clipboard.tableId);
  if (!target || !cut) {
    setClipboard(null);
    return;
  }

  const nextTables = tables.map((t) =>
    t.id === cut.id
      ? {
          ...t,
          parentId: target.parentId, // Перенос в группу цели
          position: { x: target.position.x + TABLE_STEP_X, y: target.position.y }, // Позиция рядом с целью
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
        id: uid("edg"), // ID новой связи
        source: target.id, // Родительская таблица
        sourceHandle: sourceField.id, // Поле родителя
        target: cut.id, // Дочерняя таблица
        targetHandle: targetField.id, // Поле потомка
      },
    ]);
  }
  setClipboard(null);
};