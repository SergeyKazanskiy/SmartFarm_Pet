// ============================================================================
// types/mimic-diagram.ts — Конструктор карточек и мнемосхемы техпроцесса
// ============================================================================

/** Статус выполнения этапа (из таблицы prod_routing_log) */
export type StageExecutionStatus =
  | 'pending'
  | 'in_progress'
  | 'completed'
  | 'rework'
  | 'blocked';

/** Сторона карточки для привязки портов стрелок */
export type PortSide = 'top' | 'right' | 'bottom' | 'left';

/** Режим маршрутизации стрелок с обходом bounding-box карточек */
export type EdgeRoutingMode = 'orthogonal_avoid' | 'bezier_avoid';

// ----------------------------------------------------------------------------
// 1. КОНСТРУКТОР SVG-ФИГУР (Инфографика: стеллажи, станки, аватары, декор)
// ----------------------------------------------------------------------------

/** Трансформация элемента из вашей библиотеки SVG-фигур */
export interface SvgTransform {
  /** Координата X внутри сцены карточки (px) */
  x: number;
  /** Координата Y внутри сцены карточки (px) */
  y: number;
  /** Масштаб (1 = 100%, 0.5 = 50%, 1.5 = 150%) */
  scale: number;
  /** Отзеркалить по горизонтали (scaleX(-1)) */
  flipX?: boolean;
  /** Отзеркалить по вертикали (scaleY(-1)) */
  flipY?: boolean;
  /** Угол поворота в градусах (опционально) */
  rotateDeg?: number;
}

/** Палитра раскраски слоёв SVG-фигуры (поддерживает CSS-переменные и oklch) */
export interface SvgColorOverride {
  /** Основной цвет заливки (например, 'var(--primary)' или 'oklch(0.65 0.18 250)') */
  primary?: string;
  /** Вторичный / акцентный цвет (детали станка, коробки на стеллаже, каска) */
  secondary?: string;
  /** Цвет обводки (stroke) */
  stroke?: string;
  /** Непрозрачность (0..1) */
  opacity?: number;
}

/** Один размещённый SVG-объект на сцене карточки */
export interface CardSvgLayerItem {
  /** Уникальный ID слоя внутри карточки (для drag-and-drop в редакторе) */
  layerId: string;
  /** ID фигуры из вашей библиотеки SVG path (например, 'rack-pallet-3tier', 'busbar-bender-120') */
  shapeId: string;
  /** Категория для семантической подсветки */
  kind: 'machine' | 'rack' | 'avatar_illustration' | 'workbench' | 'prop';
  /** Позиция, масштаб и отзеркаливание */
  transform: SvgTransform;
  /** Переопределение цветов */
  colors?: SvgColorOverride;
  /** Порядок наложения (z-index внутри SVG-сцены) */
  zIndex: number;
  /** Подсказка при наведении */
  tooltip?: string;
}

// ----------------------------------------------------------------------------
// 2. АКТИВНЫЕ КОМПОНЕНТЫ ВНУТРИ КАРТОЧКИ (Доменная привязка к ERP/MES)
// ----------------------------------------------------------------------------

/** Блок исполнителя / роли (hr_role + hr_employee) */
export interface CardActorSlot {
  roleId: string;           // 'ROLE-WIRING-TECH'
  roleTitle: string;        // 'Электромонтажник-схемщик'
  avatarShapeId: string;    // SVG-иконка роли из библиотеки
  /** Заполняется автоматически, если статус === 'in_progress' или 'completed' */
  assignedEmployee?: {
    employeeId: string;
    fullName: string;       // 'Коваленко А.В.'
    photoUrl?: string;
  };
}

/** Кликабельный документ на карточке (doc_document_type + prod_order_document) */
export interface CardDocumentItem {
  docTypeId: string;        // 'DOC-TYPE-01'
  code: string;             // 'Э3', 'ВО', 'СП', 'МЛ', 'ПС'
  title: string;            // 'Схема электрическая принципиальная'
  direction: 'in' | 'out';  // Входящий чертёж или выпускаемый документ
  /** Если файл загружен в заказ — при клике откроется просмотрщик/PDF */
  fileUrl?: string;
  isReady: boolean;
}

