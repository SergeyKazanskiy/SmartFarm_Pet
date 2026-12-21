"use client";

// UI-стор графика: выделение, масштаб, фильтры. Отделён от данных,
// чтобы правки интерфейса не дёргали перерисовку тяжёлых селекторов.

import { create } from "zustand";
import type { GanttUiSlice } from "../types/types";
import { GANTT_WEEK_WIDTH_DEFAULT } from "../types/constants";

const initialState: GanttUiSlice = {
  selectedStageId: null,
  selectedTrackId: null,
  weekWidth: GANTT_WEEK_WIDTH_DEFAULT,
  showPrep: true,
  hiddenLifecycleIds: [],
  viewMode: "chart",
  detailOpen: false,
};

export const useGanttState = create<GanttUiSlice>()(() => ({ ...initialState }));