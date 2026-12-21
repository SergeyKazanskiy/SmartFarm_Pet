"use client";

import { useTranslations } from "./useTranslations";
import { buildGanttLabels, type GanttLabels } from "../types/labels";

export function useGanttLabels(): GanttLabels {
  const t = useTranslations();
  return buildGanttLabels(t);
}