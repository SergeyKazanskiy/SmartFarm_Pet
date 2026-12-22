'use client';

import { useEffect, useRef, useState } from 'react';

import { useCarouselStore } from '@/stores/useCarouselStore';
import { useOverlayStore } from "@/stores/useOverlayStore";

import { useSectionSnap } from '@/hooks/useSectionSnap';

import { SectionHeader, SectionBody, SectionLinks, SectionStatement, SectionCaption } from '@/features/section-texts';
import { type Paragraph, type SectionLinkItem } from '@/features/section-texts/types';
import { useTranslations } from "@/features/section-texts/hooks/useTranslations";
import AuthModal from "@/features/auth";

import { RevealCarousel } from '@/components/layouts/RevealCarousel';
import ThemeImage from '@/components/overlays/ThemeImage';

/**
 * Home — главная страница приложения.
 */

const CAROUSEL_INTERVAL = 4000; // Интервал авто-переключения каруселей (мс)

export default function Home() {
  const t = useTranslations().homepage;

  const containerRef = useRef<HTMLElement>(null); // ссылка на контейнер с секциями для snap
  const [snapEnabled, setSnapEnabled] = useState(false); // включение snap на мобильных экранах

  const index = useCarouselStore((s) => s.index); // индекс текущего слайда
  const next = useCarouselStore((s) => s.next); // функция для автоматического перехода к следующему слайду
  const manualNext = useCarouselStore((s) => s.manualNext); // функция для ручного перехода к следующему слайду
  const manualPrev = useCarouselStore((s) => s.manualPrev); // функция для ручного перехода к предыдущему слайду
  const manualSet = useCarouselStore((s) => s.manualSet); // функция для ручного установки конкретного слайда

  const openModal = useOverlayStore((s) => s.openModal);

  // Гибридный snap: JS-анимация + CSS-фолбэк
  const isSnapping = useSectionSnap(containerRef, {
    enabled: snapEnabled,
    duration: 2000,
    easePower: 2,
  });

  // Авто-переключение каруселей
  useEffect(() => {
    if (isSnapping) return;   // пауза на время дотягивания
    const id = setInterval(next, CAROUSEL_INTERVAL); // Автоматическая смена слайдов
    return () => clearInterval(id);
  }, [index, next, isSnapping]);

  // Включаем snap только на экранах ≤ 800px по высоте
  useEffect(() => {
    const mq = window.matchMedia('(max-height: 800px)');
    const update = () => setSnapEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);


  return (
    <main ref={containerRef} className="relative min-h-[100dvh]
        [@media(max-height:800px)]:h-[100dvh]
        [@media(max-height:800px)]:overflow-y-auto
      "
    >

      {/* ───────── Секция 1 ───────── */}
      <section data-section className="relative isolate min-h-[100dvh] overflow-hidden">
        <div className="absolute inset-0">
          <ThemeImage
            light="home/section-1/dream-2.png"
            dark="/home/section-1/dream-1.png"
            duration={800}
          />
        </div>

        <div aria-label='Texts' className="pointer-events-none absolute inset-0 z-10">
          <SectionHeader className="drop-shadow-lg" style={{ position: 'absolute', top: 80, left: 64 }}
            title={t.sections.dream.title}
            question={t.sections.dream.question}
          />

          <SectionBody className="max-w-xl text-white/90 drop-shadow" style={{ position: 'absolute', top: 240, left: 64 }}
            paragraphs={t.sections.dream.paragraphs as Paragraph[]}
            onOpenModal={() => openModal(AuthModal, { size: "sm" })}
          />

          <SectionStatement className="max-w-2xl text-white drop-shadow-lg" style={{ position: 'absolute', bottom: 100, left: 64 }}>
            {t.sections.dream.statement}
          </SectionStatement>

          <SectionLinks style={{ position: 'absolute', bottom: 64, left: 64 }}
            links={t.sections.dream.links as SectionLinkItem[]}
            onOpenModal={() => openModal(AuthModal, { size: "sm" })}
          />

          <SectionCaption className="max-w-xl text-right drop-shadow" style={{ position: 'absolute', top: 92, right: 64 }}>
            {t.sections.dream.caption}
          </SectionCaption>
        </div>
      </section>

      {/* ───────── Секция 2 ───────── */}
      <section data-section className="relative isolate min-h-[100dvh] overflow-hidden">
        <div className="absolute inset-0">
          <RevealCarousel className="h-full w-full" index={index}
            images={[
              '/home/section-2/design-1.png',
              '/home/section-2/design-2.png',
              '/home/section-2/design-3.png',
              '/home/section-2/design-4.png',
              '/home/section-2/design-5.png',
              '/home/section-2/design-6.png',
            ]}
            onNext={manualNext} onPrev={manualPrev} onSet={manualSet}
          />
        </div>

        <div aria-label='Texts' className="pointer-events-none absolute inset-0 z-10">
          <SectionHeader className="drop-shadow-lg" style={{ position: 'absolute', top: 80, left: 64 }}
            title={t.sections.design.title}
            question={t.sections.design.question}
          />

          <SectionBody className="max-w-[400px] text-white/90 drop-shadow" style={{ position: 'absolute', top: 240, left: 64 }}
            paragraphs={t.sections.design.paragraphs as Paragraph[]}
            onOpenModal={() => openModal(AuthModal, { size: "sm" })}
          />

          <SectionStatement className="max-w-2xl text-white drop-shadow-lg" style={{ position: 'absolute', bottom: 100, left: 64 }}>
            {t.sections.design.statement}
          </SectionStatement>

          <SectionLinks style={{ position: 'absolute', bottom: 64, left: 64 }}
            links={t.sections.design.links as SectionLinkItem[]}
            onOpenModal={() => openModal(AuthModal, { size: "sm" })}
          />

          <SectionCaption className="max-w-xl text-right drop-shadow" style={{ position: 'absolute', bottom: 32, right: 64 }}>
            {t.sections.design.caption}
          </SectionCaption>
        </div>
      </section>

      {/* ───────── Секция 3 ───────── */}
      <section data-section className="relative isolate min-h-[100dvh] overflow-hidden">
        <div className="absolute inset-0">
          <RevealCarousel className="h-full w-full" auto interval={CAROUSEL_INTERVAL}
            images={[
              '/home/section-3/01_modeling.png',
              '/home/section-3/02_design.png',
              '/home/section-3/03_production.png',
              '/home/section-3/04_delivery.png',
              '/home/section-3/05_procurement.png',
              '/home/section-3/06_installation.png',
              '/home/section-3/07_handover.png',
            ]}
            onNext={manualNext} onPrev={manualPrev} onSet={manualSet}
          />
        </div>

        <div aria-label='Texts' className="pointer-events-none absolute inset-0 z-10">
          <SectionHeader className="drop-shadow-lg" style={{ position: 'absolute', top: 80, left: 64 }}
            title={t.sections.build.title}
            question={t.sections.build.question}
          />

          <SectionBody className="max-w-xl text-white/90 drop-shadow" style={{ position: 'absolute', top: 240, left: 64 }}
            paragraphs={t.sections.build.paragraphs as Paragraph[]}
            onOpenModal={() => openModal(AuthModal, { size: "sm" })}
          />

          <SectionStatement className="max-w-2xl text-white drop-shadow-lg" style={{ position: 'absolute', bottom: 100, left: 64 }}>
            {t.sections.build.statement}
          </SectionStatement>

          <SectionLinks style={{ position: 'absolute', bottom: 64, left: 64 }}
            links={t.sections.build.links as SectionLinkItem[]}
            onOpenModal={() => openModal(AuthModal, { size: "sm" })}
          />

          <SectionCaption className="max-w-xl text-right drop-shadow" style={{ position: 'absolute', bottom: 32, right: 64 }}>
            {t.sections.build.caption}
          </SectionCaption>
        </div>
      </section>

      {/* ───────── Секция 4 ───────── */}
      <section data-section className="relative isolate min-h-[100dvh] overflow-hidden">
        <div className="absolute inset-0">
          <RevealCarousel className="h-full w-full" index={index}
            images={[
              '/home/section-4/own-1.png',
              '/home/section-4/own-2.png',
              '/home/section-4/own-3.png',
              '/home/section-4/own-4.png',
              '/home/section-4/own-5.png',
              '/home/section-4/own-6.png',
            ]}
            onNext={manualNext} onPrev={manualPrev} onSet={manualSet}
          />
        </div>

        <div aria-label='Texts' className="pointer-events-none absolute inset-0 z-10">
          <SectionHeader className="drop-shadow-lg" style={{ position: 'absolute', top: 80, left: 64 }}
            title={t.sections.own.title}
            question={t.sections.own.question}
          />

          <SectionBody className="max-w-xl text-white/90 drop-shadow" style={{ position: 'absolute', top: 240, left: 64 }}
            paragraphs={t.sections.own.paragraphs as Paragraph[]}
            onOpenModal={() => openModal(AuthModal, { size: "sm" })}
          />

          <SectionStatement className="max-w-2xl text-white drop-shadow-lg" style={{ position: 'absolute', bottom: 100, left: 64 }}>
            {t.sections.own.statement}
          </SectionStatement>

          <SectionLinks style={{ position: 'absolute', bottom: 64, left: 64 }}
            links={t.sections.own.links as SectionLinkItem[]}
            onOpenModal={() => openModal(AuthModal, { size: "sm" })}
          />

          <SectionCaption className="max-w-xl text-right drop-shadow" style={{ position: 'absolute', bottom: 32, right: 64 }}>
            {t.sections.own.caption}
          </SectionCaption>
        </div>
      </section>

      {/* ───────── Секция 5 ───────── */}
      <section data-section className="relative isolate min-h-[100dvh] overflow-hidden">
        <div className="absolute inset-0">
          <RevealCarousel className="h-full w-full" index={index}
            images={[
              '/home/section-5/control-1.png',
              '/home/section-5/control-2.png',
              '/home/section-5/control-3.png',
              '/home/section-5/control-4.png',
            ]}
            onNext={manualNext} onPrev={manualPrev} onSet={manualSet}
          />
        </div>

        <div aria-label='Texts' className="pointer-events-none absolute inset-0 z-10">
          <SectionHeader className="drop-shadow-lg" style={{ position: 'absolute', top: 80, left: 64 }}
            title={t.sections.control.title}
            question={t.sections.control.question}
          />

          <SectionBody className="max-w-xl text-white/90 drop-shadow" style={{ position: 'absolute', top: 240, left: 64 }}
            paragraphs={t.sections.control.paragraphs as Paragraph[]}
            onOpenModal={() => openModal(AuthModal, { size: "sm" })}
          />

          <SectionStatement className="max-w-2xl text-white drop-shadow-lg" style={{ position: 'absolute', bottom: 100, left: 64 }}>
            {t.sections.control.statement}
          </SectionStatement>

          <SectionLinks style={{ position: 'absolute', bottom: 64, left: 64 }}
            links={t.sections.control.links as SectionLinkItem[]}
            onOpenModal={() => openModal(AuthModal, { size: "sm" })}
          />

          <SectionCaption className="max-w-xl text-right drop-shadow" style={{ position: 'absolute', bottom: 32, right: 64 }}>
            {t.sections.control.caption}
          </SectionCaption>
        </div>
      </section>

      {/* ───────── Секция 6: короткая (последняя) ───────── */}
      <section className="flex min-h-[40vh] items-center justify-center px-6 pt-20 pb-8">
      < h2 className="text-3xl font-bold md:text-4xl">
          {t.summary.title}
        </h2>

        <div className="mt-8 max-w-3xl space-y-5">
          <p>{t.summary.paragraphs[0]}</p>
          <p>{t.summary.paragraphs[1]}</p>
          <p>{t.summary.paragraphs[2]}</p>
        </div>

        <p className="mt-10 max-w-3xl text-xl font-semibold md:text-2xl">
          {t.summary.statement}
        </p>

        <p className="mt-4 text-sm opacity-70">
          {t.summary.brand}
        </p>
        {/* <h2 className="text-3xl font-bold md:text-4xl">Спасибо за визит</h2> */}
      </section>
    </main>
  );
}