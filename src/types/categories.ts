// Список сооружений по умолчанию (когда у проекта нет своих категорий).
// SelectItem: { id, name } — совпадает с полем category_items в useClientData.

import type { SelectItem } from "./file-manager";

export const DEFAULT_CATEGORY_ITEMS: SelectItem[] = [
  { id: "general", name: "Общее" },
  { id: "facilities", name: "Сооружения" },
  { id: "units", name: "Узлы (технологические)" },
];