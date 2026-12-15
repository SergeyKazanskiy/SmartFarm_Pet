export const dataSources = {
    // --- ПРОИЗВОДСТВО ---
    // Q-PROD-01-01: Выработка по сменам
    "Q-PROD-01-01": [
      { shift: "Смена 1 (Дневная)", planned: 120, actual: 115, defects: 2, cost: 450000 },
      { shift: "Смена 2 (Ночная)", planned: 130, actual: 132, defects: 0, cost: 480000 },
      { shift: "Смена 3 (Дневная)", planned: 120, actual: 108, defects: 4, cost: 430000 },
      { shift: "Смена 4 (Ночная)", planned: 125, actual: 125, defects: 1, cost: 465000 },
    ],
  
    // Q-PROD-01-02: Эффективность оборудования (OEE)
    "Q-PROD-01-02": [
      { equipment: "Линия штамповки #1", availability: 92.5, performance: 88.0, quality: 98.2, oee: 79.9 },
      { equipment: "Линия штамповки #2", availability: 85.0, performance: 91.5, quality: 96.0, oee: 74.7 },
      { equipment: "Токарный ЧПУ станок A3", availability: 96.0, performance: 95.0, quality: 99.1, oee: 90.4 },
      { equipment: "Роботизированная сварка", availability: 78.0, performance: 82.0, quality: 94.5, oee: 60.4 },
    ],
  
    // Q-PROD-01-03: Анализ брака по категориям
    "Q-PROD-01-03": [
      { category: "Геометрические отклонения", count: 42, impactCost: 185000, percentage: 45.2 },
      { category: "Дефекты покрытия", count: 28, impactCost: 92000, percentage: 30.1 },
      { category: "Трещины и микропоры", count: 14, impactCost: 140000, percentage: 15.1 },
      { category: "Прочее", count: 9, impactCost: 25000, percentage: 9.6 },
    ],
  
  
    // --- ТОиР (РЕМОНТ И ОБСЛУЖИВАНИЕ) ---
    // Q-TOIR-02-01: Статус заявок на ремонт
    "Q-TOIR-02-01": [
      { category: "Аварийный ремонт", statusNew: 3, inProgress: 5, completed: 18, avgTimeHours: 2.4 },
      { category: "Плановое ТО", statusNew: 12, inProgress: 8, completed: 45, avgTimeHours: 6.0 },
      { category: "Модернизация", statusNew: 2, inProgress: 3, completed: 4, avgTimeHours: 32.5 },
    ],
  
    // Q-TOIR-02-02: Надежность оборудования (MTBF / MTTR)
    "Q-TOIR-02-02": [
      { system: "Гидравлические системы", mtbfHours: 340, mttrHours: 3.2, downtimeHours: 14.5 },
      { system: "Электроприводы и ЧПУ", mtbfHours: 520, mttrHours: 1.8, downtimeHours: 8.0 },
      { system: "Конвейерные линии", mtbfHours: 210, mttrHours: 4.5, downtimeHours: 28.0 },
      { system: "Компрессорный цех", mtbfHours: 890, mttrHours: 2.1, downtimeHours: 4.2 },
    ],
  
    // Q-TOIR-02-03: Затраты на запчасти и ТМЦ
    "Q-TOIR-02-03": [
      { month: "Январь", budget: 1200000, actualCost: 1150000, criticalStockItems: 4 },
      { month: "Февраль", budget: 1200000, actualCost: 1380000, criticalStockItems: 2 },
      { month: "Март", budget: 1250000, actualCost: 1210000, criticalStockItems: 7 },
      { month: "Апрель", budget: 1300000, actualCost: 1290000, criticalStockItems: 1 },
    ],
  
  
    // --- СТРОИТЕЛЬСТВО ---
    // Q-BLD-03-01: Освоение бюджета и КС-2/КС-3
    "Q-BLD-03-01": [
      { object: "Корпус А (Цех)", plannedBudget: 45000000, actualSpent: 38200000, ksSigned: 35000000, completionPct: 84.8 },
      { object: "Складской комплекс", plannedBudget: 22000000, actualSpent: 21800000, ksSigned: 21000000, completionPct: 99.1 },
      { object: "Административный блок", plannedBudget: 15000000, actualSpent: 8400000, ksSigned: 6500000, completionPct: 56.0 },
    ],
  
    // Q-BLD-03-02: График выполнения работ (ГПР)
    "Q-BLD-03-02": [
      { stage: "Нулевой цикл и фундамент", daysPlanned: 45, daysActual: 48, status: "Завершен", delayDays: 3 },
      { stage: "Монтаж металлоконструкций", daysPlanned: 60, daysActual: 55, status: "Завершен", delayDays: -5 },
      { stage: "Ограждающие конструкции", daysPlanned: 30, daysActual: 28, status: "В работе", delayDays: 0 },
      { stage: "Инженерные сети", daysPlanned: 40, daysActual: 15, status: "В работе", delayDays: 4 },
    ],
  
    // Q-BLD-03-03: Техника и спецтранспорт на объектах
    "Q-BLD-03-03": [
      { site: "Площадка #1 (Север)", totalUnits: 14, activeUnits: 11, idleUnits: 2, repairUnits: 1, utilizationPct: 78.5 },
      { site: "Площадка #2 (Юг)", totalUnits: 8, activeUnits: 8, idleUnits: 0, repairUnits: 0, utilizationPct: 100.0 },
    ],
  
  
    // --- БИЗНЕС-АНАЛИТИКА И СВОДНЫЕ ПОКАЗАТЕЛИ (BI) ---
    // Q-BI-04-01: Сводный P&L по направлениям
    "Q-BI-04-01": [
      { division: "Производственные операции", revenue: 145000000, opex: 98000000, ebitda: 47000000, marginPct: 32.4 },
      { division: "Строительные подряды", revenue: 82000000, opex: 69000000, ebitda: 13000000, marginPct: 15.8 },
      { division: "Сервисное обслуживание (ТОиР)", revenue: 24000000, opex: 16500000, ebitda: 7500000, marginPct: 31.2 },
    ],
  
    // Q-BI-04-02: KPI эффективного использования ресурсов
    "Q-BI-04-02": [
      { kpiName: "Общая производительность труда", target: 850000, current: 892000, unit: "руб/чел/мес", trend: "up" },
      { kpiName: "Коэффициент аварийности оборудования", target: 2.0, current: 1.4, unit: "%", trend: "down" },
      { kpiName: "Исполнение сроков ГПР", target: 95.0, current: 91.2, unit: "%", trend: "down" },
      { kpiName: "Оборачиваемость запасов ТМЦ", target: 45, current: 38, unit: "дней", trend: "up" },
    ]
  };