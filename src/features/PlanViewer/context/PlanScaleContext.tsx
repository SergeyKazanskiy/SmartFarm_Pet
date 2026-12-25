"use client";

// Контекст масштаба: px на 1 мировую единицу (в SVG — через viewBox).
// Дети используют, чтобы рисовать точки/буквы фиксированного экранного размера.

import { createContext } from "react";

/** Масштаб: сколько экранных пикселей в 1 мировой единице. */
export const PlanScaleContext = createContext<number>(1);