import React from "react";
import { AlertCircle, BarChart2 } from "../../components/icons";

export const ChartLoading = () => (
  <div className="h-full w-full flex items-center justify-center bg-slate-900/50 rounded-lg animate-pulse p-6">
    <div className="w-full h-full border border-slate-800/80 rounded bg-slate-800/20" />
  </div>
);

export const ChartEmpty = ({ message = "Нет данных для отображения" }: { message?: string }) => (
  <div className="h-full w-full flex flex-col items-center justify-center p-6 text-slate-500">
    <BarChart2 className="h-10 w-10 mb-2 stroke-1 opacity-50" />
    <span className="text-xs">{message}</span>
  </div>
);

export const ChartError = ({ error }: { error: string }) => (
  <div className="h-full w-full flex flex-col items-center justify-center p-6 text-red-400 bg-red-500/5 rounded-lg border border-red-500/20">
    <AlertCircle className="h-8 w-8 mb-2" />
    <span className="text-xs font-medium">{error}</span>
  </div>
);