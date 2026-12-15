import {memo,ChangeEvent} from "react";
import {Download,Search} from "../../components/icons";
import {TableJsonConfig,TableRow} from "./table-types";


interface TableToolbarProps<T extends TableRow> {
  config: TableJsonConfig<T>;
  search: string;
  onSearch: (value:string) => void;
}

function TableToolbarComponent<T extends TableRow>({ config, search, onSearch }:TableToolbarProps<T>) {

  const handleChange = (e:ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value);
  };

  return (
    <div className="flex items-center justify-between gap-4 border-b bg-slate-50 px-4 py-3">
      <div>
        {config.title && <h2 className="text-lg font-semibold">{config.title}</h2>}
        {config.subtitle && <div className="text-sm text-slate-500">{config.subtitle}</div>}
      </div>

      <div className="flex items-center gap-2">
        {config.enableSearch && (
          <div className="relative">
            <input
              value={search}
              onChange={handleChange}
              placeholder="Поиск..."
              className="rounded border py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"/>
          </div>
        )}

        {config.enableExport && (
          <button className="flex items-center gap-2 rounded border bg-white px-3 py-2 hover:bg-slate-100">
            <Download size={16}/>
            Экспорт
          </button>
        )}
      </div>
    </div>
  );
}

export const TableToolbar = memo(TableToolbarComponent) as typeof TableToolbarComponent;
