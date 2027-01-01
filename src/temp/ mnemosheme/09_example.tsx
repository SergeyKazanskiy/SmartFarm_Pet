// import { ProcessNodeCard } from '@/types/mimic-diagram';

// export const activeOrderNodes: ProcessNodeCard[] = [
//   // ============================================================================
//   // КАРТОЧКА 1: NODE-METAL (Слесарка и шины — с шиногибом, сверлилкой и слесарем)
//   // ============================================================================
//   {
//     id: 'NODE-METAL',
//     stageCode: 'STG-03',
//     roomId: 'R01-03',
//     title: 'Слесарка и шины',
//     subtitle: 'Участок металлообработки',

//     theme: {
//       variant: 'dirty_workshop',
//       accentColor: 'oklch(0.68 0.16 55)', // Янтарно-индустриальный акцент
//       headerBgColor: 'oklch(0.24 0.03 55)',
//     },

//     layout: {
//       phaseIndex: 1,      // Вторая колонка слева (после Техподготовки)
//       orderInPhase: 1,    // Нижняя ветка (под Комплектацией)
//       sizingMode: 'auto', // Высота пересчитается через ResizeObserver
//       bounds: { x: 380, y: 240, width: 320, height: 340 },
//       routingPaddingPx: 20,
//     },

//     // --- КОНСТРУКТОР ИНФОГРАФИКИ (Слои SVG-сцены внутри карточки) ---
//     infographicScene: {
//       canvasHeight: 130,
//       viewBox: '0 0 320 130',
//       layers: [
//         {
//           layerId: 'layer-busbar-machine',
//           shapeId: 'machine-busbar-bender-120', // Фигура из вашей библиотеки SVG
//           kind: 'machine',
//           transform: { x: 18, y: 20, scale: 1.0, flipX: false },
//           colors: {
//             primary: 'oklch(0.62 0.17 245)',   // Синий корпус станка SHTOK
//             secondary: 'oklch(0.75 0.15 65)',  // Медная шина в матрице
//           },
//           zIndex: 1,
//           tooltip: 'Шиногиб SHTOK ПГШ-120',
//         },
//         {
//           layerId: 'layer-drill-bench',
//           shapeId: 'machine-drill-press',
//           kind: 'machine',
//           // Отзеркалили станок по горизонтали, чтобы смотрел в центр сцены
//           transform: { x: 115, y: 15, scale: 0.85, flipX: true },
//           colors: {
//             primary: 'oklch(0.55 0.14 160)',
//           },
//           zIndex: 1,
//           tooltip: 'Сверлильный станок Bosch PBD 40',
//         },
//         {
//           layerId: 'layer-fitter-person',
//           shapeId: 'avatar-fitter-shield', // Фигура слесаря в защитном щитке
//           kind: 'avatar_illustration',
//           transform: { x: 210, y: 25, scale: 1.05, flipX: true },
//           colors: {
//             primary: 'oklch(0.45 0.08 250)',
//             secondary: 'oklch(0.82 0.16 85)',
//           },
//           zIndex: 2,
//         },
//       ],
//     },

//     // --- АКТИВНЫЕ ИНТЕРАКТИВНЫЕ ВИДЖЕТЫ КАРТОЧКИ ---
//     components: {
//       // 1. Аватар роли + фамилия (т.к. этап в работе или завершён)
//       actor: {
//         roleId: 'ROLE-METAL-FITTER',
//         roleTitle: 'Слесарь-заготовщик',
//         avatarShapeId: 'icon-role-fitter',
//         assignedEmployee: {
//           employeeId: 'emp-8841',
//           fullName: 'Бондаренко С.И.',
//         },
//       },

