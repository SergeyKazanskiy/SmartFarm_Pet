import React from "react";
import Dashboard from "../Dashboard"
import dashboardConfig from "./dashboard.config2.json";

// Данные, полученные с сервера из DataSource API
const dataSources = {
    "ds_production_summary": [
      { "shift": "Зміна 1 (08:00)", "planned_tons": 120, "actual_tons": 118, "defects_pcs": 2, "total_cost": 420000 },
      { "shift": "Зміна 2 (16:00)", "planned_tons": 110, "actual_tons": 125, "defects_pcs": 5, "total_cost": 435000 },
      { "shift": "Зміна 3 (00:00)", "planned_tons": 120, "actual_tons": 102, "defects_pcs": 1, "total_cost": 390000 }
    ],
    "ds_equipment_status": [
      { "line_name": "Лінія проката №1", "status": "В роботі", "load_pct": 92, "oee": 89.4 },
      { "line_name": "Лінія проката №2", "status": "Аварія", "load_pct": 0, "oee": 12.0 },
      { "line_name": "Ливарний цех №1", "status": "В роботі", "load_pct": 85, "oee": 84.1 },
      { "line_name": "Ливарний цех №2", "status": "Обслуговування", "load_pct": 35, "oee": 42.5 },
      { "line_name": "Пакувальна лінія", "status": "Простой", "load_pct": 10, "oee": 60.0 }
    ]
};



export function DashboardSection() {
  return (
    <Dashboard
      config={dashboardConfig as any}
      dataSources={dataSources}
    />
  );
}