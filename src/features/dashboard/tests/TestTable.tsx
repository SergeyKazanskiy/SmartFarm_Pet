import React from "react";
import { Table } from "../widgets/Table";
import { TableJsonConfig } from "../widgets/Table/types";


interface EquipmentRow {
  id: number;
  name: string;
  workshop: string;
  status: string;
  progress: number;
  quantity: number;
  price: number;
}

const data: EquipmentRow[] = [
  { id: 1, name: "Компрессор Atlas Copco", workshop: "Цех №1", status: "Работает", progress: 100, quantity: 3, price: 125000 },
  { id: 2, name: "Печь плавильная", workshop: "Литейный", status: "Ремонт", progress: 42, quantity: 1, price: 980000 },
  { id: 3, name: "Конвейер", workshop: "Цех №2", status: "Остановлен", progress: 5, quantity: 7, price: 320000 },
  { id: 4, name: "Линия упаковки", workshop: "Склад", status: "Работает", progress: 87, quantity: 2, price: 560000 },
  { id: 5, name: "Погрузчик", workshop: "Склад", status: "Предупреждение", progress: 65, quantity: 4, price: 420000 },
];

const config: TableJsonConfig<EquipmentRow> = {
  type: "Table",
  title: "Оборудование предприятия",
  subtitle: "Демонстрация всех возможностей таблицы",
  dataSource: "equipment",
  rowKey: "id",
  pageSize: 3,
  enableSearch: true,
  enableExport: true,
  columns: [
    { field: "id", title: "ID", width: 70, align: "center", sortable: true },
    { field: "name", title: "Оборудование", sortable: true, summary: "COUNT", width: 260 },
    { field: "workshop", title: "Цех", width: 160, sortable: true },
    { field: "status", title: "Статус", width: 200, widget: { type: "status",
        statusMap: { Работает: "success", Ремонт: "warning", Остановлен: "danger", Предупреждение: "info" } },
    },
    { field: "progress", title: "Готовность", width: 180, align: "right", summary: "AVG",
      widget: { type: "progress", max: 100 },
    },
    { field: "quantity", title: "Количество", align: "right", summary: "SUM" },
    { field: "price", title: "Стоимость", align: "right", formatter: "currency", sortable: true, summary: "SUM" },
  ],

  rowActions: [
    { id: "edit", label: "Редактировать",
      onClick: (row) => {
        alert(`Редактирование: ${row.name}`);
      },
    },
    { id: "delete", label: "Удалить",
      onClick: (row) => {
        alert(`Удаление: ${row.name}`);
      },
    },
  ],

  rowConditions: [
    {
      when: row => row.status === "Работает",
      className: "bg-indicator-success/10"
    },
    {
      when: row => row.status === "Предупреждение",
      className: "bg-indicator-warning/10"
    },
    {
      when: row => row.status === "Ремонт",
      className: "bg-indicator-danger/10"
    }
  ],

  rowExpandRenderer: (row) => (
    <div className="space-y-2 text-sm">
      <div><b>ID:</b> {row.id}</div>
      <div><b>Оборудование:</b> {row.name}</div>
      <div><b>Цех:</b> {row.workshop}</div>
      <div><b>Статус:</b> {row.status}</div>
      <div><b>Количество:</b> {row.quantity}</div>
      <div><b>Стоимость:</b> {row.price.toLocaleString()} ₴</div>
    </div>
  ),
};

const dataSources = {
  equipment: data
};

export default function TableTestPage() {
  return (
      <Table config={config} dataSources={dataSources}/>
  );
}