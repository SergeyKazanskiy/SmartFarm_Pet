'use client';

import React, { useState } from 'react';
import {
  FileCheck2,
  ShieldAlert,
  Volume2,
  Lightbulb,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Eye,
  Wrench,
  X,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Layers,
} from 'lucide-react';

// ============================================================================
// 1. ТИПЫ И ДАННЫЕ МНЕМОСХЕМЫ ЭЛЕВАТОРА (8 ЭТАПОВ)
// ============================================================================

type FlowType = 'material' | 'document' | 'product' | 'rework';

interface ProtocolBadge {
  id: string;
  code: string;
  title: string;
  standard: string;
  status: 'verified' | 'pending' | 'gate';
  summary: string;
}

interface SubprocessBadge {
  id: string;
  code: string;
  title: string;
  progress: string;
  standard: string;
}

interface ElevatorStageNode {
  id: string;
  code: string;
  title: string;
  clientTitle: string;
  subtitle: string;
  x: number;
  y: number;
  accentColor: string;
  status: 'done' | 'active' | 'pending';
  progressPct: number;
  gateRule?: string;
  protocols: ProtocolBadge[];
  subprocesses: SubprocessBadge[];
  operationsCount: number;
  normHours: number;
  illustrationKey:
    | 'warehouse'
    | 'cabinet_pe'
    | 'cable_trays'
    | 'sensors_kk'
    | 'cable_pull'
    | 'megger_wiring'
    | 'etl_power'
    | 'pnr_motors'
    | 'line_launch';
}

interface StageEdge {
  from: string;
  to: string;
  type: FlowType;
  label: string;
}

const CARD_W = 310;
const CARD_H = 265;

