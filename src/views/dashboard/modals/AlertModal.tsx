import React, { useEffect, useState } from "react";
import { useDashboardContext } from "../views/DashboardContext";
import { AlertModalContent } from "../types/dashboard";
import { X, AlertTriangle, Check, FileText, User } from "../components/icons";

export const AlertModal = () => {
  const { activeModalId, closeModal } = useDashboardContext();
  const [data, setData] = useState<AlertModalContent | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!activeModalId) {
      setData(null);
      return;
    }

    setLoading(true);
    // Имитация fetch сервера по modalId
    setTimeout(() => {
      setData({
        title: "Критический дефицит сырья",
        description: "На складе №2 остаток стального швеллера 12П ниже минимального суточного запаса.",
        severity: "danger",
        reasons: ["Задержка поставки №TRK-8810", "Увеличенный расход в смене №1"],
        recommendations: [
          "Перенаправить резерв из цеха №4",
          "Связаться с логистом по доставке TRK-8810",
        ],
        responsibles: [
          { name: "Иванов И.И.", role: "Начальник снабжения" },
          { name: "Петров В.С.", role: "Мастер смены" },
        ],
        documents: [{ id: "doc-1", title: "Накладная_TRK-8810.pdf", url: "#" }],
      });
      setLoading(false);
    }, 250);
  }, [activeModalId]);

  if (!activeModalId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-2 text-red-400 font-semibold">
            <AlertTriangle className="h-5 w-5" />
            <h3>{loading ? "Загрузка данных..." : data?.title}</h3>
          </div>
          <button onClick={closeModal} className="p-1 hover:text-slate-400 text-slate-500">
            <X className="h-5 w-5" />
          </button>
        </div>

        {loading || !data ? (
          <div className="h-40 flex items-center justify-center text-xs text-slate-500 animate-pulse">
            Получение информации с сервера...
          </div>
        ) : (
          <div className="space-y-4 text-xs">
            <p className="text-slate-300 leading-relaxed">{data.description}</p>

            {data.reasons && (
              <div>
                <div className="font-semibold text-slate-400 mb-1">Причины:</div>
                <ul className="list-disc pl-4 space-y-1 text-slate-300">
                  {data.reasons.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            )}

            {data.recommendations && (
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <div className="font-semibold text-cyan-400 mb-1">Рекомендуемые действия:</div>
                <ul className="space-y-1 text-slate-300">
                  {data.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-3">
              {data.responsibles && (
                <div>
                  <div className="font-semibold text-slate-400 mb-1">Ответственные:</div>
                  {data.responsibles.map((resp, i) => (
                    <div key={i} className="flex items-center gap-1 text-slate-300">
                      <User className="h-3 w-3 text-slate-500" />
                      {resp.name} ({resp.role})
                    </div>
                  ))}
                </div>
              )}

              {data.documents && (
                <div>
                  <div className="font-semibold text-slate-400 mb-1">Документы:</div>
                  {data.documents.map((doc) => (
                    <a key={doc.id} href={doc.url} className="flex items-center gap-1 text-cyan-400 hover:underline">
                      <FileText className="h-3 w-3" />
                      {doc.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
              <button onClick={closeModal} className="px-4 py-1.5 rounded-lg border border-slate-800 hover:bg-slate-800 text-slate-300">
                Закрыть
              </button>
              <button onClick={closeModal} className="px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium">
                Перейти к задаче
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};