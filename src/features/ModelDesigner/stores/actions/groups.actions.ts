import { useModelDesignerData } from "../useModelDesignerData";
import { useModelDesignerState } from "../useModelDesignerState";
import { GROUP_DEFAULT_HEIGHT, GROUP_GAP_Y } from "../../types/constants";
import { createDefaultGroupWithTable } from "./schema.helpers";

/** Команда группы «Создать»: добавляет новую группу с пустой таблицей ниже текущей. */
export const createGroupBelow = (currentGroupId: string, groupTitle: string, tableTitle: string) => {
  const { groups, tables, setGroups, setTables } = useModelDesignerData.getState();
  const current = groups.find((g) => g.id === currentGroupId);
  const nextY = current
    ? current.position.y + (current.height ?? GROUP_DEFAULT_HEIGHT) + GROUP_GAP_Y
    : 40;
  const nextX = current ? current.position.x : 40;

  const { group, table } = createDefaultGroupWithTable(groupTitle, tableTitle, { x: nextX, y: nextY });
  setGroups([...groups, group]);
  setTables([...tables, table]);
};

/** Переименовать группу. */
export const renameGroup = (groupId: string, title: string) => {
  const trimmed = title.trim();
  if (!trimmed) return;
  const { groups, setGroups } = useModelDesignerData.getState();
  setGroups(groups.map((g) => (g.id === groupId ? { ...g, data: { ...g.data, title: trimmed } } : g)));
};

/** Удалить группу вместе со всеми её таблицами и связями. */
export const deleteGroup = (groupId: string) => {
  const { groups, tables, edges, setSchema } = useModelDesignerData.getState();
  const { selection, setSelection } = useModelDesignerState.getState();
  const removedTableIds = new Set(tables.filter((t) => t.parentId === groupId).map((t) => t.id));

  const nextGroups = groups.filter((g) => g.id !== groupId);
  const nextTables = tables.filter((t) => t.parentId !== groupId);
  const nextEdges = edges.filter(
    (e) => !removedTableIds.has(e.source) && !removedTableIds.has(e.target),
  );

  setSchema(nextGroups, nextTables, nextEdges);
  if (selection && removedTableIds.has(selection.tableId)) {
    setSelection(null);
  }
};