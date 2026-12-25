// Мок-данные InstallWorkspace (те же, что в DesignWorkspace, с частью done).

import type { DesignAsset } from "../types";

export const mockInstallAsset: DesignAsset = {
  id: "cabinet-1",
  name: "Шкаф 1",
  kind: "electrical-cabinet",
  files: [{ id: "file-1", path: "cabinet-1/layout.dxf", label: "План шкафа" }],
  roles: [
    {
      id: "role-1",
      roleKey: "traces",
      task: {
        id: "task-1",
        title: "Разводка трасс",
        description: "Проложить лотки от щитовой к шкафам.",
        statusKey: "in_progress",
        data: {
          kind: "traces",
          traces: [
            {
              id: "trace-1", colorIndex: 0,
              startLetter: "A", endLetter: "B",
              startX: 5, startY: 5, endX: 12, endY: 5,
              startLabelOffsetX: -0.4, startLabelOffsetY: -0.4,
              endLabelOffsetX: 0.4, endLabelOffsetY: -0.4,
              sectionKey: "s100x50", done: true,
            },
            {
              id: "trace-2", colorIndex: 1,
              startLetter: "B", endLetter: "D",
              startX: 12, startY: 5, endX: 12, endY: 14,
              startLabelOffsetX: 0.4, startLabelOffsetY: -0.4,
              endLabelOffsetX: 0.4, endLabelOffsetY: 0.4,
              sectionKey: "s100x50", done: false,
            },
          ],
        },
      },
    },
    {
      id: "role-2",
      roleKey: "lighting",
      task: {
        id: "task-2",
        title: "Освещение",
        description: "Расстановка светильников.",
        statusKey: "not_started",
        data: { kind: "empty" },
      },
    },
  ],
  layers: [
    {
      id: "layer-cabinets", taskId: "task-0", frozen: true, visible: true,
      elements: [
        { kind: "rect", id: "el-1", x: 4, y: 4, w: 2, h: 2, label: "Шкаф 1" },
        { kind: "rect", id: "el-2", x: 14, y: 4, w: 2, h: 2, label: "Шкаф 2" },
        { kind: "rect", id: "el-3", x: 14, y: 16, w: 3, h: 2, label: "Щитовая" },
      ],
    },
  ],
};