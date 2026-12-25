"use client";

// Хук для чтения масштаба (px на 1 мировую единицу) из контекста.

import { useContext } from "react";
import { PlanScaleContext } from "../context/PlanScaleContext";

export function usePlanScale(): number {
  return useContext(PlanScaleContext);
}