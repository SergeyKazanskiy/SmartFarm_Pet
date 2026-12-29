import { useModelDesignerData } from "../useModelDesignerData";
import { useModelDesignerState } from "../useModelDesignerState";
import { createDefaultGroupWithTable } from "./schema.helpers";

/** Переключить состояние свёрнуто/развёрнуто для группы. */
export const toggleGroupCollapsed = (groupId: string) => {
  const { groups, setGroups } = useModelDesignerData.getState();
  setGroups(groups.map((g) => (g.id === groupId ? { ...g, collapsed: !g.collapsed } : g)));
};

/** Команда группы «Создать»: добавляет новую группу с пустой таблицей ниже текущей. */
export const createGroupBelow = (currentGroupId: string, groupTitle: string, tableTitle: string) => {
  const { groups, tables, setGroups, setTables } = useModelDesignerData.getState();
  const idx = groups.findIndex((g) => g.id === currentGroupId);
  const { group, table } = createDefaultGroupWithTable(groupTitle, tableTitle, {
    x: 0,
    y: idx >= 0 ? idx + 1 : groups.length,
  });

  const nextGroups =
    idx >= 0
      ? [...groups.slice(0, idx + 1), group, ...groups.slice(idx + 1)]
      : [...groups, group];

  setGroups(nextGroups);
  setTables([...tables, table]);
};

/** Переименовать группу. */
export const renameGroup = (groupId: string, title: string) => {
  const trimmed = title.trim();
  if (!trimmed) return;
  const { groups, setGroups } = useModelDesignerData.getState();
  setGroups(groups.map((g) => (g.id === groupId ? { ...g, title: trimmed } : g)));
};

/** Удалить группу вместе со всеми её таблицами и связями. */
export const deleteGroup = (groupId: string) => {
  const { groups, tables, edges, setSchema } = useModelDesignerData.getState();
  const { selection, setSelection } = useModelDesignerState.getState();
  const removedTableIds = new Set(tables.filter((t) => t.parentId === groupId).map((t) => t.id));

  setSchema(
    groups.filter((g) => g.id !== groupId),
    tables.filter((t) => t.parentId !== groupId),
    edges.filter((e) => !removedTableIds.has(e.source) && !removedTableIds.has(e.target)),
  );

  if (selection && removedTableIds.has(selection.tableId)) {
    setSelection(null);
  }
};