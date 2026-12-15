// src/stores/client/usePropertiesStore.ts
"use client";

import { create } from "zustand";
import type { PropertyGroup, PropertyValue } from "@/types/properties";

// Стор свойств кабинета клиента. Роль-специфичный: developer/admin
// могут иметь свой стор в stores/<role>/.
// lastEditedKey гасит спам в историю при движении слайдера.

interface PropertiesState {
  groups: PropertyGroup[];
  past: PropertyGroup[][];
  lastEditedKey: string | null;

  setGroups: (groups: PropertyGroup[]) => void; // Заполнение из View (C)
  updateProperty: (groupId: string, propId: string, value: PropertyValue) => void;
  undo: () => void;
  reset: () => void; // Сброс при снятии выделения
}

export const usePropertiesStore = create<PropertiesState>()((set, get) => ({
  groups: [],
  past: [],
  lastEditedKey: null,

  // Новая выборка → чистая история
  setGroups: (groups) => set({ groups, past: [], lastEditedKey: null }),

  // Обновление: снимок в историю только при смене поля
  updateProperty: (groupId, propId, value) => {
    const { groups, past, lastEditedKey } = get();
    const editKey = `${groupId}:${propId}`;
    const nextPast = lastEditedKey !== editKey ? [...past, groups] : past;

    const nextGroups = groups.map((group) =>
      group.id !== groupId
        ? group
        : {
            ...group,
            items: group.items.map((item) =>
              item.id === propId ? ({ ...item, value } as typeof item) : item,
            ),
          },
    );

    set({ groups: nextGroups, past: nextPast, lastEditedKey: editKey });
  },

  // Откат к предыдущему снимку
  undo: () => {
    const { past } = get();
    if (past.length === 0) return;
    set({
      groups: past[past.length - 1],
      past: past.slice(0, -1),
      lastEditedKey: null,
    });
  },

  reset: () => set({ groups: [], past: [], lastEditedKey: null }),
}));