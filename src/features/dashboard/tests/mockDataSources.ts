// Моковые данные для всех 8 дашбордов.
// Ключ — dataSource из конфигов; значение — массив строк.
// Поля в строках соответствуют column.field / widget.field в конфигах.

export const dataSources: Record<string, Record<string, unknown>[]> = {

    // ═══════════════════════════════════════════════════════════════
    // DASH-PROD-01 — Производственные заказы
    // ═══════════════════════════════════════════════════════════════
    // 8 строк → COUNT = 8 (активные заказы)
    "Q-PROD-01-01": [
      { active_orders: 1, order_id: "PO-2026-001" },
      { active_orders: 1, order_id: "PO-2026-002" },
      { active_orders: 1, order_id: "PO-2026-003" },
      { active_orders: 1, order_id: "PO-2026-004" },
      { active_orders: 1, order_id: "PO-2026-005" },
      { active_orders: 1, order_id: "PO-2026-006" },
      { active_orders: 1, order_id: "PO-2026-007" },
      { active_orders: 1, order_id: "PO-2026-008" },
    ],
    // 2 строки → COUNT = 2 (просроченные заказы)
    "Q-PROD-01-02": [
      { overdue_orders: 1, order_id: "PO-2026-004" },
      { overdue_orders: 1, order_id: "PO-2026-009" },
    ],
    // Pie: распределение по статусам
    "Q-PROD-01-03": [
      { status_id: "В работе",         order_count: 12 },
      { status_id: "Завершён",         order_count: 28 },
      { status_id: "Приостановлен",    order_count: 3 },
      { status_id: "Просрочен",        order_count: 5 },
    ],
    // Table: реестр активных заказов
    "Q-PROD-01-04": [
      { production_order_id: "PO-2026-001", bom_name: "Корпус редуктора",   routing_name: "Маршрут А", planned_quantity: 120, planned_start_date: "2026-07-01", planned_end_date: "2026-07-10", status_id: "В работе" },
      { production_order_id: "PO-2026-002", bom_name: "Вал приводной",      routing_name: "Маршрут Б", planned_quantity: 80,  planned_start_date: "2026-07-02", planned_end_date: "2026-07-12", status_id: "В работе" },
      { production_order_id: "PO-2026-003", bom_name: "Крышка подшипника",  routing_name: "Маршрут А", planned_quantity: 300, planned_start_date: "2026-07-03", planned_end_date: "2026-07-15", status_id: "Завершён" },
      { production_order_id: "PO-2026-004", bom_name: "Шестерня",           routing_name: "Маршрут В", planned_quantity: 200, planned_start_date: "2026-07-04", planned_end_date: "2026-07-14", status_id: "Просрочен" },
      { production_order_id: "PO-2026-005", bom_name: "Фланец",             routing_name: "Маршрут А", planned_quantity: 50,  planned_start_date: "2026-07-05", planned_end_date: "2026-07-13", status_id: "В работе" },
      { production_order_id: "PO-2026-006", bom_name: "Крышка боковая",     routing_name: "Маршрут Б", planned_quantity: 90,  planned_start_date: "2026-07-06", planned_end_date: "2026-07-14", status_id: "В работе" },
      { production_order_id: "PO-2026-007", bom_name: "Кронштейн",          routing_name: "Маршрут В", planned_quantity: 150, planned_start_date: "2026-07-07", planned_end_date: "2026-07-16", status_id: "В работе" },
      { production_order_id: "PO-2026-008", bom_name: "Прокладка",          routing_name: "Маршрут А", planned_quantity: 400, planned_start_date: "2026-07-08", planned_end_date: "2026-07-12", status_id: "Приостановлен" },
    ],
  
    // ═══════════════════════════════════════════════════════════════
    // DASH-PROD-08 — Перерасход материалов
    // ═══════════════════════════════════════════════════════════════
    // 4 строки → COUNT = 4 (позиций с перерасходом)
    "Q-PROD-08-02": [
      { overrun_items_count: 1, item: "Сталь 45" },
      { overrun_items_count: 1, item: "Сталь 20Х" },
      { overrun_items_count: 1, item: "Чугун СЧ15" },
      { overrun_items_count: 1, item: "Сталь 40Х" },
    ],
    // Column: план vs факт vs перерасход по заказам
    "Q-PROD-08-01": [
      { production_order_id: "PO-001", planned_quantity: 100, actual_quantity: 112, overrun_quantity:  12 },
      { production_order_id: "PO-002", planned_quantity: 80,  actual_quantity: 85,  overrun_quantity:   5 },
      { production_order_id: "PO-003", planned_quantity: 200, actual_quantity: 195, overrun_quantity:  -5 },
      { production_order_id: "PO-004", planned_quantity: 150, actual_quantity: 165, overrun_quantity:  15 },
      { production_order_id: "PO-005", planned_quantity: 60,  actual_quantity: 60,  overrun_quantity:   0 },
      { production_order_id: "PO-006", planned_quantity: 90,  actual_quantity: 102, overrun_quantity:  12 },
    ],
  
    // ═══════════════════════════════════════════════════════════════
    // DASH-PROD-07 — Загруженность рабочих центров
    // ═══════════════════════════════════════════════════════════════
    // Bar: часы загрузки по рабочим центрам
    "Q-PROD-07-01": [
      { work_center_name: "WC-1 (Токарный)",      busy_hours: 142 },
      { work_center_name: "WC-2 (Фрезерный)",     busy_hours: 118 },
      { work_center_name: "WC-3 (Сборочный)",     busy_hours: 96 },
      { work_center_name: "WC-4 (Шлифовальный)",  busy_hours: 64 },
      { work_center_name: "WC-5 (Упаковочный)",   busy_hours: 45 },
    ],
    // Table: выполненные операции
    "Q-PROD-07-02": [
      { work_center_name: "WC-1 (Токарный)",     operation_name: "Точение вала",       performed_by_employee_id: "EMP-101", start_time: "2026-07-15 08:00", end_time: "2026-07-15 12:30", status_id: "Выполнено" },
      { work_center_name: "WC-1 (Токарный)",     operation_name: "Точение втулки",     performed_by_employee_id: "EMP-102", start_time: "2026-07-15 13:00", end_time: "2026-07-15 16:45", status_id: "Выполнено" },
      { work_center_name: "WC-2 (Фрезерный)",    operation_name: "Фрезеровка паза",    performed_by_employee_id: "EMP-103", start_time: "2026-07-15 09:00", end_time: "2026-07-15 11:15", status_id: "Выполнено" },
      { work_center_name: "WC-2 (Фрезерный)",    operation_name: "Фрезеровка кромки",  performed_by_employee_id: "EMP-104", start_time: "2026-07-15 14:00", end_time: "2026-07-15 17:30", status_id: "В работе" },
      { work_center_name: "WC-3 (Сборочный)",    operation_name: "Сборка узла",        performed_by_employee_id: "EMP-105", start_time: "2026-07-15 08:30", end_time: "2026-07-15 13:00", status_id: "Выполнено" },
      { work_center_name: "WC-4 (Шлифовальный)", operation_name: "Шлифовка вала",      performed_by_employee_id: "EMP-106", start_time: "2026-07-15 10:00", end_time: "2026-07-15 12:00", status_id: "В работе" },
      { work_center_name: "WC-5 (Упаковочный)",  operation_name: "Упаковка партии",    performed_by_employee_id: "EMP-107", start_time: "2026-07-15 15:00", end_time: "2026-07-15 17:00", status_id: "Выполнено" },
    ],
  
    // ═══════════════════════════════════════════════════════════════
    // DASH-PROD-06 — Анализ технологических параметров
    // ═══════════════════════════════════════════════════════════════
    // 5 строк → COUNT = 5 (отклонений за период)
    "Q-PROD-06-02": [
      { deviations_count: 1, param: "Температура" },
      { deviations_count: 1, param: "Время выдержки" },
      { deviations_count: 1, param: "Сила тока" },
      { deviations_count: 1, param: "Давление" },
      { deviations_count: 1, param: "Скорость подачи" },
    ],
    // Table: операции с отклонениями
    "Q-PROD-06-01": [
      { execution_id: "EX-001", operation_name: "Термообработка",      parameter_name: "Температура",     measured_value: 855, target_value: 820, tolerance: 20, start_time: "2026-07-15 10:00" },
      { execution_id: "EX-002", operation_name: "Термообработка",      parameter_name: "Время выдержки",  measured_value: 95,  target_value: 90,  tolerance: 5,  start_time: "2026-07-15 10:15" },
      { execution_id: "EX-003", operation_name: "Сварка",              parameter_name: "Сила тока",       measured_value: 180, target_value: 160, tolerance: 10, start_time: "2026-07-15 11:00" },
      { execution_id: "EX-004", operation_name: "Прессование",         parameter_name: "Давление",        measured_value: 50,  target_value: 45,  tolerance: 3,  start_time: "2026-07-15 12:30" },
      { execution_id: "EX-005", operation_name: "Обработка резанием",  parameter_name: "Скорость подачи", measured_value: 320, target_value: 300, tolerance: 15, start_time: "2026-07-15 14:00" },
      { execution_id: "EX-006", operation_name: "Термообработка",      parameter_name: "Температура",     measured_value: 848, target_value: 820, tolerance: 20, start_time: "2026-07-15 15:30" },
    ],
  
    // ═══════════════════════════════════════════════════════════════
    // DASH-PROD-05 — Контроль качества
    // ═══════════════════════════════════════════════════════════════
    // Одна строка → SUM = 4.2 → "+4.2%" (format percent)
    "Q-PROD-05-01": [{ fail_rate_percent: 4.2 }],
    // Pie: годно / брак / условно годно
    "Q-PROD-05-02": [
      { quality_category: "Годно",           result_count: 185 },
      { quality_category: "Брак",            result_count: 12 },
      { quality_category: "Условно годно",   result_count: 8 },
    ],
    // Heatmap (1D): брак по рабочим центрам
    "Q-PROD-05-03": [
      { work_center_name: "WC-1 (Токарный)",     defect_count: 5 },
      { work_center_name: "WC-2 (Фрезерный)",    defect_count: 3 },
      { work_center_name: "WC-3 (Сборочный)",    defect_count: 8 },
      { work_center_name: "WC-4 (Шлифовальный)", defect_count: 1 },
      { work_center_name: "WC-5 (Упаковочный)",  defect_count: 2 },
    ],
    // Table: операции с непройденным контролем
    "Q-PROD-05-04": [
      { execution_id: "EX-QC-001", operation_name: "Токарная обработка",  work_center_name: "WC-1 (Токарный)",     performed_by_employee_id: "EMP-101", quality_point_id: "QP-01", comment: "Отклонение по диаметру",      end_time: "2026-07-15 11:30" },
      { execution_id: "EX-QC-002", operation_name: "Фрезерная обработка", work_center_name: "WC-2 (Фрезерный)",    performed_by_employee_id: "EMP-103", quality_point_id: "QP-02", comment: "Задир на кромке",            end_time: "2026-07-15 12:45" },
      { execution_id: "EX-QC-003", operation_name: "Сборка узла",         work_center_name: "WC-3 (Сборочный)",    performed_by_employee_id: "EMP-105", quality_point_id: "QP-03", comment: "Несоосность",                end_time: "2026-07-15 14:00" },
      { execution_id: "EX-QC-004", operation_name: "Шлифовка",            work_center_name: "WC-4 (Шлифовальный)", performed_by_employee_id: "EMP-106", quality_point_id: "QP-04", comment: "Шероховатость выше нормы",   end_time: "2026-07-15 15:00" },
      { execution_id: "EX-QC-005", operation_name: "Сварка",              work_center_name: "WC-3 (Сборочный)",    performed_by_employee_id: "EMP-108", quality_point_id: "QP-05", comment: "Неравномерный шов",          end_time: "2026-07-15 15:45" },
    ],
  
    // ═══════════════════════════════════════════════════════════════
    // DASH-PROD-04 — Спецификации изделий (BOM)
    // ═══════════════════════════════════════════════════════════════
    // 4 строки → COUNT = 4 (спецификаций)
    "Q-PROD-04-01": [
      { bom_count: 1, bom_id: "BOM-001" },
      { bom_count: 1, bom_id: "BOM-002" },
      { bom_count: 1, bom_id: "BOM-003" },
      { bom_count: 1, bom_id: "BOM-004" },
    ],
    // Table: нормы расхода материалов
    "Q-PROD-04-02": [
      { bom_id: "BOM-001", bom_name: "Корпус редуктора",  material_id: "MAT-1001 (Сталь 45)",   consumption_rate: 12.5 },
      { bom_id: "BOM-001", bom_name: "Корпус редуктора",  material_id: "MAT-1002 (Сталь 20Х)",  consumption_rate: 4.0  },
      { bom_id: "BOM-002", bom_name: "Вал приводной",     material_id: "MAT-1001 (Сталь 45)",   consumption_rate: 8.2  },
      { bom_id: "BOM-003", bom_name: "Крышка подшипника", material_id: "MAT-1003 (Чугун СЧ15)", consumption_rate: 2.5  },
      { bom_id: "BOM-004", bom_name: "Шестерня",          material_id: "MAT-1004 (Сталь 40Х)",  consumption_rate: 3.8  },
      { bom_id: "BOM-004", bom_name: "Шестерня",          material_id: "MAT-1001 (Сталь 45)",   consumption_rate: 1.2  },
    ],
    // Bar: ТОП изделий по числу компонентов
    "Q-PROD-04-03": [
      { bom_name: "Корпус редуктора",  component_count: 18 },
      { bom_name: "Вал приводной",     component_count: 7 },
      { bom_name: "Крышка подшипника", component_count: 3 },
      { bom_name: "Шестерня",          component_count: 2 },
      { bom_name: "Фланец",            component_count: 4 },
      { bom_name: "Кронштейн",         component_count: 6 },
    ],
  
    // ═══════════════════════════════════════════════════════════════
    // DASH-PROD-03 — Технологическая матрица
    // ═══════════════════════════════════════════════════════════════
    // 7 строк → COUNT = 7 (всего операций)
    "Q-PROD-03-01": [
      { total_operations: 1, op_id: "OP-001" },
      { total_operations: 1, op_id: "OP-002" },
      { total_operations: 1, op_id: "OP-003" },
      { total_operations: 1, op_id: "OP-004" },
      { total_operations: 1, op_id: "OP-005" },
      { total_operations: 1, op_id: "OP-006" },
      { total_operations: 1, op_id: "OP-007" },
    ],
    // Table: операции и их ресурсные потребности
    "Q-PROD-03-02": [
      { operation_id: "OP-001", routing_name: "Маршрут А", sequence_no: 1, operation_name: "Отрезка заготовки",   work_center_name: "WC-1 (Токарный)",     resources_json: "worker: 1, machine: Пила" },
      { operation_id: "OP-002", routing_name: "Маршрут А", sequence_no: 2, operation_name: "Токарная обработка",  work_center_name: "WC-1 (Токарный)",     resources_json: "worker: 1, machine: ТВ-6" },
      { operation_id: "OP-003", routing_name: "Маршрут А", sequence_no: 3, operation_name: "Фрезеровка",          work_center_name: "WC-2 (Фрезерный)",    resources_json: "worker: 1, machine: ФС-400" },
      { operation_id: "OP-004", routing_name: "Маршрут Б", sequence_no: 1, operation_name: "Токарная обработка",  work_center_name: "WC-1 (Токарный)",     resources_json: "worker: 1, machine: ТВ-6" },
      { operation_id: "OP-005", routing_name: "Маршрут Б", sequence_no: 2, operation_name: "Шлифовка",            work_center_name: "WC-4 (Шлифовальный)", resources_json: "worker: 1, machine: Шлифстанок" },
      { operation_id: "OP-006", routing_name: "Маршрут В", sequence_no: 1, operation_name: "Сборка",              work_center_name: "WC-3 (Сборочный)",    resources_json: "worker: 2, machine: Инструмент" },
      { operation_id: "OP-007", routing_name: "Маршрут В", sequence_no: 2, operation_name: "Упаковка",            work_center_name: "WC-5 (Упаковочный)",  resources_json: "worker: 1, machine: Линия" },
    ],
    // Pie: доля операций с контролем качества
    "Q-PROD-03-03": [
      { category: "С контролем качества",    operation_count: 4 },
      { category: "Без контроля качества",   operation_count: 3 },
    ],
  
    // ═══════════════════════════════════════════════════════════════
    // DASH-PROD-02 — Выполнение нарядов в срок
    // ═══════════════════════════════════════════════════════════════
    // Одна строка → SUM = 87.5 → "+87.5%" (format percent)
    "Q-PROD-02-01": [{ on_time_percent: 87.5 }],
    // Bar: ТОП отклонений по нарядам
    "Q-PROD-02-02": [
      { work_order_id: "WO-001", deviation_hours:  2.5 },
      { work_order_id: "WO-002", deviation_hours:  0.5 },
      { work_order_id: "WO-003", deviation_hours:  4.0 },
      { work_order_id: "WO-004", deviation_hours: -1.0 },
      { work_order_id: "WO-005", deviation_hours:  3.2 },
      { work_order_id: "WO-006", deviation_hours:  1.8 },
    ],
    // Line: динамика завершения нарядов по неделям
    "Q-PROD-02-03": [
      { week_start: "2026-06-16", completed_orders: 24 },
      { week_start: "2026-06-23", completed_orders: 31 },
      { week_start: "2026-06-30", completed_orders: 28 },
      { week_start: "2026-07-07", completed_orders: 35 },
      { week_start: "2026-07-14", completed_orders: 22 },
      { week_start: "2026-07-21", completed_orders: 30 },
    ],
  };