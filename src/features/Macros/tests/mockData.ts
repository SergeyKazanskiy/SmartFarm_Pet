// Моковые данные макросов и каталога учебников (изолированы внутри фичи).

import type { MacroShelfData, PickerCatalogData } from "../types";

export const mockMacrosData: MacroShelfData[] = [
  {
    id: "macro_1",
    title: "Расчет пусковой аппаратуры",
    kind: "loop",
    loopTargetLabel: "привода",
    indent: 0,
    collapsed: false,
    typePanelOpen: true,
    books: [
      {
        id: "mbook_1",
        title: "Прямой пуск (DOL)",
        color: "var(--color-chart-1)",
        createdAt: "12.03.2024",
        code: "DOL-01",
        typeDependency: "dol",
        description: "Подбор контактора и теплового реле для прямого пуска.",
      },
      {
        id: "mbook_2",
        title: "Звезда-треугольник",
        color: "var(--color-chart-2)",
        createdAt: "05.06.2024",
        code: "YD-02",
        typeDependency: "star-delta",
        description: "Схема переключения обмоток с таймером запуска.",
      },
    ],
  },
  {
    id: "macro_2",
    title: "Проверка сечения кабеля",
    kind: "normal",
    indent: 1,
    collapsed: false,
    typePanelOpen: false,
    books: [
      {
        id: "mbook_3",
        title: "ПУЭ гл. 1.3",
        color: "var(--color-chart-3)",
        createdAt: "20.01.2024",
        code: "PUE-1.3",
        description: "Выполняется без зависимости от type.",
      },
    ],
  },
  {
    id: "macro_3",
    title: "Формирование спецификации",
    kind: "normal",
    indent: 0,
    collapsed: false,
    typePanelOpen: false,
    books: [],
  },
];

export const mockPickerCatalog: PickerCatalogData = {
  shelfId: "picker_shelf_textbooks",
  shelfTitle: "Учебники",
  books: [
    {
      id: "cat_1",
      title: "Прямой пуск (DOL)",
      color: "var(--color-chart-1)",
      createdAt: "12.03.2024",
      code: "DOL-01",
      typeDependency: "dol",
      description: "Подбор аппаратуры для прямого пуска асинхронного двигателя.",
    },
    {
      id: "cat_2",
      title: "Реверсивный пуск",
      color: "var(--color-chart-4)",
      createdAt: "19.04.2024",
      code: "REV-03",
      typeDependency: "reverse",
      description: "Механическая и электрическая блокировка реверса.",
    },
    {
      id: "cat_3",
      title: "Звезда-треугольник",
      color: "var(--color-chart-2)",
      createdAt: "05.06.2024",
      code: "YD-02",
      typeDependency: "star-delta",
      description: "Снижение пускового тока для мощных приводов.",
    },
    {
      id: "cat_4",
      title: "Плавный пуск (SoftStarter)",
      color: "var(--color-chart-5)",
      createdAt: "02.08.2024",
      code: "SS-04",
      typeDependency: "soft-starter",
      description: "Параметризация рампы разгона и торможения.",
    },
  ],
};