//       // 2. Кликабельные документы (подтянуты из prod_order_document по OP-0301..0304)
//       documents: [
//         {
//           docTypeId: 'DOC-TYPE-05',
//           code: 'ВО',
//           title: 'Чертеж общего вида и перфорации',
//           direction: 'in',
//           fileUrl: '/api/orders/WO-2026-0048/docs/vo-layout.pdf',
//           isReady: true,
//         },
//         {
//           docTypeId: 'DOC-TYPE-08',
//           code: 'ЧД-Ш',
//           title: 'Чертеж гибких и жестких шин',
//           direction: 'in',
//           fileUrl: '/api/orders/WO-2026-0048/docs/busbars.pdf',
//           isReady: true,
//         },
//       ],

//       // 3. Станки участка (подтянуты по eq_id из OP-0301..0304)
//       machines: [
//         {
//           eqId: 'EQ-BUS-120',
//           name: 'Шиногиб SHTOK ПГШ-120',
//           status: 'operational',
//           linkedLayerId: 'layer-busbar-machine', // Подсветит SVG-станок при наведении!
//         },
//         {
//           eqId: 'EQ-DRILL-BENCH',
//           name: 'Сверлильный Bosch PBD 40',
//           status: 'operational',
//           linkedLayerId: 'layer-drill-bench',
//         },
//       ],

//       // Стеллажа на этой карточке нет (rack: undefined) — карточка автоматически компактнее

//       // 4. Агрегация операций ["OP-0301", "OP-0302", "OP-0303", "OP-0304"]
//       operationsSummary: {
//         totalOperationsCount: 4,
//         completedOperationsCount: 4,
//         plannedMinutes: 114,
//         actualMinutes: 108,
//       },
//     },

//     runtime: {
//       status: 'completed',
//       progressPct: 100,
//       startedAt: '2026-12-30T08:15:00Z',
//       estimatedFinishAt: '2026-12-30T10:05:00Z',
//       clientVisible: true,
//       clientLabel: 'Подготовка корпуса и гибка шин',
//     },
//   },

//   // ============================================================================
//   // КАРТОЧКА 2: NODE-ASSY (Сборка и электромонтаж — стеллаж кита + монтажники)
//   // ============================================================================
//   {
//     id: 'NODE-ASSY',
//     stageCode: 'STG-04',
//     roomId: 'R01-04',
//     title: 'Сборка и электромонтаж',
//     subtitle: 'Чистая сборочная зона',

//     theme: {
//       variant: 'clean_workshop',
//       accentColor: 'oklch(0.62 0.19 250)', // Синий акцент Siemens / чистой зоны
//       headerBgColor: 'oklch(0.22 0.04 250)',
//     },

//     layout: {
//       phaseIndex: 2,      // Третья колонка (сюда сходятся ветки Киттинга и Слесарки)
//       orderInPhase: 0,
//       sizingMode: 'auto',
//       bounds: { x: 760, y: 150, width: 340, height: 390 },
//       routingPaddingPx: 20,
//     },

//     // --- КОНСТРУКТОР ИНФОГРАФИКИ (Другой набор фигур: стеллаж-лоток + стол + монтажник) ---
//     infographicScene: {
//       canvasHeight: 130,
//       viewBox: '0 0 340 130',
//       layers: [
//         {
//           layerId: 'layer-kit-rack',
//           shapeId: 'rack-kitting-trolley', // Тележка-стеллаж с лотками Siemens
//           kind: 'rack',
//           transform: { x: 16, y: 22, scale: 0.95, flipX: false },
//           colors: {
//             primary: 'oklch(0.55 0.03 250)',
//             secondary: 'oklch(0.68 0.17 165)', // Зеленый цвет укомплектованных коробок
//           },
//           zIndex: 1,
//           tooltip: 'Лоток комплектации (Кит 100%)',
//         },
//         {
//           layerId: 'layer-tilted-table',
//           shapeId: 'workbench-tilted-panel', // Поворотный монтажный стол с панелью
//           kind: 'workbench',
//           transform: { x: 115, y: 28, scale: 1.0, flipX: false },
//           colors: {
//             primary: 'oklch(0.42 0.04 250)',
//             secondary: 'oklch(0.65 0.18 250)',
//           },
//           zIndex: 1,
//         },
//         {
//           layerId: 'layer-wiring-tech',
//           shapeId: 'avatar-electrician-crimper', // Фигура монтажника с кримпером
//           kind: 'avatar_illustration',
//           transform: { x: 230, y: 20, scale: 1.05, flipX: false },
//           colors: {
//             primary: 'oklch(0.62 0.19 250)',
//             secondary: 'oklch(0.75 0.15 55)',
//           },
//           zIndex: 2,
//         },
//       ],
//     },

