"use client";

// Стор данных графика: мета, этапы, дорожки, ячейки. Один слайс — один store.

import { create } from "zustand";
import type { GanttDataSlice } from "../types/types";
import { initialData } from "./initialData";

export const useGanttData = create<GanttDataSlice>()(() => ({ ...initialData }));