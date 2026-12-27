import type { CreationStepSlide } from "../types/models";
import type { RoleId } from "../types/types";

/** Моковые сценарии слайдов уровня 2 для каждой роли. */

export const MOCK_SLIDES_BY_ROLE: Record<RoleId, CreationStepSlide[]> = {
  director: [
    {
      id: "dir-01",
      stepCode: "01",
      titleKey: "roles.director",
      descriptionKey: "roles.directorNote",
      fallbackTitle: "Директор — приём заказа",
      fallbackDescription: "Фиксация параметров фермы и утверждение типового решения.",
      layers: [
        { id: "l1", labelKey: "nodes.client", fallbackLabel: "Клиент", material: "glass-frosted" },
        { id: "l2", labelKey: "nodes.solutionsTitle", fallbackLabel: "Решения", material: "stone-marble" },
      ],
    },
    {
      id: "dir-02",
      stepCode: "02",
      titleKey: "stages.design",
      descriptionKey: "docs.schemes",
      fallbackTitle: "Согласование цифровой модели",
      fallbackDescription: "Проверка схем, бюджета и передача пакета руководителю.",
      layers: [
        { id: "l3", labelKey: "nodes.digitalModel", fallbackLabel: "Цифровая модель", docId: "schemes" },
        { id: "l4", labelKey: "docs.reports", fallbackLabel: "Отчёты", docId: "reports" },
      ],
    },
  ],
  manager: [
    {
      id: "mgr-01",
      stepCode: "01",
      titleKey: "roles.manager",
      descriptionKey: "roles.managerNote",
      fallbackTitle: "Руководитель — декомпозиция",
      fallbackDescription: "Разделение проекта на этапы 01–05 и назначение команд.",
      layers: [
        { id: "l1", labelKey: "stages.design", fallbackLabel: "Проектирование" },
        { id: "l2", labelKey: "stages.production", fallbackLabel: "Производство" },
      ],
    },
    {
      id: "mgr-02",
      stepCode: "02",
      titleKey: "docs.tables",
      descriptionKey: "stages.logistics",
      fallbackTitle: "Контроль графиков и поставок",
      fallbackDescription: "Синхронизация спецификаций, логистики и монтажного окна.",
      layers: [
        { id: "l3", labelKey: "docs.tables", fallbackLabel: "Таблицы", docId: "tables" },
        { id: "l4", labelKey: "ops.archive", fallbackLabel: "Архив событий", operationId: "archive" },
      ],
    },
  ],
  executor: [
    {
      id: "exe-01",
      stepCode: "01",
      titleKey: "stages.production",
      descriptionKey: "docs.drawings",
      fallbackTitle: "Исполнитель — производство и монтаж",
      fallbackDescription: "Работа по чертежам, сборка модулей и подготовка к запуску.",
      layers: [
        { id: "l1", labelKey: "docs.drawings", fallbackLabel: "Чертежи", docId: "drawings" },
        { id: "l2", labelKey: "stages.assembly", fallbackLabel: "Монтаж" },
      ],
    },
    {
      id: "exe-02",
      stepCode: "02",
      titleKey: "stages.launch",
      descriptionKey: "ops.monitoring",
      fallbackTitle: "Пусконаладка и передача",
      fallbackDescription: "Проверка датчиков, тестов и передача в эксплуатацию.",
      layers: [
        { id: "l3", labelKey: "stages.launch", fallbackLabel: "Запуск" },
        { id: "l4", labelKey: "ops.monitoring", fallbackLabel: "Мониторинг и управление", operationId: "monitoring" },
      ],
    },
  ],
  curator: [
    {
      id: "cur-01",
      stepCode: "01",
      titleKey: "roles.curator",
      descriptionKey: "roles.curatorNote",
      fallbackTitle: "Куратор — надзор за строительством",
      fallbackDescription: "Контроль отклонений по этапам и верификация документации.",
      layers: [
        { id: "l1", labelKey: "docs.dashboards", fallbackLabel: "Дашборды", docId: "dashboards" },
        { id: "l2", labelKey: "ops.statistics", fallbackLabel: "Статистика и рекомендации", operationId: "statistics" },
      ],
    },
  ],
};