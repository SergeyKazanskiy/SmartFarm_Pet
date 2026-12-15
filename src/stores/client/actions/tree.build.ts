import { useClientData } from "../useClientData";
import { buildTree } from "@/utils/file-manager/build-tree";
import { getDisciplineOptions } from "@/utils/file-manager/get-discipline-options";
import { getCurrentContext } from "./context";
import type { IconName } from "@/components/icons/icon-paths";

/**
 * Пересборка discipline_items и tree_items из закэшированного workspace.
 * DisciplineOption { code, title, icon } маппится в IconItem { id, name, iconName }.
 */
export function rebuildTree() {
  const ctx = getCurrentContext();
  const data = useClientData.getState();

  if (!ctx) {
    data.setDisciplineItems([]);
    data.setTreeItems([]);
    return;
  }

  const workspace = data.workspacesByProject[ctx.projectId];
  if (!workspace) return;

  // getDisciplineOptions → DisciplineOption[]; IconItem требует id/name/iconName.
  const options = getDisciplineOptions(
    workspace.folders,
    workspace.disciplines,
    ctx.categoryId,
  );
  data.setDisciplineItems(
    options.map((d) => ({
      id: d.code,
      name: d.title,
      iconName: d.icon as IconName, // если Discipline['icon'] — не строгий IconName
    })),
  );

  data.setTreeItems(
    buildTree(
      workspace.categories,
      workspace.folders,
      workspace.disciplines,
      workspace.files,
      ctx.categoryId,
      ctx.discipline,
    ),
  );
}