"use client";

import type { CSSProperties } from "react";
import { cn } from "@/utils/cn";
import type { OriginRect, RoleId, SpriteModalActionId } from "../types/types";
import { DOC_ITEMS, OPERATION_ITEMS, ROLE_ITEMS, STAGE_ITEMS } from "../types/constants";
import { LifecycleStageButton } from "../components/buttons/LifecycleStageButton";
import { OperationActionButton } from "../components/buttons/OperationActionButton";
import { ClientSprite } from "../components/sprites/ClientSprite";
import { DigitalModelSprite } from "../components/sprites/DigitalModelSprite";
import { DocumentSprite } from "../components/sprites/DocumentSprite";
import { KnowledgeSprite } from "../components/sprites/KnowledgeSprite";
import { RoleSprite } from "../components/sprites/RoleSprite";
import { SolutionsSprite } from "../components/sprites/SolutionsSprite";
import { useTranslations } from "../hooks/useTranslations";

/**
 * Уровень 1: композиция спрайтов и кнопок сцены создания проекта с zoom в точку клика.
 */

interface Props {
  isZoomingOut: boolean; // Идёт приближение к роли и переход на уровень 2
  isReturning: boolean; // Идёт возврат с уровня 2
  isBusy: boolean; // Блокировка повторных кликов
  originRect: OriginRect | null; // Координаты клика для transform-origin
  clientImageSrc?: string; // Путь к изображению клиента
  onSelectRole: (roleId: RoleId, origin: OriginRect) => void; // Переход на уровень 2
  onOpenModal: (actionId: SpriteModalActionId, origin: OriginRect) => void; // Открытие модалки-заглушки
}

