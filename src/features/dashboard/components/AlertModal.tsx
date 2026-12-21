"use client";

import { useEffect, useState } from "react";
import { useDashboardContext } from "../stores/DashboardContext";
import { AlertModalContent } from "../types/dashboard";
import { useDashboardLabels } from "../hooks/useDashboardLabels";
import { X, AlertTriangle, Check, FileText, User } from "@/features/dashboard/components/icons";

/**
 * Глобальная модалка Alert: открывается при openModal(modalId),
 * контент грузится по modalId (сейчас — заглушка с имитацией fetch).
 * Рендерится один раз в Dashboard, живёт в контексте.
 */

export function AlertModal() {
  const { activeModalId, closeModal } = useDashboardContext();
  const labels = useDashboardLabels();

  const [data, setData] = useState<AlertModalContent | null>(null);
  const [loading, setLoading] = useState(false);

  // Загрузка контента при открытии
  useEffect(() => {
    if (!activeModalId) { setData(null); return; }

    setLoading(true);
    // TODO: заменить на реальный fetch по modalId
    const timer = setTimeout(() => {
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

    return () => clearTimeout(timer);
  }, [activeModalId]);

  if (!activeModalId) return null;

  return (
    // Оверлей
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      {/* Окно */}
      <div className="w-full max-w-xl rounded-[var(--radius-xl)] border border-border bg-surface p-6 text-foreground shadow-[var(--shadow-lg)]">

        {/* Шапка: иконка + заголовок + кнопка закрытия */}
        <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
          <div className="flex items-center gap-2 text-indicator-danger font-[var(--font-weight-semibold)]">
            <AlertTriangle className="h-5 w-5" />
            <h3>{loading ? labels.loadingData : data?.title}</h3>
          </div>
          <button onClick={closeModal} className="p-1 hover:text-foreground text-muted-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Тело: либо скелетон, либо контент */}
        {loading || !data ? (
          <div className="h-40 flex items-center justify-center text-xs text-muted-foreground animate-pulse">
            {labels.fetching}
          </div>
        ) : (
          <div className="space-y-4 text-xs">
            {/* Описание */}
            <p className="text-foreground/90 leading-relaxed">{data.description}</p>

            {/* Причины */}
            {data.reasons && (
              <div>
                <div className="font-[var(--font-weight-semibold)] text-muted-foreground mb-1">
                  {labels.reasons}:
                </div>
                <ul className="list-disc pl-4 space-y-1 text-foreground/90">
                  {data.reasons.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </div>
            )}

            {/* Рекомендации */}
            {data.recommendations && (
              <div className="bg-background p-3 rounded-[var(--radius-lg)] border border-border">
                <div className="font-[var(--font-weight-semibold)] text-primary mb-1">
                  {labels.recommendations}:
                </div>
                <ul className="space-y-1 text-foreground/90">
                  {data.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-indicator-success shrink-0" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Ответственные + документы */}
            <div className="grid grid-cols-2 gap-4 border-t border-border pt-3">
              {data.responsibles && (
                <div>
                  <div className="font-[var(--font-weight-semibold)] text-muted-foreground mb-1">
                    {labels.responsibles}:
                  </div>
                  {data.responsibles.map((resp, i) => (
                    <div key={i} className="flex items-center gap-1 text-foreground/90">
                      <User className="h-3 w-3 text-muted-foreground" />
                      {resp.name} ({resp.role})
                    </div>
                  ))}
                </div>
              )}
              {data.documents && (
                <div>
                  <div className="font-[var(--font-weight-semibold)] text-muted-foreground mb-1">
                    {labels.documents}:
                  </div>
                  {data.documents.map((doc) => (
                    <a key={doc.id} href={doc.url} className="flex items-center gap-1 text-primary hover:underline">
                      <FileText className="h-3 w-3" />
                      {doc.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Кнопки действий */}
            <div className="flex justify-end gap-2 pt-4 border-t border-border">
              <button
                onClick={closeModal}
                className="px-4 py-1.5 rounded-[var(--radius-lg)] border border-border hover:bg-secondary text-foreground/90"
              >
                {labels.close}
              </button>
              <button
                onClick={closeModal}
                className="px-4 py-1.5 rounded-[var(--radius-lg)] bg-primary hover:opacity-90 text-primary-foreground font-[var(--font-weight-medium)]"
              >
                {labels.goToTask}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}