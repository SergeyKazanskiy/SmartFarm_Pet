"use client";

import { create } from "zustand";
import type { SelectItem } from "@/types/array-types";

// Стор действий кабинета клиента. Роль-специфичный (developer/admin — свои).
// Заполняется при выборе компонента во View (C).
// onAction — на стороне родителя (layout / View). Здесь только данные.

interface ActionsState {
  items: SelectItem[];

  setItems: (items: SelectItem[]) => void;
  perform: (id: string) => void; // Вызывается родителем (layout / View) при клике на кнопку действия.
  reset: () => void;
}

export const useActionsStore = create<ActionsState>()((set) => ({
  items: [],

  setItems: (items) => set({ items }),
	perform: (id) => {
		console.log("Action performed:", id);
	},
  reset: () => set({ items: [] }),
}));