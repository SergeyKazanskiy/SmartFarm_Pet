import type { Edge, Node } from "@xyflow/react";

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
  isSystem?: boolean; // Внутренний ключ (PK, например id — handle справа)
  isForeignKey?: boolean; // Внешний ключ (FK, например users_id — handle слева)
  constants?: ConstantItem[]; // Список констант (при type === "constants")
}

export type TableNodeData = {
  id: string; // Уникальный идентификатор таблицы
  title: string; // Заголовок таблицы
  fields: TableField[]; // Список полей таблицы
  [key: string]: unknown; // Совместимость с Record<string, unknown> для @xyflow/react
};

export type FlowTableNode = Node<TableNodeData, "schemaTable">; // Типизированная нода таблицы ReactFlow

export interface SchemaNodePosition {
  x: number; // Координата X внутри холста группы
  y: number; // Координата Y внутри холста группы
}

export interface SchemaGroup {
  id: string; // Уникальный идентификатор группы
  title: string; // Заголовок группы
  collapsed: boolean; // Свёрнуто ли тело группы
  position: SchemaNodePosition; // Базовая позиция/порядок группы
  width: number; // Текущая ширина холста группы (px)
  height: number; // Текущая высота холста группы (px)
}

export interface SchemaTable {
  id: string; // Уникальный идентификатор таблицы
  parentId: string; // ID группы-владельца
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

export type FlowSchemaEdge = Edge; // Псевдоним для согласованности моделей