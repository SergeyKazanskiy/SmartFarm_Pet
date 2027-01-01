"use client";

import { useState } from "react";
import type { ProcessStageData, OperationParticipant } from "../ProcessShared/types/models";
import type { ActiveModal } from "./types/types";
import { useTranslations } from "../ProcessShared/hooks/useTranslations";
import { ProcessHeaderView } from "./views/ProcessHeaderView";
import { TaskHeaderView } from "./views/TaskHeaderView";
import { TaskDotsView } from "./views/TaskDotsView";
import { OperationListView } from "./views/OperationListView";
import { StubModalView } from "./views/StubModalView";
import { RoleFormModalView } from "./views/RoleFormModalView";
import { cn } from "@/utils/cn";

/**
 * Публичный API фичи ProcessViewer (бывший ProcessStage).
 * Задачи переключаются carousel-транзишеном: все задачи в стопке,
 * двигаем translateY по индексу выбранной.
 */

interface Props {
  data: ProcessStageData; // Готовые данные процесса
  className?: string;     // Доп. классы корня
}

export function ProcessStageView({ data, className }: Props) {
  const { str } = useTranslations();
  const [selectedTaskId, setSelectedTaskId] = useState<string>(
    () => data.tasks[0]?.taskId ?? "",
  );
  const [modal, setModal] = useState<ActiveModal>(null);

  const selectedIndex = Math.max(
    0,
    data.tasks.findIndex((t) => t.taskId === selectedTaskId),
  );

  const openStub = (title: string) => setModal({ kind: "stub", title });
  const openForm = (participant: OperationParticipant) =>
    setModal({ kind: "form", participant });
  const closeModal = () => setModal(null);

  return (
    <section
      className={cn(
        "flex flex-col w-full h-[calc(100vh-64px)] overflow-hidden",
        "bg-background text-foreground",
        className,
      )}
    >
      {/* Шапка процесса */}
      <ProcessHeaderView
        meta={data.meta}
        runtime={data.runtime}
        onExtraRequirements={() => openStub(str("header.extraRequirements"))}
      />

      {/* Тело */}
      <div className="relative flex-1 min-h-0 overflow-hidden">
        {/* Dots-навигация (накладывается поверх) */}
        <TaskDotsView
          tasks={data.tasks}
          selectedTaskId={selectedTaskId}
          onSelect={setSelectedTaskId}
        />

        {/* Стейдж задач: вертикальная стопка, едет по translateY */}
        <div
          className={cn(
            "h-full transition-transform",
            "duration-[calc(1000ms/var(--speed-scale))] ease-[var(--ease-out-expo)]",
          )}
          style={{ transform: `translateY(-${selectedIndex * 100}%)` }}
        >
          {data.tasks.map((task) => (
            <div key={task.taskId} className="h-full flex flex-col">
              <TaskHeaderView
                task={task}
                onPopupClick={(labelKey) => openStub(str(labelKey))}
              />
              <OperationListView
                task={task}
                catalogs={data.catalogs}
                onParticipantClick={openForm}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Модалки */}
      {modal?.kind === "stub" && <StubModalView title={modal.title} onClose={closeModal} />}
      {modal?.kind === "form" && (
        <RoleFormModalView participant={modal.participant} onClose={closeModal} />
      )}
    </section>
  );
}

export * from "../ProcessShared/types/models";
export type { ActiveModal } from "./types/types";