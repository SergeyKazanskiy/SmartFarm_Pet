// features/ProcessStage/tests/TestProcessStage.tsx
"use client";

import { ProcessStageView } from "../index";
import { mockProcessStageData } from "./mockData";

/**
 * Тестовая страница: рендерит ProcessStageView с mock-данными.
 */

export default function TestProcessStage() {
  return <ProcessStageView data={mockProcessStageData} />;
}