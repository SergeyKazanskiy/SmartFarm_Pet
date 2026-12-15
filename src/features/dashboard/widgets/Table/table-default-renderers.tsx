import {registerFormatter, registerWidget} from "./table-renderers";
import {StatusWidget, ProgressWidget} from "./table-types";

const STATUS_CLASS = {
    success:"bg-green-50 text-green-700 border border-green-200",
    warning:"bg-yellow-50 text-yellow-700 border border-yellow-200",
    danger:"bg-red-50 text-red-700 border border-red-200",
    info:"bg-blue-50 text-blue-700 border border-blue-200",
    neutral:"bg-slate-50 text-slate-700 border border-slate-200"
} as const;

registerFormatter("text",v => String(v ?? ""));

registerFormatter("number",v =>
  Number(v).toLocaleString()
);

registerFormatter("currency",v =>
  Number(v).toLocaleString(undefined,{
    minimumFractionDigits:2,
    maximumFractionDigits:2
  })
);

registerFormatter("percent",v =>
  `${Number(v)}%`
);

registerFormatter("date",v =>
  new Date(String(v)).toLocaleDateString()
);

registerFormatter("datetime",v =>
  new Date(String(v)).toLocaleString()
);

registerFormatter("boolean",v =>
  v ? "Да" : "Нет"
);

registerWidget("badge",(value) => (
  <span className="inline-flex rounded bg-slate-200 px-2 py-1 text-xs">
    {String(value)}
  </span>
));

registerWidget("status",(value,widget) => {
    const w = widget as StatusWidget;
    const status = w.statusMap?.[String(value)] ?? "neutral";
  
    return (
      <span className={`inline-flex rounded px-2 py-1 text-xs font-medium ${STATUS_CLASS[status]}`}>
        {String(value)}
      </span>
    );
  });

registerWidget("progress",(value,widget) => {
    const w = widget as ProgressWidget;
    const max = w.max ?? 100;
    const percent = Math.max(0,Math.min(100,Number(value) / max * 100));

  return (
    <div className="flex items-center gap-2">
      <div className="h-2 flex-1 rounded bg-slate-200">
        <div className="h-2 rounded bg-blue-500" style={{width:`${percent}%`}}/>
      </div>
      <span className="text-xs">{Math.round(percent)}%</span>
    </div>
  );
});

