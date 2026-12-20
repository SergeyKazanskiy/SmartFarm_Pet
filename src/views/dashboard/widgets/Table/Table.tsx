import {memo,useEffect,useMemo,useState} from "react";
import clsx from "clsx";
import {RowKey,TableProps,TableRow} from "./table-types";
import {TableToolbar} from "./TableToolbar";
import {TableHeader} from "./TableHeader";
import {TableBody} from "./TableBody";
import {TableSummary} from "./TableSummary";
import {filterRows,paginateRows,sortRows} from "./table-utils";


function TableComponent<T extends TableRow>({ config, dataSources, loading, error, className }:TableProps<T>) {
  const [search,setSearch]=useState("");
  const [sortField,setSortField] = useState<RowKey<T> | null>(null);
  const [sortDir,setSortDir]=useState<"asc"|"desc">("asc");
  const [page,setPage]=useState(1);
  const [expandedRows,setExpandedRows]=useState(new Set<unknown>());

  const rows=useMemo(
    ()=>dataSources[config.dataSource]??[],
    [dataSources,config.dataSource]
  );

  const filteredRows=useMemo(
    ()=>filterRows(rows,config.columns,search),
    [rows,config.columns,search]
  );

  const sortedRows=useMemo(
    ()=>sortRows(filteredRows, sortField, sortDir),
    [filteredRows, sortField, sortDir]
  );

  const pageSize=config.pageSize??50;
  const totalPages=Math.max(1,Math.ceil(sortedRows.length/pageSize));
  const currentPage = Math.min(page,totalPages);
  const start = (currentPage - 1) * pageSize;
  const end = Math.min(start + pageSize,sortedRows.length);

  const pageRows=useMemo(
    ()=>paginateRows(sortedRows,page,pageSize),
    [sortedRows,page,pageSize]
  );

  useEffect(()=>setPage(1),[search]);
  useEffect(()=>{if(page>totalPages)setPage(totalPages);},[page,totalPages]);

  const handleSort = (field:RowKey<T>) => {
    if(sortField===field){
      setSortDir(v => v === "asc" ? "desc" : "asc");
      return;
    }
    setSortField(field);
    setSortDir("asc");
  };

  const toggleExpand=(key:unknown)=>{
    setExpandedRows(prev=>{
      const next=new Set(prev);
      next.has(key)?next.delete(key):next.add(key);
      return next;
    });
  };

  if(error) return <div className="p-4 text-red-600">{error}</div>;
  if(loading) return <div className="p-4">Loading...</div>;

  return (
    <div className={clsx("rounded-lg border bg-white shadow-sm",className)}>
      <TableToolbar
        config={config}
        search={search}
        onSearch={setSearch}
      />

      <div className="overflow-x-auto">
        <table className="min-w-full table-fixed border-collapse">
          <TableHeader
            columns={config.columns}
            sortField={sortField}
            sortDir={sortDir}
            onSort={handleSort}
          />

          <TableBody
            config={config}
            rows={pageRows}
            expandedRows={expandedRows}
            onToggleExpand={toggleExpand}
          />

          <TableSummary
            columns={config.columns}
            rows={sortedRows}
          />
        </table>
      </div>

      {/* Пагинация */}
      <div className="flex items-center justify-between border-t bg-slate-50 px-4 py-2 text-xs text-slate-500">
        <span> {sortedRows.length === 0 ? "0 строк" : `${start + 1}–${end} из ${sortedRows.length}`} </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage(p => Math.max(1,p - 1))}
            disabled={currentPage === 1}
            className="flex h-7 w-7 items-center justify-center rounded border hover:bg-slate-100 disabled:opacity-40"
          >
            ◀
          </button>

          <span> {currentPage} / {totalPages} </span>

          <button
            type="button"
            onClick={() => setPage(p => Math.min(totalPages,p + 1))}
            disabled={currentPage === totalPages}
            className="flex h-7 w-7 items-center justify-center rounded border hover:bg-slate-100 disabled:opacity-40"
          >
            ▶
          </button>
        </div>
      </div>
    </div>
  );
}

export const Table = memo(TableComponent) as typeof TableComponent;
export default Table;