//     // --- АКТИВНЫЕ ИНТЕРАКТИВНЫЕ ВИДЖЕТЫ КАРТОЧКИ ---
//     components: {
//       // 1. Исполнитель прямо сейчас на посту (этап in_progress)
//       actor: {
//         roleId: 'ROLE-WIRING-TECH',
//         roleTitle: 'Электромонтажник-схемщик',
//         avatarShapeId: 'icon-role-electrician',
//         assignedEmployee: {
//           employeeId: 'emp-4012',
//           fullName: 'Коваленко А.В.',
//         },
//       },

//       // 2. Схемы и таблицы соединений (из OP-0401..0405)
//       documents: [
//         {
//           docTypeId: 'DOC-TYPE-01',
//           code: 'Э3',
//           title: 'Схема электрическая принципиальная',
//           direction: 'in',
//           fileUrl: '/api/orders/WO-2026-0048/docs/e3-schema.pdf',
//           isReady: true,
//         },
//         {
//           docTypeId: 'DOC-TYPE-02',
//           code: 'Э4',
//           title: 'Схема соединений',
//           direction: 'in',
//           fileUrl: '/api/orders/WO-2026-0048/docs/e4-wiring.pdf',
//           isReady: true,
//         },
//         {
//           docTypeId: 'DOC-TYPE-07',
//           code: 'ТЭ',
//           title: 'Таблица соединений проводов',
//           direction: 'in',
//           fileUrl: '/api/orders/WO-2026-0048/docs/wire-table.xlsx',
//           isReady: true,
//         },
//       ],

//       // 3. Виджет стеллажа/кита (на NODE-METAL его не было, а здесь есть!)
//       rack: {
//         binId: 'WIP-R01-04-T02',
//         label: 'Кит аппаратуры Siemens и бирок',
//         fillPercentage: 100,
//         itemsSummary: '48 / 48 поз.',
//         linkedLayerId: 'layer-kit-rack',
//       },

//       // 4. Оборудование поста сборки
//       machines: [
//         {
//           eqId: 'EQ-CRIMP-HYD',
//           name: 'Пресс КВТ ПГРс-240 + фен Steinel',
//           status: 'busy',
//         },
//       ],

//       // 5. Прогресс по операциям ["OP-0401", "OP-0402", "OP-0403", "OP-0404", "OP-0405"]
//       operationsSummary: {
//         totalOperationsCount: 5,
//         completedOperationsCount: 3, // Выполнили OP-0401..0403, сейчас идёт OP-0404
//         plannedMinutes: 385,
//         actualMinutes: 240,
//       },
//     },

//     runtime: {
//       status: 'in_progress',
//       progressPct: 64,
//       startedAt: '2026-12-30T10:30:00Z',
//       estimatedFinishAt: '2026-12-30T17:15:00Z',
//       clientVisible: true,
//       clientLabel: 'Монтаж аппаратуры и расключение',
//     },
//   },
// ];



// // # 1. В режиме «Редактор технологий» (Design-Time): поля assignedEmployee и runtime пустые (status: 'pending'), а конструктор SVG-сцены разрешает перетаскивать фигуры (layerId), менять x, y, scale, нажимать кнопку flipX и перекрашивать слои.
// // # 2. В режиме «Трекинг заказа» (Runtime): при клике на бейдж документа (Э3, ВО, ЧД-Ш) открывается модальное окно с PDF из fileUrl; при наведении на плашку станка EQ-BUS-120 или кита WIP-R01-04-T02 подсвечивается соответствующий linkedLayerId прямо на векторной иллюстрации внутри карточки.