/** Виджет стеллажа / буфера комплектующих (wms_storage_bin + prod_order_bom) */
export interface CardRackWidget {
  binId?: string;           // 'R02-01-A03'
  label: string;            // 'Склад №2: Siemens и клеммы'
  /** Процент укомплектованности кита (0..100) — управляет заполнением полок на SVG */
  fillPercentage: number;
  itemsSummary: string;     // '42 / 42 поз.'
  /** Привязка к SVG-фигуре стеллажа на сцене, чтобы синхронизировать анимацию/цвет */
  linkedLayerId?: string;
}

/** Виджет станка или поверенного прибора (maint_equipment) */
export interface CardMachineWidget {
  eqId: string;             // 'EQ-BUS-120'
  name: string;             // 'Шиногиб SHTOK ПГШ-120'
  status: 'operational' | 'busy' | 'calibration_due' | 'maintenance';
  /** Привязка к SVG-фигуре станка на сцене */
  linkedLayerId?: string;
}

// ----------------------------------------------------------------------------
// 3. ГЛАВНЫЙ ИНТЕРФЕЙС КАРТОЧКИ ТЕХПРОЦЕССА (Node)
// ----------------------------------------------------------------------------

export interface ProcessNodeCard {
  /** Уникальный ID узла ('NODE-ASSY') */
  id: string;
  /** Код этапа ('STG-04') и идентификатор помещения ('R01-04') */
  stageCode: string;
  roomId?: string;
  title: string;
  subtitle?: string;

  /** Визуальная тема карточки (различает слесарку, склад, чистую сборку, ОТК) */
  theme: {
    variant: 'office' | 'warehouse' | 'dirty_workshop' | 'clean_workshop' | 'qc_zone' | 'logistics';
    accentColor: string;
    headerBgColor?: string;
  };

  // --- Раскладка по фазам и авторазмер ---
  layout: {
    /** Номер колонки / фазы слева направо (0, 1, 2, 3...) для авто-раскладки */
    phaseIndex: number;
    /** Порядок внутри одной фазы сверху вниз (для параллельных веток, как Киттинг и Слесарка) */
    orderInPhase: number;
    /** Режим размера: автоподстройка под набор активных блоков или фиксированный */
    sizingMode: 'auto' | 'fixed';
    /** Вычисленные или заданные габариты (используются роутером стрелок для обхода карточки!) */
    bounds: {
      x: number;
      y: number;
      width: number;
      height: number;
    };
    /** Внешний отступ (margin) вокруг карточки, ближе которого стрелки не проходят */
    routingPaddingPx: number;
  };

  // --- Инфографика (Конструктор SVG-сцены внутри карточки) ---
  infographicScene: {
    /** Высота холста иллюстрации в верхней/боковой части карточки (px) */
    canvasHeight: number;
    viewBox: string; // Например, "0 0 320 140"
    layers: CardSvgLayerItem[];
  };

  // --- Активные функциональные блоки (карточки отличаются набором этих полей) ---
  components: {
    actor?: CardActorSlot;
    documents?: CardDocumentItem[];
    rack?: CardRackWidget;
    machines?: CardMachineWidget[];
    /** Сводка по операциям и нормо-часам (OP-0401..0405) */
    operationsSummary?: {
      totalOperationsCount: number;
      completedOperationsCount: number;
      plannedMinutes: number;
      actualMinutes?: number;
    };
  };

  // --- Живое состояние выполнения заказа (Runtime State) ---
  runtime: {
    status: StageExecutionStatus;
    progressPct: number; // 0..100
    startedAt?: string;
    estimatedFinishAt?: string;
    /** Видна ли эта карточка заказчику в клиентском трекинге */
    clientVisible: boolean;
    clientLabel?: string;
  };
}

// ----------------------------------------------------------------------------
// 4. СТРЕЛКИ МЕЖДУ КАРТОЧКАМИ И БЕЙДЖИ ГРУЗОВ (Edges)
// ----------------------------------------------------------------------------

