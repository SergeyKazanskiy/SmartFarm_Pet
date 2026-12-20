import {memo} from "react";
import {SummaryType,TableColumnConfig,TableRow} from "./table-types";


interface TableSummaryProps<T extends TableRow> {
  columns: TableColumnConfig<T>[];
  rows: T[];
}

function calcSummary<T extends TableRow>(rows:T[],field:keyof T,type:SummaryType) {
  const values = rows.map(r => r[field]).filter(v => v != null);

  switch(type) {
    case "COUNT": return values.length;
    case "SUM": return values.reduce((s,v) => s + Number(v),0);
    case "AVG": return values.length ? values.reduce((s,v) => s + Number(v),0) / values.length : 0;
    case "MIN": return values.length ? Math.min(...values.map(Number)) : "";
    case "MAX": return values.length ? Math.max(...values.map(Number)) : "";
    case "FIRST": return values[0] ?? "";
    case "LAST": return values.at(-1) ?? "";
    default: return "";
  }
}

function TableSummaryComponent<T extends TableRow>({
  columns,
  rows
}:TableSummaryProps<T>) {
  const visibleColumns = columns.filter(c => c.visible !== false);
  if(!visibleColumns.some(c => c.summary)) return null;

  return (
    <tfoot className="bg-slate-100 border-t font-semibold">
      <tr>
        {visibleColumns.map(col => (
          <td
            key={String(col.field)}
            className={`px-3 py-2 text-${col.align ?? "left"}`}
          >
            {col.summary
              ? String(calcSummary(rows,col.field,col.summary))
              : ""}
          </td>
        ))}
      </tr>
    </tfoot>
  );
}

export const TableSummary = memo(TableSummaryComponent) as typeof TableSummaryComponent;

