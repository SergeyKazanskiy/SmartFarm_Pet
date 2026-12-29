import { useModelDesignerData } from "../useModelDesignerData";
import { useModelDesignerState } from "../useModelDesignerState";
import type { ConstantItem, FieldType, TableField } from "../../types/models";
import { fitGroupToTables, uid } from "./schema.helpers";
import { FIELD_ROW_HEIGHT, TABLE_WIDTH } from "../../types/constants";

/** Добавить новое поле в конец таблицы, сдвинув таблицы ниже и обновив высоту группы. */
export const addFieldToTable = (tableId: string) => {
    const { groups, tables, setGroups, setTables } = useModelDesignerData.getState();
    const target = tables.find((t) => t.id === tableId);
    if (!target) return;
  
    const newField: TableField = {
      id: uid("fld"), // ID нового поля
      name: "field", // Имя по умолчанию
      type: "string", // Тип по умолчанию
      nullable: true, // Разрешить null
      visible: true, // Показывать на схеме
    };
  
    const nextTables = tables.map((t) => {
      if (t.id === tableId) {
        return { ...t, data: { ...t.data, fields: [...t.data.fields, newField] } };
      }
      const sameGroup = t.parentId === target.parentId;
      const overlapsX = Math.abs(t.position.x - target.position.x) < TABLE_WIDTH;
      const isBelow = t.position.y > target.position.y;
      if (sameGroup && overlapsX && isBelow) {
        return { ...t, position: { ...t.position, y: t.position.y + FIELD_ROW_HEIGHT } };
      }
      return t;
    });
  
    setTables(nextTables);
    const groupTables = nextTables.filter((t) => t.parentId === target.parentId);
    setGroups(groups.map((g) => (g.id === target.parentId ? fitGroupToTables(g, groupTables) : g)));
    useModelDesignerState.getState().setSelection({ kind: "field", tableId, fieldId: newField.id });
  };

/** Обновить свойства поля (кроме удаления/переименования системного поля id). */
export const updateField = (tableId: string, fieldId: string, patch: Partial<TableField>) => {
  const { tables, setTables } = useModelDesignerData.getState();
  setTables(
    tables.map((t) => {
      if (t.id !== tableId) return t;
      return {
        ...t,
        data: {
          ...t.data,
          fields: t.data.fields.map((f) => {
            if (f.id !== fieldId) return f;
            const safePatch = f.isSystem ? { visible: patch.visible ?? f.visible } : patch;
            const nextType: FieldType = safePatch.type ?? f.type;
            return {
              ...f,
              ...safePatch,
              constants:
                nextType === "constants"
                  ? safePatch.constants ?? f.constants ?? []
                  : undefined,
            };
          }),
        },
      };
    }),
  );
};

/** Удалить поле из таблицы (системное поле id защищено). */
export const deleteFieldFromTable = (tableId: string, fieldId: string) => {
  const { tables, edges, setTables, setEdges } = useModelDesignerData.getState();
  const { selection, setSelection } = useModelDesignerState.getState();

  setTables(
    tables.map((t) =>
      t.id === tableId
        ? { ...t, data: { ...t.data, fields: t.data.fields.filter((f) => f.id !== fieldId || f.isSystem) } }
        : t,
    ),
  );
  setEdges(
    edges.filter(
      (e) =>
        !(e.source === tableId && e.sourceHandle === fieldId) &&
        !(e.target === tableId && e.targetHandle === fieldId),
    ),
  );

  if (selection?.kind === "field" && selection.tableId === tableId && selection.fieldId === fieldId) {
    setSelection({ kind: "table", tableId });
  }
};

/** Добавить константу к полю. */
export const addConstantToField = (tableId: string, fieldId: string) => {
  const { tables } = useModelDesignerData.getState();
  const field = tables.find((t) => t.id === tableId)?.data.fields.find((f) => f.id === fieldId);
  if (!field) return;
  const next: ConstantItem[] = [...(field.constants ?? []), { id: uid("cnt"), value: "" }];
  updateField(tableId, fieldId, { constants: next });
};

/** Обновить значение константы. */
export const updateConstantValue = (tableId: string, fieldId: string, constantId: string, value: string) => {
  const { tables } = useModelDesignerData.getState();
  const field = tables.find((t) => t.id === tableId)?.data.fields.find((f) => f.id === fieldId);
  if (!field) return;
  const next = (field.constants ?? []).map((c) => (c.id === constantId ? { ...c, value } : c));
  updateField(tableId, fieldId, { constants: next });
};

/** Удалить константу из поля. */
export const deleteConstantFromField = (tableId: string, fieldId: string, constantId: string) => {
  const { tables } = useModelDesignerData.getState();
  const field = tables.find((t) => t.id === tableId)?.data.fields.find((f) => f.id === fieldId);
  if (!field) return;
  const next = (field.constants ?? []).filter((c) => c.id !== constantId);
  updateField(tableId, fieldId, { constants: next });
};

/** Добавить edge при соединении handles в ReactFlow. */
export const connectFields = (source: string, sourceHandle: string, target: string, targetHandle: string) => {
  const { edges, setEdges } = useModelDesignerData.getState();
  const exists = edges.some(
    (e) =>
      e.source === source &&
      e.sourceHandle === sourceHandle &&
      e.target === target &&
      e.targetHandle === targetHandle,
  );
  if (exists) return;
  setEdges([...edges, { id: uid("edg"), source, sourceHandle, target, targetHandle }]);
};