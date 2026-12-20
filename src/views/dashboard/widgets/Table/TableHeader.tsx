import {memo} from "react";
import {ArrowUp, ArrowDown, ChevronsUpDown} from "../../components/icons";
import {ColumnAlign, RowKey, TableColumnConfig, TableRow} from "./table-types";
import {getAlignClass} from "./table-utils";

interface TableHeaderProps<T extends TableRow> {
  columns: TableColumnConfig<T>[];
  sortField: RowKey<T> | null;
  sortDir: "asc" | "desc";
  onSort: (field: RowKey<T>) => void;
}

function TableHeaderComponent<T extends TableRow>({
  columns,
  sortField,
  sortDir,
  onSort
}:TableHeaderProps<T>) {
  const visibleColumns = columns.filter(c => c.visible !== false);

  return (
    <thead className="bg-slate-50 border-b">
      <tr>
        {visibleColumns.map(col => (
          <th
            key={String(col.field)}
            style={{width: col.width}}
            className={`${getAlignClass(col.align)} px-3 py-2 font-medium text-slate-600`}
          >
            {col.sortable ? (
              <button
                className="inline-flex items-center gap-1"
                onClick={() => onSort(col.field)}
              >
                {col.title}
                <span className="text-slate-400">
                  {sortField === col.field ? (
                    sortDir === "asc"
                      ? <ArrowUp size={14}/>
                      : <ArrowDown size={14}/>
                  ) : (
                    <ChevronsUpDown size={14}/>
                  )}
                </span>
              </button>
            ) : col.title}
          </th>
        ))}
      </tr>
    </thead>
  );
}

export const TableHeader = memo(TableHeaderComponent) as typeof TableHeaderComponent;