export function Level1SpriteSelectView({ isZoomingOut, isReturning, isBusy, originRect, clientImageSrc = "/images/smart-farm/client.jpg", onSelectRole, onOpenModal }: Props) {
  const t = useTranslations();

  const backdropStyle: CSSProperties = {
    background:
      "radial-gradient(ellipse 64% 56% at 50% 46%, color-mix(in oklch, var(--color-primary) 16%, var(--color-surface)) 0%, var(--color-background) 100%)",
  };

  const zoomStyle: CSSProperties = {
    transformOrigin: originRect
      ? `${originRect.left + originRect.width / 2}px ${originRect.top + originRect.height / 2}px`
      : "50% 50%",
    transform: isZoomingOut ? "scale(1.18) translate3d(0, 0, 0)" : "scale(1) translate3d(0, 0, 0)",
    opacity: isZoomingOut ? 0 : 1,
    transitionDuration: isReturning ? "var(--duration-normal)" : "var(--duration-slow)",
    transitionTimingFunction: "var(--ease-out-expo)",
    willChange: "transform, opacity",
  };

  return (
    <div style={backdropStyle} className="relative w-full h-full min-h-dvh overflow-hidden text-foreground">
      <div
        style={zoomStyle}
        className={cn(
          "relative w-full h-full min-h-dvh flex items-center justify-center transition-[transform,opacity]",
          "motion-reduce:transition-none",
          isBusy && "pointer-events-none",
        )}
      >
        <div className="relative w-[1144px] h-[768px] shrink-0" aria-label={t.str("labels.sceneAria", "Концепция платформы")}>
          {/* Блок создания проекта */}
          <section aria-labelledby="pc-client-heading" className="absolute left-[31px] top-[28px] w-[500px] h-[351px]">
            <h1 id="pc-client-heading" className="text-center text-xl font-[var(--font-weight-medium)] leading-tight">
              {t.str("hero.title", "Клиент создаёт проект, опираясь на готовые параметрические решения.")}
            </h1>
            <ClientSprite label={t.str("nodes.client", "Клиент")} imageSrc={clientImageSrc} disabled={isBusy} onOpen={onOpenModal} className="absolute left-0 top-[61px] w-[194px] h-[290px]" />
            <SolutionsSprite prefix={t.str("nodes.solutionsPrefix", "Готовые")} title={t.str("nodes.solutionsTitle", "Решения")} disabled={isBusy} onOpen={onOpenModal} className="absolute left-[225px] top-[61px] w-[146px] h-[114px]" />
            <KnowledgeSprite label={t.str("nodes.knowledge", "Технические знания")} disabled={isBusy} onOpen={onOpenModal} className="relative left-[402px] top-[61px] w-[97px] h-[130px]" />
            <DigitalModelSprite title={t.str("nodes.project", "Проект")} subtitle={t.str("nodes.digitalModel", "Цифровая модель")} disabled={isBusy} onOpen={onOpenModal} className="absolute left-[225px] top-[206px] w-[274px] h-[130px]" />
          </section>

          {/* Роли участников */}
          <section aria-labelledby="pc-roles-heading" className="absolute left-[561px] top-[28px] w-[550px]">
            <h2 id="pc-roles-heading" className="text-center text-xl font-[var(--font-weight-medium)]">
              {t.str("roles.heading", "Сторонние организации, которые могут подключиться к реализации проекта.")}
            </h2>
            <div className="mt-4 flex justify-between">
              {ROLE_ITEMS.map((role) => (
                <div key={role.id} className="w-[163px] text-center">
                  <RoleSprite roleId={role.id} title={t.str(role.titleKey, role.fallbackTitle)} disabled={isBusy} onSelect={onSelectRole} />
                  <p className="mt-6 text-sm text-muted-foreground leading-snug">{t.str(role.noteKey, role.fallbackNote)}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Жизненный цикл */}
          <p className="absolute left-[29px] top-[398px] w-[178px] text-center text-sm text-muted-foreground leading-snug">
            {t.str("lifecycle.connected", "Непосредственно связан")}
          </p>
          <section aria-label={t.str("lifecycle.aria", "Жизненный цикл проекта")} className="absolute left-[225px] top-[394px] w-[884px] h-[51px] flex">
            {STAGE_ITEMS.map((stage, index) => (
              <LifecycleStageButton key={stage.id} stageId={stage.id} code={stage.code} label={t.str(stage.labelKey, stage.fallbackLabel)} index={index} disabled={isBusy} onOpen={onOpenModal} />
            ))}
          </section>

          {/* Куратор */}
          <section aria-label={t.str("roles.curator", "Куратор")} className="absolute left-[31px] top-[459px] flex items-center gap-lg">
            <RoleSprite roleId="curator" title={t.str("roles.curator", "Куратор")} disabled={isBusy} onSelect={onSelectRole} />
            <p className="w-[157px] text-sm text-muted-foreground leading-relaxed">{t.str("roles.curatorNote", "Следит за ходом строительства")}</p>
          </section>

          {/* Документация */}
          <section aria-labelledby="pc-docs-heading" className="absolute left-[401px] top-[474px] w-[693px]">
            <h2 id="pc-docs-heading" className="text-center text-xl font-[var(--font-weight-medium)] mb-3">
              {t.str("docs.heading", "Генерируемая в процессе документация")}
            </h2>
            <div className="flex justify-between">
              {DOC_ITEMS.map((doc) => (
                <DocumentSprite key={doc.id} docId={doc.id} label={t.str(doc.labelKey, doc.fallbackLabel)} disabled={isBusy} onOpen={onOpenModal} />
              ))}
            </div>
          </section>

          {/* Эксплуатация */}
          <section aria-labelledby="pc-ops-heading" className="absolute left-[34px] top-[684px] flex items-center gap-lg">
            <h2 id="pc-ops-heading" className="w-[200px] text-lg font-[var(--font-weight-medium)] text-indicator-success leading-tight">
              {t.str("ops.heading", "Эксплуатация после реализации проекта:")}
            </h2>
            <div className="flex gap-md">
              {OPERATION_ITEMS.map((op) => (
                <OperationActionButton key={op.id} operationId={op.id} label={t.str(op.labelKey, op.fallbackLabel)} disabled={isBusy} onOpen={onOpenModal} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}