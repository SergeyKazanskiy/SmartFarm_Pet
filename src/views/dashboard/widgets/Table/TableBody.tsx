import {Fragment,memo} from "react";
import {TableJsonConfig,TableRow} from "./table-types";
import {renderTableCell} from "./table-renderers";
import {getAlignClass} from "./table-utils";
import clsx from "clsx";

interface TableBodyProps<T extends TableRow> {
  config: TableJsonConfig<T>;
  rows: T[];
  expandedRows: Set<unknown>;
  onToggleExpand: (key: unknown) => void;
}

function TableBodyComponent<T extends TableRow>({
  config,
  rows,
  expandedRows,
  onToggleExpand
}:TableBodyProps<T>) {
  const columns = config.columns.filter(c => c.visible !== false);

  return (
    <tbody>
      {rows.length === 0 && (
        <tr>
          <td colSpan={columns.length} className="px-4 py-8 text-center text-slate-500">
            Нет данных
          </td>
        </tr>
      )}

      {rows.map(row => {
        const key = row[config.rowKey];
        const expanded = expandedRows.has(key);
        const rowClassName = config.rowConditions ?.find(c => c.when(row)) ?.className;

        return (
          <Fragment key={String(key)}>
            <tr
              className={clsx(
                "border-t transition-colors hover:bg-blue-50 cursor-pointer",
                config.striped && "odd:bg-white even:bg-slate-50",
                rowClassName
              )}
              onClick={() => config.rowExpandRenderer && onToggleExpand(key)}
            >
              {columns.map(col => (
                <td
                  key={String(col.field)}
                  className={`${getAlignClass(col.align)} px-3 py-2`}
                >
                  {renderTableCell(col,row)}
                </td>
              ))}
            </tr>

            {expanded && config.rowExpandRenderer && (
              <tr className="border-b bg-slate-50">
                <td colSpan={columns.length} className="p-4">
                  {config.rowExpandRenderer(row)}
                </td>
              </tr>
            )}
          </Fragment>
        );
      })}
    </tbody>
  );
}

export const TableBody = memo(TableBodyComponent) as typeof TableBodyComponent;

