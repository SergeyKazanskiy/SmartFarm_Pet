import type { SchemaEdge, SchemaGroup, SchemaTable } from "../types/models";

/**
 * Моковые данные для загрузки в ModelDesigner через useEffect.
 */

export const MOCK_GROUPS: SchemaGroup[] = [
  {
    id: "grp_core",
    title: "Основная группа",
    collapsed: false,
    position: { x: 0, y: 0 },
    width: 720,
    height: 320,
  },
];

export const MOCK_TABLES: SchemaTable[] = [
  {
    id: "tbl_users",
    parentId: "grp_core",
    position: { x: 32, y: 40 },
    data: {
      id: "tbl_users",
      title: "users",
      fields: [
        { id: "fld_users_id", name: "id", type: "int", nullable: false, visible: true, isSystem: true },
        { id: "fld_users_email", name: "email", type: "string", nullable: false, visible: true },
        {
          id: "fld_users_role",
          name: "role",
          type: "constants",
          nullable: false,
          visible: true,
          constants: [
            { id: "cnt_1", value: "admin" },
            { id: "cnt_2", value: "user" },
          ],
        },
      ],
    },
  },
  {
    id: "tbl_orders",
    parentId: "grp_core",
    position: { x: 272, y: 40 },
    data: {
      id: "tbl_orders",
      title: "orders",
      fields: [
        { id: "fld_orders_id", name: "id", type: "int", nullable: false, visible: true, isSystem: true },
        { id: "fld_orders_user_id", name: "users_id", type: "number", nullable: false, visible: true, isForeignKey: true },
      ],
    },
  },
];

export const MOCK_EDGES: SchemaEdge[] = [
  {
    id: "edg_users_orders",
    source: "tbl_users",
    sourceHandle: "fld_users_id",
    target: "tbl_orders",
    targetHandle: "fld_orders_user_id",
  },
];