export interface ProcessEdgeConnection {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  sourcePort: PortSide;
  targetPort: PortSide;
  /** Ортогональная (ломаная 90°) или плавная Безье с обходом прямоугольников карточек */
  routingMode: EdgeRoutingMode;
  flowType: 'material' | 'document' | 'product' | 'rework';
  /** Бейдж груза / потока, который рендерится прямо поверх линии связи */
  cargoBadge?: {
    label: string;          // 'Кит аппаратуры + бирки' или 'Корпус + шины'
    iconShapeId?: string;   // Иконка тележки/папки/шкафа из SVG-библиотеки
    quantityText?: string;  // '1 лоток' или '42 поз.'
    isMoving?: boolean;     // Анимация движения груза, когда предыдущий этап завершён
  };
}




// Спроектируй полный технологический процесс и реляционную модель производства для [УКАЗАТЬ ИЗДЕЛИЕ, например: изготовления арочных теплиц из оцинкованной трубы и поликарбоната].

// ### 1. Вводные параметры производства:
// - **Изделие и материалы:** [каркас из профильной трубы 20x20/40x20, дуги, торцы с дверями и форточками, сотовый поликарбонат 4-6 мм, фурнитура]
// - **Целевой объем выпуска:** [например: 150 теплиц/мес]
// - **Помещения / зоны:** [склад металла и поликарбоната, заготовительный участок (резка/гибка дуг), сварочно-сборочный участок, покрасочная/антикор, участок упаковки/ОТК, склад ГП]
// - **Оборудование:** [ленточнопильный станок, профилегиб с ЧПУ, сварочные полуавтоматы MIG/MAG, столы-кондукторы, раскроечный стол для поликарбоната]

// ### 2. Формат выходных данных (строго по нашему стандарту):
// Выдай результат в виде набора взаимосвязанных YAML-файлов, совместимых с нашей ERP-схемой и React-компонентом мнемосхемы (`ProcessNodeCard`):

// 1. `01_facility_and_rooms.yml` — помещения, площади, оснащение (стеллажи, верстаки, кондукторы) и рабочие места (`WS-xx`).
// 2. `02_roles_and_instructions.yml` — штат специалистов (`ROLE-xx`), допуски, инструкции (`IOT-xx`, `TI-xx`) и закрепленный инструмент.
// 3. `03_equipment_and_tools.yml` — станки (`EQ-xx`) и комплекты инструмента (`KIT-xx`).
// 4. `05_operations_and_doc_types.yml` — справочник проектных документов (`DOC-TYPE-xx`: чертежи КМ/КМД, карты раскроя, паспорта) и нормированные операции (`OP-xxxx`) с `norm_time_min` для расчета трудозатрат.
// 5. `tech_process_template.yml` — универсальный граф (DAG) мнемосхемы для Next.js:
//    - `enterprise_profile_schema` и формулы расчета мощности завода (`capacity_model` с поиском узких горлышек `MIN(...)`).
//    - `nodes` с привязкой к `phase_index`, `order_in_phase`, `zone_type`, `operations_ref`, `client_visible`, `client_label`.
//    - Внутри каждого `node` заполни `infographic_scene` (`canvasHeight`, `viewBox`, массив `layers` с `layerId`, `shapeId`, `kind`, `transform: { x, y, scale, flipX }`, `colors` в формате `oklch`) для рендера в `ProcessInfographicCard.tsx`.
//    - `edges` с `flow_type` (`material | document | product | rework`) и подписями для бейджей грузов.

// ### 3. Доступные SVG-фигуры для сцен инфографики (`shapeId`):
// [Вставить список ID из вашей библиотеки SVG_SHAPES_LIBRARY, например:
// `rack-metal-cantilever`, `rack-sheet-storage`, `machine-pipe-bender`, `machine-bandsaw`, `workbench-welding-jig`, `avatar-welder`, `avatar-fitter`, `avatar-qc`, `trolley-cargo`]
