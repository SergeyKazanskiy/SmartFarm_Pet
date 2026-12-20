import {RowKey,TableColumnConfig,TableRow} from "./table-types";


export function filterRows<T extends TableRow>(
  rows:T[],
  columns:TableColumnConfig<T>[],
  search:string
) {
  const query = search.trim().toLowerCase();
  if(!query) return rows;

  const searchable = columns.filter(c => c.searchable !== false);

  return rows.filter(row =>
    searchable.some(col => {
      const value = row[col.field];
      return value != null && String(value).toLowerCase().includes(query);
    })
  );
}

export function sortRows<T extends TableRow>(
  rows:T[],
  field:RowKey<T> | null,
  dir:"asc"|"desc"
) {
  if(!field) return rows;

  return [...rows].sort((a,b) => {
    const av = a[field];
    const bv = b[field];

    if(av == null && bv == null) return 0;
    if(av == null) return 1;
    if(bv == null) return -1;

    if(typeof av === "number" && typeof bv === "number")
      return dir === "asc" ? av - bv : bv - av;

    if(av instanceof Date && bv instanceof Date)
      return dir === "asc"
        ? av.getTime() - bv.getTime()
        : bv.getTime() - av.getTime();

    const cmp = String(av).localeCompare(String(bv),"uk",{numeric:true,sensitivity:"base"});
    return dir === "asc" ? cmp : -cmp;
  });
}

export function paginateRows<T>(rows:T[],page:number,pageSize:number) {
  const start = (page - 1) * pageSize;
  return rows.slice(start,start + pageSize);
}

export const ALIGN_CLASS = {
  left: "text-left",
  center: "text-center",
  right: "text-right"
} as const;

export function getAlignClass(align: "left" | "center" | "right" = "left") {
  return ALIGN_CLASS[align];
}

