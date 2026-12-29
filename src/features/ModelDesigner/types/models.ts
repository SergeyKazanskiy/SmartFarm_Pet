/**
 * Основные модели данных конструктора таблиц (ModelDesigner).
 */

export type FieldType = "int" | "string" | "number" | "boolean" | "constants" | "request"; // Тип данных поля

export interface ConstantItem {
  id: string; // Уникальный идентификатор элемента константы
  value: string; // Строковое значение константы
}

export interface TableField {
  id: string; // Уникальный идентификатор поля
  name: string; // Название поля (для id не редактируется)
  type: FieldType; // Тип данных поля
  nullable: boolean; // Может ли поле принимать null
  visible: boolean; // Отображать ли поле на схеме
  isSystem?: boolean; // Системное поле (например, id — нельзя удалить/переименовать)
  constants?: ConstantItem[]; // Список констант (при type === "constants")
}


import type { Node } from "@xyflow/react";

export type GroupNodeData = {
    id: string; // Уникальный идентификатор группы
    title: string; // Заголовок группы
    [key: string]: unknown; // Совместимость с Record<string, unknown> для @xyflow/react
  };
  
  export type TableNodeData = {
    id: string; // Уникальный идентификатор таблицы
    title: string; // Заголовок таблицы
    fields: TableField[]; // Список полей таблицы
    [key: string]: unknown; // Совместимость с Record<string, unknown> для @xyflow/react
  };

  export type FlowGroupNode = Node<GroupNodeData, "schemaGroup">; // Типизированная групповая нода ReactFlow
export type FlowTableNode = Node<TableNodeData, "schemaTable">; // Типизированная нода таблицы ReactFlow

export interface SchemaNodePosition {
  x: number; // Координата X на холсте или внутри группы
  y: number; // Координата Y на холсте или внутри группы
}

export interface SchemaGroup {
  id: string; // Уникальный идентификатор группы
  data: GroupNodeData; // Данные групповой ноды
  position: SchemaNodePosition; // Позиция группы на холсте
  width?: number; // Ширина группы
  height?: number; // Высота группы
}

export interface SchemaTable {
  id: string; // Уникальный идентификатор таблицы
  parentId: string; // ID родительской группы
  data: TableNodeData; // Данные таблицы
  position: SchemaNodePosition; // Позиция таблицы внутри группы
}

export interface SchemaEdge {
  id: string; // Уникальный идентификатор связи
  source: string; // ID исходной таблицы
  sourceHandle: string; // ID исходного поля (handle)
  target: string; // ID целевой таблицы
  targetHandle: string; // ID целевого поля (handle)
}

export interface SchemaData {
  groups: SchemaGroup[]; // Группы схемы
  tables: SchemaTable[]; // Таблицы схемы
  edges: SchemaEdge[]; // Связи между полями таблиц
}