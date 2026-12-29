"use client";

import { create } from "zustand";
import type { SchemaEdge, SchemaGroup, SchemaTable } from "../types/models";

/**
 * Стор данных схемы ModelDesigner (без persist).
 */

interface ModelDesignerDataState {
  groups: SchemaGroup[]; // Группы схемы
  tables: SchemaTable[]; // Таблицы схемы
  edges: SchemaEdge[]; // Связи между полями таблиц
  setSchema: (groups: SchemaGroup[], tables: SchemaTable[], edges: SchemaEdge[]) => void; // Полная замена схемы
  setGroups: (groups: SchemaGroup[]) => void; // Обновление списка групп
  setTables: (tables: SchemaTable[]) => void; // Обновление списка таблиц
  setEdges: (edges: SchemaEdge[]) => void; // Обновление списка связей
}

export const useModelDesignerData = create<ModelDesignerDataState>((set) => ({
  groups: [],
  tables: [],
  edges: [],
  setSchema: (groups, tables, edges) => set({ groups, tables, edges }),
  setGroups: (groups) => set({ groups }),
  setTables: (tables) => set({ tables }),
  setEdges: (edges) => set({ edges }),
}));