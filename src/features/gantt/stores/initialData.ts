// Начальное состояние data-слоя графика. UI-слой инициализируется в useGanttState.

import type { GanttDataSlice } from "../types/types";

export const initialData: GanttDataSlice = {
  meta: null,
  lifecycles: [],
  stages: [],
  tracks: [],
  cells: {},
  seed: null,
  loadStatus: "idle",
  loadError: null,
};