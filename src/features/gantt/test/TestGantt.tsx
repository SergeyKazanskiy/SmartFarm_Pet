"use client";

import { GanttContainer } from "..";
import type { GanttPayload } from "../types/types";
import examplePayload from "./example.json";

/**
 * Демо-страница графика Ганта: рендерит GanttContainer с example.json.
 */

interface Props {
  className?: string;
}

export function TestGantt({ className }: Props) {
  return (
    <div className={className}>
      <GanttContainer payload={examplePayload as unknown as GanttPayload} />
    </div>
  );
}

export default TestGantt;