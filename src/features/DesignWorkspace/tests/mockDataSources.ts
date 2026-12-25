// Мок-данные для фичи «DesignWorkspace» (заглушка вместо сервера).
// Объект «Шкаф 1»: фон (шкафы, щитовая) + роль «Трассы» с 3 трассами.

import type { DesignAsset } from "../types";

/** Мок-объект проектирования. */
export const mockDesignAsset: DesignAsset = {
  id: "cabinet-1", // ID объекта
  name: "Шкаф 1",  // имя объекта
  kind: "electrical-cabinet", // тип объекта

  // Доступные DXF-файлы (пока один — заглушка)
  files: [
    { id: "file-1", path: "cabinet-1/layout.dxf", label: "План шкафа" },
  ],

  // Роли-задачи объекта
  roles: [
    {
      id: "role-1",      // ID роли
      roleKey: "traces", // тип роли
      done: false,       // роль не выполнена
      task: {
        id: "task-1",         // ID задачи
        title: "Разводка трасс", // название задачи
        description:
          "Проложить лотки от щитовой к шкафам. Указать сечения и метки начала/конца.",
        statusKey: "in_progress", // статус задачи
        data: {
          kind: "traces", // тип задачи
          traces: [
            {
              id: "trace-1",        // ID трассы
              colorIndex: 0,        // первый цвет палитры
              startLetter: "A",     // метка начала
              endLetter: "B",       // метка конца
              startX: 5,            // X начала (м)
              startY: 5,            // Y начала (м)
              endX: 12,             // X конца (м)
              endY: 5,              // Y конца (м)
              startLabelOffsetX: -0.4, // смещение буквы начала
              startLabelOffsetY: -0.4,
              endLabelOffsetX: 0.4,    // смещение буквы конца
              endLabelOffsetY: -0.4,
              sectionKey: "s100x50", // сечение лотка
              done: true,            // трасса уже выполнена (для демонстрации)
            },
            {
              id: "trace-2",
              colorIndex: 1,
              startLetter: "B",
              endLetter: "D",
              startX: 12,
              startY: 5,
              endX: 12,
              endY: 14,
              startLabelOffsetX: 0.4,
              startLabelOffsetY: -0.4,
              endLabelOffsetX: 0.4,
              endLabelOffsetY: 0.4,
              sectionKey: "s100x50",
              done: false,
            },
            {
              id: "trace-3",
              colorIndex: 2,
              startLetter: "E",
              endLetter: "F",
              startX: 8,
              startY: 5,
              endX: 8,
              endY: 10,
              startLabelOffsetX: -0.4,
              startLabelOffsetY: 0.4,
              endLabelOffsetX: -0.4,
              endLabelOffsetY: -0.4,
              sectionKey: "s50x50",
              done: false,
            },
          ],
        },
      },
    },
    {
      id: "role-2",        // вторая роль — пустая (заглушка)
      roleKey: "lighting", // тип роли
      done: false,
      task: {
        id: "task-2",
        title: "Освещение", // название задачи
        description: "Расстановка светильников.", // описание
        statusKey: "not_started", // статус
        data: { kind: "empty" }, // контент ещё не реализован
      },
    },
  ],

  // Слои плана: фон (шкафы, щитовая) + активный слой задачи
  layers: [
    {
      id: "layer-cabinets",   // слой фона
      taskId: "task-0",       // условная задача прошлого этапа
      frozen: true,           // заморожен
      visible: true,          // видим
      elements: [
        { kind: "rect", id: "el-1", x: 4, y: 4, w: 2, h: 2, label: "Шкаф 1" },     // шкаф
        { kind: "rect", id: "el-2", x: 14, y: 4, w: 2, h: 2, label: "Шкаф 2" },    // шкаф
        { kind: "rect", id: "el-3", x: 14, y: 16, w: 3, h: 2, label: "Щитовая" },  // щитовая
      ],
    },
    {
      id: "layer-traces", // активный слой (трассы)
      taskId: "task-1",   // задача «Трассы»
      frozen: false,      // активен
      visible: true,
      elements: [],       // трассы рисуются из task.data.traces, не из elements
    },
  ],
};