const ELEVATOR_NODES: ElevatorStageNode[] = [
  {
    id: 'NODE-ELV-01',
    code: 'ЭМР-01',
    title: 'Приемка фронта работ и ТМЦ',
    clientTitle: 'Приемка площадки и проверка комплектации',
    subtitle: 'Входной контроль ПСД, Ex-маркировки и готовности механиков',
    x: 40,
    y: 230,
    accentColor: 'oklch(0.68 0.16 165)',
    status: 'done',
    progressPct: 100,
    gateRule: 'Блокирует монтаж до подписания акта готовности закладных и 100% поставки ШУ/лотков',
    protocols: [
      {
        id: 'doc-ready',
        code: 'Акт готовности',
        title: 'Акт приемки строительной и механической готовности',
        standard: 'СП 76.13330.2016 п. 5.2–5.5',
        status: 'verified',
        summary: 'Проверены закладные детали под ШУ, проемы в перекрытиях башни и контур PE.',
      },
      {
        id: 'doc-vk',
        code: 'Ведомость ВК',
        title: 'Ведомость входного контроля Ex / Zone 22',
        standard: 'ПУЭ п. 7.3.41, ГОСТ IEC 60079-14',
        status: 'verified',
        summary: 'Подтверждена степень пылевлагозащиты IP65/IP66 датчиков и клеммных коробок.',
      },
    ],
    subprocesses: [],
    operationsCount: 3,
    normHours: 14,
    illustrationKey: 'warehouse',
  },
  {
    id: 'NODE-ELV-02',
    code: 'ЭМР-02',
    title: 'Монтаж шкафов ШУ и контура PE',
    clientTitle: 'Установка шкафов управления и заземления',
    subtitle: 'Монтаж опорных рам, анкеровка ШУ, магистраль PE / СУП',
    x: 410,
    y: 230,
    accentColor: 'oklch(0.62 0.19 250)',
    status: 'done',
    progressPct: 100,
    protocols: [
      {
        id: 'doc-pe-hidden',
        code: 'Акт скрытых работ',
        title: 'Освидетельствование контура заземления PE и СУП',
        standard: 'ПУЭ п. 1.7.109, п. 7.3.134',
        status: 'verified',
        summary: 'Сварка полосы 40х4 внахлест, антикоррозийная окраска мест сварки, присоединение ГЗШ.',
      },
    ],
    subprocesses: [],
    operationsCount: 3,
    normHours: 24,
    illustrationKey: 'cabinet_pe',
  },
  {
    id: 'NODE-ELV-03A',
    code: 'ЭМР-03А',
    title: 'Кабельные трассы (лотки и трубы)',
    clientTitle: 'Монтаж сетчатых лотков и трубных переходов',
    subtitle: 'Сетчатые лотки по галереям, закладные трубы под дорогами',
    x: 790,
    y: 55,
    accentColor: 'oklch(0.68 0.15 220)',
    status: 'done',
    progressPct: 100,
    protocols: [
      {
        id: 'doc-pipe-hidden',
        code: 'Акт трубных переходов',
        title: 'Акт скрытых работ на трубы под автодорогами',
        standard: 'ПУЭ п. 2.3.83–2.3.97',
        status: 'verified',
        summary: 'Проверены глубина заложения, уклон, снятие фасок и герметизация торцов труб.',
      },
    ],
    subprocesses: [
      {
        id: 'sub-lgt',
        code: 'ОСВ-01..03',
        title: 'Освещение узла (ЩО, светильники IP65, выключатели)',
        progress: '100%',
        standard: 'СП 52.13330 / ПУЭ гл. 6',
      },
    ],
    operationsCount: 3,
    normHours: 56,
    illustrationKey: 'cable_trays',
  },
  {
    id: 'NODE-ELV-03B',
    code: 'ЭМР-03Б',
    title: 'Датчики, коробки КК и посты КУ',
    clientTitle: 'Обвязка механизмов датчиками и постами',
    subtitle: 'Датчики подпора/схода ленты, КК IP66, локальные перемычки',
    x: 790,
    y: 405,
    accentColor: 'oklch(0.72 0.16 60)',
    status: 'active',
    progressPct: 85,
    protocols: [],
    subprocesses: [
      {
        id: 'sub-alm',
        code: 'СИГ-01..03',
        title: 'Звуковая предпусковая сигнализация (сирены С-40, маяки)',
        progress: '80%',
        standard: 'ПБ взрывопожароопасных производств',
      },
    ],
    operationsCount: 4,
    normHours: 68,
    illustrationKey: 'sensors_kk',
  },
  {
    id: 'NODE-ELV-04',
    code: 'ЭМР-04',
    title: 'Прокладка кабелей по журналу',
    clientTitle: 'Протяжка силовых и контрольных кабелей',
    subtitle: 'Линии ЩС → ШУ и ШУ → Двигатели / КК / Сигнализация + бирки',
    x: 1170,
    y: 230,
    accentColor: 'oklch(0.68 0.16 55)',
    status: 'active',
    progressPct: 60,
    protocols: [],
    subprocesses: [],
    operationsCount: 3,
    normHours: 74,
    illustrationKey: 'cable_pull',
  },
  {
    id: 'NODE-ELV-05',
    code: 'ЭМР-05',
    title: 'Замер изоляции и расключение',
    clientTitle: 'Проверка изоляции и подключение в ШУ и КК',
    subtitle: 'Мегаомметр ДО подключения → сальники IP66 → клеммники',
    x: 1550,
    y: 230,
    accentColor: 'oklch(0.62 0.19 250)',
    status: 'pending',
    progressPct: 0,
    gateRule: 'Замер мегаомметром (1000В) строго ДО подсоединения жил к входам ПЛК, ПЧ и датчикам!',
    protocols: [
      {
        id: 'doc-megger',
        code: 'Протокол Rиз',
        title: 'Протокол измерения сопротивления изоляции кабелей',
        standard: 'ПУЭ п. 1.8.37, п. 1.8.40 (Rиз ≥ 0.5 МОм)',
        status: 'gate',
        summary: 'Обязательный барьер перед расключением электроники: подтверждает отсутствие повреждений оболочки при протяжке.',
      },
    ],
    subprocesses: [],
    operationsCount: 4,
    normHours: 92,
    illustrationKey: 'megger_wiring',
  },
  {
    id: 'NODE-ELV-06',
    code: 'ПНР-01',
    title: 'Прозвонка, ЭТЛ и подача питания',
    clientTitle: 'Испытания электролаборатории и подача напряжения',
    subtitle: 'Металлосвязь PE, петля фаза-ноль, 24В DC → подача 380В от ЩС',
    x: 1930,
    y: 230,
    accentColor: 'oklch(0.66 0.18 145)',
    status: 'pending',
    progressPct: 0,
    gateRule: 'Требуется наряд-допуск и закрытый подпроцесс рабочего освещения узла (ОСВ-03)',
    protocols: [
      {
        id: 'doc-etl-loop',
        code: 'Протокол ЭТЛ',
        title: 'Протоколы металлосвязи PE и петли «фаза-ноль»',
        standard: 'ПУЭ п. 1.8.39, IEC 60364-6',
        status: 'gate',
        summary: 'Проверка срабатывания автоматических выключателей при однофазном КЗ и непрерывности заземления.',
      },
      {
        id: 'doc-power-on',
        code: 'Акт подачи 380В',
        title: 'Акт допуска и подачи рабочего напряжения на ШУ',
        standard: 'ПБЭЭП / ПУЭ п. 1.8.1',
        status: 'pending',
        summary: 'Официальный перевод шкафов управления в режим действующей электроустановки.',
      },
    ],
    subprocesses: [],
    operationsCount: 4,
    normHours: 36,
    illustrationKey: 'etl_power',
  },
  {
    id: 'NODE-ELV-07',
    code: 'ПНР-02',
    title: 'Индивидуальная наладка (ИИ)',
    clientTitle: 'Наладка двигателей и имитация датчиков',
    subtitle: 'Фазировка приводов, обкатка ХХ, авторежим с имитацией датчиков',
    x: 2310,
    y: 230,
    accentColor: 'oklch(0.68 0.17 185)',
    status: 'pending',
    progressPct: 0,
    protocols: [
      {
        id: 'doc-ii',
        code: 'Акт ИИ',
        title: 'Акт индивидуальных испытаний оборудования на холостом ходу',
        standard: 'ПУЭ п. 1.8.17, СП 77.13330',
        status: 'pending',
        summary: 'Зафиксированы пусковые/рабочие токи каждого мотора, правильное направление вращения норий и отработка датчиков подпора.',
      },
    ],
    subprocesses: [],
    operationsCount: 3,
    normHours: 48,
    illustrationKey: 'pnr_motors',
  },
  {
    id: 'NODE-ELV-08',
    code: 'ПНР-03',
    title: 'Комплексный пуск линии (КО)',
    clientTitle: 'Автозапуск всей линии со звуковой сигнализацией',
    subtitle: 'Каскадный старт маршрута, задержка сирены 12с, аварийные блокировки',
    x: 2690,
    y: 230,
    accentColor: 'oklch(0.66 0.18 145)',
    status: 'pending',
    progressPct: 0,
    gateRule: 'Требуется закрытый акт предпусковой звуковой сигнализации (СИГ-03)',
    protocols: [
      {
        id: 'doc-ko',
        code: 'Акт КО (72ч)',
        title: 'Акт комплексного опробования линии и сдачи объекта',
        standard: 'СП 76.13330.2016 разд. 7',
        status: 'pending',
        summary: 'Подтверждена работа всех маршрутов транспортировки зерна, блокировок при аварии и передача исполнительной документации.',
      },
    ],
    subprocesses: [],
    operationsCount: 3,
    normHours: 40,
    illustrationKey: 'line_launch',
  },
];

const ELEVATOR_EDGES: StageEdge[] = [
  { from: 'NODE-ELV-01', to: 'NODE-ELV-02', type: 'material', label: 'Шкафы ШУ + акт готовности' },
  { from: 'NODE-ELV-02', to: 'NODE-ELV-03A', type: 'document', label: 'План трасс от ШУ' },
  { from: 'NODE-ELV-02', to: 'NODE-ELV-03B', type: 'material', label: 'Датчики, КК IP66, посты' },
  { from: 'NODE-ELV-03A', to: 'NODE-ELV-04', type: 'material', label: 'Готовые лотки и трубы' },
  { from: 'NODE-ELV-03B', to: 'NODE-ELV-04', type: 'material', label: 'Обвязанные механизмы' },
  { from: 'NODE-ELV-04', to: 'NODE-ELV-05', type: 'material', label: 'Кабели с бирками' },
  { from: 'NODE-ELV-05', to: 'NODE-ELV-06', type: 'document', label: 'Расключено + протокол Rиз' },
  { from: 'NODE-ELV-06', to: 'NODE-ELV-07', type: 'product', label: 'Питание 380/24В подано' },
  { from: 'NODE-ELV-07', to: 'NODE-ELV-08', type: 'product', label: 'Агрегаты отлажены (Акт ИИ)' },
  { from: 'NODE-ELV-06', to: 'NODE-ELV-05', type: 'rework', label: 'Замечания ЭТЛ / перемаркировка' },
  ];