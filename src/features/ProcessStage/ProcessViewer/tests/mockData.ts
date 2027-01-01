// ============================================================================
// mockData.ts — Мок-данные для ProcessStageView (процесс «Электромонтаж элеватора»)
// Источник: 01_process_template.yml + 03_operations.yml + 06_materials_catalog.yml
//           + 07_runtime_montazh.yml (захардкожено в mock)
// ============================================================================

import type { ProcessStageData } from '../../ProcessShared/types/models';

export const mockProcessStageData: ProcessStageData = {
  // --- Метаданные процесса ---
  meta: {
    templateId: 'TPL-ELEVATOR-SITE-ELEC-01',
    name: 'Электромонтажные и пусконаладочные работы на зерновом элеваторе',
    version: '1.0',
    applicableStandards: [
      { code: 'ПУЭ гл. 1.7', scope: 'Заземление, ПСИ, электроустановки в пылевых зонах В-IIа' },
      { code: 'IEC 60364-6', scope: 'Первичная проверка: осмотр, непрерывность PE, Rиз' },
      { code: 'СП 76.13330', scope: 'Правила производства и приёмки ЭМР' },
    ],
  },

  // --- Runtime процесса ---
  runtime: {
    instanceId: 'WO-2026-0147',
    plannedStart: '2026-12-30',
    plannedEnd: '2027-02-15',
    responsibleEmployee: { employeeId: 'emp-0001', fullName: 'Иванов И.И.' },
    progressPct: 34,
  },

  // --- Задачи и операции ---
  tasks: [
    // ═════════════════════════════════════════════════════════════════════
    // ЗАДАЧА 1: ЭМР-01 Приёмка фронта работ и комплектации (completed)
    // ═════════════════════════════════════════════════════════════════════
    {
      taskId: 'NODE-ELV-01',
      code: 'ЭМР-01',
      title: 'Приёмка фронта работ и комплектации',
      subtitle: 'Входной контроль ПСД, ТМЦ и готовности механомонтажа',
      status: 'completed',
      operations: [
        {
          opId: 'OP-ELV-0101',
          name: 'Проверка комплектности рабочей документации со штампом «В производство работ»',
          description: 'Проверить наличие и актуальность комплекта ПСД: план трасс, кабельный журнал, схемы Э4/ТЭ. Штамп «В производство работ» обязателен. При отсутствии любого документа операция блокируется.',
          status: 'completed',
          infographic: '/mimic/elv-01-01.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-LEAD',
              form: {
                kind: 'checklist',
                title: 'Проверка комплектности ПСД',
                items: [
                  { key: 'plan_trass', label: 'План трасс', required: true },
                  { key: 'cable_jour', label: 'Кабельный журнал', required: true },
                  { key: 'e4_te', label: 'Э4 / ТЭ', required: true },
                  { key: 'stamp_ok', label: 'Штамп «В производство работ»', required: true },
                ],
              },
              employee: { employeeId: 'emp-0001', fullName: 'Иванов И.И.' },
              formState: { plan_trass: true, cable_jour: true, e4_te: true, stamp_ok: true },
            },
          ],
          requiredDocs: ['DOC-ELV-01', 'DOC-ELV-04', 'DOC-ELV-06'],
          equipmentId: null,
          kitId: null,
          normTimeMin: 60,
          qtyPlanned: 1,
          qtyActual: 1,
          actualMin: 55,
        },
        {
          opId: 'OP-ELV-0102',
          name: 'Приёмка по акту строительной части и смонтированных механизмов',
          description: 'Осмотреть закладные, проёмы, контур PE и смонтированные механизмы. Оформить акт готовности стройчасти.',
          status: 'completed',
          infographic: '/mimic/elv-01-02.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-LEAD',
              form: {
                kind: 'fields',
                title: 'Акт готовности стройчасти',
                fields: [
                  { key: 'node_id', label: 'Технологический узел', type: 'text', required: true },
                  { key: 'has_defects', label: 'Обнаружены дефекты', type: 'boolean', required: true },
                  { key: 'defect_notes', label: 'Описание дефектов', type: 'textarea' },
                ],
              },
              employee: { employeeId: 'emp-0001', fullName: 'Иванов И.И.' },
              formState: { node_id: 'узел 1', has_defects: false },
            },
          ],
          requiredDocs: ['DOC-ELV-02', 'DOC-ELV-03'],
          equipmentId: null,
          kitId: null,
          normTimeMin: 90,
          qtyPlanned: 1,
          qtyActual: 1,
          actualMin: 85,
        },
        {
          opId: 'OP-ELV-0103',
          name: 'Входной контроль ТМЦ: проверка маркировки взрывозащиты (Ex / Zone 22)',
          description: 'Проверить маркировку Ex на датчиках, клеммных коробках и шкафах. Составить ведомость ВК.',
          status: 'completed',
          infographic: '/mimic/elv-01-03.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-STORE',
              form: {
                kind: 'checklist',
                title: 'Входной контроль партии',
                items: [
                  { key: 'marking_ok', label: 'Маркировка Ex читаемая', required: true },
                  { key: 'certs_ok', label: 'Сертификаты в наличии', required: true },
                  { key: 'qty_ok', label: 'Количество соответствует', required: true },
                ],
              },
              employee: { employeeId: 'emp-0002', fullName: 'Петров П.П.' },
              formState: { marking_ok: true, certs_ok: true, qty_ok: true },
            },
          ],
          requiredDocs: ['DOC-ELV-04', 'DOC-ELV-03'],
          equipmentId: null,
          kitId: null,
          normTimeMin: 75,
          qtyPlanned: 1,
          qtyActual: 1,
          actualMin: 70,
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════
    // ЗАДАЧА 2: ЭМР-02 Монтаж шкафов ШУ и контура заземления (completed)
    // ═════════════════════════════════════════════════════════════════════
    {
      taskId: 'NODE-ELV-02',
      code: 'ЭМР-02',
      title: 'Монтаж шкафов ШУ и контура заземления',
      subtitle: 'Установка рам, крепление ШУ, магистраль PE / СУП',
      status: 'completed',
      operations: [
        {
          opId: 'OP-ELV-0201',
          name: 'Разметка, монтаж опорных рам и анкеровка шкафов ШУ',
          description: 'Разметить места установки шкафов, смонтировать опорные рамы из швеллера, заанкерить шкафы.',
          status: 'completed',
          infographic: '/mimic/elv-02-01.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-ELEC',
              form: {
                kind: 'fields',
                title: 'Установка шкафа',
                fields: [
                  { key: 'cabinet_no', label: '№ шкафа по проекту', type: 'text', required: true },
                  { key: 'vertical_dev_mm', label: 'Отклонение по вертикали', type: 'number', max: 2, unit: 'мм' },
                  { key: 'anchor_torque_ok', label: 'Анкера затянуты', type: 'boolean', required: true },
                ],
              },
              employee: { employeeId: 'emp-0003', fullName: 'Сидоров С.С.' },
              formState: { cabinet_no: 'ШУ-1', vertical_dev_mm: 1, anchor_torque_ok: true },
            },
          ],
          requiredDocs: ['DOC-ELV-02'],
          equipmentId: null,
          kitId: 'KIT-ELV-MOUNT',
          normTimeMin: 90,
          qtyPlanned: 6,
          qtyActual: 6,
          actualMin: 540,
        },
        {
          opId: 'OP-ELV-0202',
          name: 'Прокладка магистральной полосы заземления (40×4) и присоединение ШУ к PE',
          description: 'Проложить полосу заземления 40×4, выполнить сварные соединения внахлёст, присоединить корпуса шкафов к PE.',
          status: 'completed',
          infographic: '/mimic/elv-02-02.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-ELEC',
              form: {
                kind: 'checklist',
                title: 'Монтаж PE',
                items: [
                  { key: 'weld_done', label: 'Сварные соединения выполнены', required: true },
                  { key: 'paint_done', label: 'Швы окрашены', required: true },
                  { key: 'pe_screw_ok', label: 'Присоединение ШУ к PE затянуто', required: true },
                ],
              },
              employee: { employeeId: 'emp-0003', fullName: 'Сидоров С.С.' },
              formState: { weld_done: true, paint_done: true, pe_screw_ok: true },
            },
          ],
          requiredDocs: ['DOC-ELV-02'],
          equipmentId: 'EQ-ELV-WELD-INV',
          kitId: 'KIT-ELV-WELD',
          normTimeMin: 45,
          qtyPlanned: 6,
          qtyActual: 6,
          actualMin: 270,
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════
    // ЗАДАЧА 3A: ЭМР-03А Монтаж кабельных трасс (in_progress)
    // ═════════════════════════════════════════════════════════════════════
    {
      taskId: 'NODE-ELV-03A',
      code: 'ЭМР-03А',
      title: 'Монтаж кабельных трасс (лотки и трубы)',
      subtitle: 'Сетчатые лотки по галереям, трубы под дорогами',
      status: 'in_progress',
      operations: [
        {
          opId: 'OP-ELV-0301',
          name: 'Установка консолей, стоек и подвесов для кабельных трасс',
          description: 'Разметить и установить консоли/стойки/подвесы по трассе на галереях и в норийной башне.',
          status: 'completed',
          infographic: '/mimic/elv-03a-01.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-ELEC',
              form: {
                kind: 'fields',
                title: 'Установка консолей',
                fields: [
                  { key: 'tray_section', label: 'Участок трассы', type: 'text', required: true },
                  { key: 'length_m', label: 'Длина', type: 'number', unit: 'м' },
                ],
              },
              employee: { employeeId: 'emp-0004', fullName: 'Кузнецов К.К.' },
              formState: { tray_section: 'Галерея 1', length_m: 450 },
            },
          ],
          requiredDocs: ['DOC-ELV-01'],
          equipmentId: null,
          kitId: 'KIT-ELV-MOUNT',
          normTimeMin: 65,
          qtyPlanned: 45,
          qtyActual: 45,
          actualMin: 2800,
        },
        {
          opId: 'OP-ELV-0302',
          name: 'Сборка секций сетчатых лотков, установка разделителей и перемычек PE',
          description: 'Собрать секции сетчатых лотков, установить разделители (сила/сигнал), смонтировать перемычки заземления PE.',
          status: 'in_progress',
          infographic: '/mimic/elv-03a-02.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-ELEC',
              form: {
                kind: 'checklist',
                title: 'Сборка лотков',
                items: [
                  { key: 'sections_joined', label: 'Секции соединены', required: true },
                  { key: 'dividers_ok', label: 'Разделители установлены', required: true },
                  { key: 'pe_continuous', label: 'Непрерывность PE проверена', required: true },
                ],
              },
              employee: { employeeId: 'emp-0004', fullName: 'Кузнецов К.К.' },
              formState: { sections_joined: true, dividers_ok: false, pe_continuous: false },
            },
          ],
          requiredDocs: ['DOC-ELV-01'],
          equipmentId: null,
          kitId: 'KIT-ELV-MOUNT',
          normTimeMin: 80,
          qtyPlanned: 45,
          qtyActual: 22,
          actualMin: 1800,
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════
    // ЗАДАЧА 3B: ЭМР-03Б Монтаж датчиков, коробок и постов (in_progress)
    // ═════════════════════════════════════════════════════════════════════
    {
      taskId: 'NODE-ELV-03B',
      code: 'ЭМР-03Б',
      title: 'Монтаж датчиков, коробок и постов на механизмы',
      subtitle: 'Обвязка норий/конвейеров + локальные кабели',
      status: 'in_progress',
      operations: [
        {
          opId: 'OP-ELV-0311',
          name: 'Установка кронштейнов и монтаж датчиков на механизм',
          description: 'Смонтировать кронштейны и установить датчики (подпора, схода ленты, скорости, уровня).',
          status: 'completed',
          infographic: '/mimic/elv-03b-01.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-INST',
              form: {
                kind: 'fields',
                title: 'Установка датчика',
                fields: [
                  { key: 'sensor_tag', label: 'Позиция датчика', type: 'text', required: true },
                  { key: 'gap_mm', label: 'Зазор до цели', type: 'number', unit: 'мм' },
                  { key: 'mech_ok', label: 'Механика свободна', type: 'boolean', required: true },
                ],
              },
              employee: { employeeId: 'emp-0005', fullName: 'Морозов М.М.' },
              formState: { sensor_tag: 'S-011', gap_mm: 5, mech_ok: true },
            },
          ],
          requiredDocs: ['DOC-ELV-03'],
          equipmentId: null,
          kitId: 'KIT-ELV-INST',
          normTimeMin: 25,
          qtyPlanned: 96,
          qtyActual: 32,
          actualMin: 800,
        },
        {
          opId: 'OP-ELV-0313',
          name: 'Прокладка локальных кабелей от датчиков и постов КУ до клеммной коробки',
          description: 'Проложить локальные линии в металлорукаве ПВХ от датчиков и постов до КК.',
          status: 'pending',
          infographic: '/mimic/elv-03b-03.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-INST',
              form: {
                kind: 'fields',
                title: 'Локальная линия',
                fields: [
                  { key: 'line_id', label: 'ID линии', type: 'text', required: true },
                  { key: 'mlr_ok', label: 'Металлорукав уложен', type: 'boolean', required: true },
                ],
              },
            },
          ],
          requiredDocs: ['DOC-ELV-03', 'DOC-ELV-06'],
          equipmentId: null,
          kitId: 'KIT-ELV-INST',
          normTimeMin: 20,
          qtyPlanned: 144,
          qtyActual: 0,
          actualMin: 0,
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════
    // ЗАДАЧА ALM: Предпусковая сигнализация (pending)
    // ═════════════════════════════════════════════════════════════════════
    {
      taskId: 'NODE-ALM',
      code: 'TPL-ELEVATOR-AUDIBLE-ALARM',
      title: 'Монтаж и наладка предпусковой сигнализации',
      subtitle: 'Сирены, маяки, огнестойкий кабель, таймер задержки пуска',
      status: 'pending',
      operations: [
        {
          opId: 'OP-ALM-0101',
          name: 'Монтаж кронштейнов и звуковых сирен IP65/Ex',
          description: 'Установить кронштейны и звуковые сирены (С-40 / ВС-24) на высоте в зонах слышимости.',
          status: 'pending',
          infographic: '/mimic/alm-01-01.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-INST',
              form: {
                kind: 'fields',
                title: 'Установка сирены',
                fields: [
                  { key: 'siren_tag', label: 'Позиция сирены', type: 'text', required: true },
                  { key: 'height_m', label: 'Высота установки', type: 'number', unit: 'м' },
                ],
              },
            },
          ],
          requiredDocs: ['DOC-ALM-01'],
          equipmentId: null,
          kitId: 'KIT-ELV-INST',
          normTimeMin: 45,
          qtyPlanned: 8,
          qtyActual: 0,
          actualMin: 0,
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════
    // ЗАДАЧА 4: ЭМР-04 Прокладка кабелей (pending) — есть активные dependsOn
    // ═════════════════════════════════════════════════════════════════════
    {
      taskId: 'NODE-ELV-04',
      code: 'ЭМР-04',
      title: 'Прокладка кабелей по кабельному журналу',
      subtitle: 'Питание ЩС → ШУ и линии ШУ → двигатели / КК / сигнализация',
      status: 'pending',
      operations: [
        {
          opId: 'OP-ELV-0401',
          name: 'Прокладка магистральных питающих кабелей от ЩС до ШУ',
          description: 'Проложить магистральные кабели от главной щитовой до шкафов управления.',
          status: 'pending',
          infographic: '/mimic/elv-04-01.png',
          // Активные зависимости: OP-ELV-0302 (in_progress) и OP-ELV-0313 (pending)
          dependsOn: [
            { taskCode: 'ЭМР-03А', opId: 'OP-ELV-0302' },
            { taskCode: 'ЭМР-03Б', opId: 'OP-ELV-0313' },
          ],
          participants: [
            {
              roleId: 'ROLE-ELV-ELEC',
              form: {
                kind: 'fields',
                title: 'Протяжка магистральных кабелей',
                fields: [
                  { key: 'cable_tag', label: 'Марка по журналу', type: 'text', required: true },
                  { key: 'length_m', label: 'Длина', type: 'number', unit: 'м' },
                  { key: 'bend_ok', label: 'Радиус изгиба соблюдён', type: 'boolean', required: true },
                ],
              },
            },
          ],
          requiredDocs: ['DOC-ELV-04', 'DOC-ELV-01'],
          equipmentId: 'EQ-ELV-CABLE-JACK',
          kitId: 'KIT-ELV-CABLE',
          normTimeMin: 140,
          qtyPlanned: 18,
          qtyActual: 0,
          actualMin: 0,
        },
        {
          opId: 'OP-ELV-0402',
          name: 'Прокладка силовых кабелей двигателей и контрольных кабелей от ШУ до КК',
          description: 'Проложить силовые и контрольные кабели от ШУ до двигателей, клеммных коробок и постов.',
          status: 'pending',
          infographic: '/mimic/elv-04-02.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-ELEC',
              form: {
                kind: 'fields',
                title: 'Протяжка кабеля к механизму',
                fields: [
                  { key: 'equip_tag', label: 'Позиция механизма', type: 'text', required: true },
                  { key: 'length_m', label: 'Длина', type: 'number', unit: 'м' },
                ],
              },
            },
          ],
          requiredDocs: ['DOC-ELV-04', 'DOC-ELV-01'],
          equipmentId: null,
          kitId: 'KIT-ELV-CABLE',
          normTimeMin: 120,
          qtyPlanned: 24,
          qtyActual: 0,
          actualMin: 0,
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════
    // ЗАДАЧА 5: ЭМР-05 Замер изоляции и расключение (pending)
    // ═════════════════════════════════════════════════════════════════════
    {
      taskId: 'NODE-ELV-05',
      code: 'ЭМР-05',
      title: 'Замер изоляции и расключение ШУ и КК',
      subtitle: 'Мегаомметр ДО подключения → герметизация IP66 → расключение',
      status: 'pending',
      operations: [
        {
          opId: 'OP-ELV-0501',
          name: 'Измерение сопротивления изоляции кабелей мегаомметром ДО подключения жил',
          description: 'Проверить сопротивление изоляции всех силовых и контрольных кабелей мегаомметром 500/1000 В.',
          status: 'pending',
          infographic: '/mimic/elv-05-01.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-ETL',
              form: {
                kind: 'readings',
                title: 'Протокол замера изоляции',
                fields: [
                  { key: 'line_id', label: 'ID линии', type: 'text', required: true },
                  { key: 'r_isolation', label: 'Rиз', type: 'number', min: 0.5, unit: 'МОм' },
                  { key: 'verdict', label: 'Вердикт', type: 'enum', values: ['годен', 'брак'] },
                ],
              },
            },
          ],
          requiredDocs: ['DOC-ELV-04'],
          equipmentId: 'EQ-ELV-MEGGER',
          kitId: null,
          normTimeMin: 50,
          qtyPlanned: 42,
          qtyActual: 0,
          actualMin: 0,
        },
        {
          opId: 'OP-ELV-0502',
          name: 'Ввод кабелей через герметичные сальники PG/M IP66 с обжимом НШВИ',
          description: 'Ввести кабели в ШУ и КК через сертифицированные пыленепроницаемые сальники. Обжать жилы гильзами НШВИ.',
          status: 'pending',
          infographic: '/mimic/elv-05-02.png',
          // Зависимость внутри той же задачи: OP-ELV-0501 (pending)
          dependsOn: [{ taskCode: 'ЭМР-05', opId: 'OP-ELV-0501' }],
          participants: [
            {
              roleId: 'ROLE-ELV-ELEC',
              form: {
                kind: 'fields',
                title: 'Кабельный ввод',
                fields: [
                  { key: 'cable_tag', label: 'Марка кабеля', type: 'text', required: true },
                  { key: 'seal_size', label: 'Типоразмер сальника', type: 'text' },
                  { key: 'torque_ok', label: 'Сальник затянут', type: 'boolean', required: true },
                ],
              },
            },
          ],
          requiredDocs: ['DOC-ELV-06'],
          equipmentId: null,
          kitId: 'KIT-ELV-TERM',
          normTimeMin: 55,
          qtyPlanned: 42,
          qtyActual: 0,
          actualMin: 0,
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════
    // ЗАДАЧА 6: ПНР-01 Прозвонка и подача напряжения (pending)
    // ═════════════════════════════════════════════════════════════════════
    {
      taskId: 'NODE-ELV-06',
      code: 'ПНР-01',
      title: 'Прозвонка, ЭТЛ и подача напряжения на ШУ',
      subtitle: 'Металлосвязь PE, фаза-ноль, прозвонка, подача от ЩС',
      status: 'pending',
      operations: [
        {
          opId: 'OP-ELV-0601',
          name: 'Низковольтная прозвонка всех цепей управления и проверка отсутствия КЗ',
          description: 'Прозвонить все цепи управления, датчиков и блокировок на отсутствие обрывов и КЗ фаз на землю.',
          status: 'pending',
          infographic: '/mimic/elv-06-01.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-PNR',
              form: {
                kind: 'checklist',
                title: 'Прозвонка цепей',
                items: [
                  { key: 'no_breaks', label: 'Обрывов нет', required: true },
                  { key: 'no_short', label: 'КЗ фаз нет', required: true },
                  { key: 'polarity', label: 'Полярность/фазировка верна', required: true },
                ],
              },
            },
          ],
          requiredDocs: ['DOC-ELV-05', 'DOC-ELV-06'],
          equipmentId: 'EQ-ELV-MULTIMETER',
          kitId: null,
          normTimeMin: 90,
          qtyPlanned: 6,
          qtyActual: 0,
          actualMin: 0,
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════
    // ЗАДАЧА 7: ПНР-02 Индивидуальная наладка (pending)
    // ═════════════════════════════════════════════════════════════════════
    {
      taskId: 'NODE-ELV-07',
      code: 'ПНР-02',
      title: 'Индивидуальная наладка узлов (ИИ)',
      subtitle: 'Пуск двигателей в местном режиме + авторежим с имитацией датчиков',
      status: 'pending',
      operations: [
        {
          opId: 'OP-ELV-0701',
          name: 'Толчковый пуск двигателей и проверка фазировки',
          description: 'Кратковременный толчковый пуск каждого двигателя в местном наладочном режиме.',
          status: 'pending',
          infographic: '/mimic/elv-07-01.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-PNR',
              form: {
                kind: 'fields',
                title: 'Проверка направления вращения',
                fields: [
                  { key: 'motor_tag', label: 'Позиция двигателя', type: 'text', required: true },
                  { key: 'direction_ok', label: 'Направление вращения верно', type: 'boolean', required: true },
                ],
              },
            },
          ],
          requiredDocs: ['DOC-ELV-05', 'DOC-ELV-07'],
          equipmentId: 'EQ-ELV-CLAMP',
          kitId: null,
          normTimeMin: 20,
          qtyPlanned: 32,
          qtyActual: 0,
          actualMin: 0,
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════
    // ЗАДАЧА 8: ПНР-03 Комплексный пуск (pending)
    // ═════════════════════════════════════════════════════════════════════
    {
      taskId: 'NODE-ELV-08',
      code: 'ПНР-03',
      title: 'Комплексный пуск линии и сдача в эксплуатацию',
      subtitle: 'Каскадный автозапуск маршрута, звуковая сигнализация, аварийные блокировки',
      status: 'pending',
      operations: [
        {
          opId: 'OP-ELV-0801',
          name: 'Проверка автоматического каскадного пуска с предпусковой сигнализацией',
          description: 'Проверить автоматический каскадный пуск технологического маршрута с предпусковой сигнализацией.',
          status: 'pending',
          infographic: '/mimic/elv-08-01.png',
          dependsOn: [],
          participants: [
            {
              roleId: 'ROLE-ELV-PNR',
              form: {
                kind: 'checklist',
                title: 'Каскадный пуск',
                items: [
                  { key: 'alarm_ok', label: 'Предпусковая сигнализация работает', required: true },
                  { key: 'delay_ok', label: 'Задержка ≥ 10 с', required: true },
                  { key: 'cascade_ok', label: 'Каскадный пуск отработан', required: true },
                ],
              },
            },
          ],
          requiredDocs: ['DOC-ELV-07', 'DOC-ELV-14'],
          equipmentId: 'EQ-ELV-LUX-SOUND',
          kitId: null,
          normTimeMin: 60,
          qtyPlanned: 1,
          qtyActual: 0,
          actualMin: 0,
        },
      ],
    },
  ],

  // --- Каталоги ---
  catalogs: {
    // Роли (6)
    roles: [
      { roleId: 'ROLE-ELV-LEAD', title: 'Производитель работ (прораб) / Ответственный за электрохозяйство' },
      { roleId: 'ROLE-ELV-STORE', title: 'Кладовщик приобъектного склада ТМЦ' },
      { roleId: 'ROLE-ELV-ELEC', title: 'Электромонтажник по силовым сетям и электрооборудованию' },
      { roleId: 'ROLE-ELV-INST', title: 'Электромонтажник по КИПиА' },
      { roleId: 'ROLE-ELV-ETL', title: 'Инженер-испытатель ЭТЛ' },
      { roleId: 'ROLE-ELV-PNR', title: 'Инженер по наладке АСУТП и электропривода (ПНР)' },
    ],

    // Документы (17) — полные названия для списка на телефоне
    documents: [
      { docTypeId: 'DOC-ELV-01', code: 'План трасс', name: 'План расположения электрооборудования и прокладки кабельных трасс' },
      { docTypeId: 'DOC-ELV-02', code: 'План ШУ', name: 'План установки шкафов управления и схема контура заземления / СУП' },
      { docTypeId: 'DOC-ELV-03', code: 'Чертежи обвязки', name: 'Чертежи установки датчиков, клеммных коробок и постов на механизмы' },
      { docTypeId: 'DOC-ELV-04', code: 'Кабельный журнал', name: 'Кабельный журнал силовых, контрольных и сигнальных линий' },
      { docTypeId: 'DOC-ELV-05', code: 'Э3', name: 'Схема электрическая принципиальная шкафов и цепей управления' },
      { docTypeId: 'DOC-ELV-06', code: 'Э4 / ТЭ', name: 'Схемы и таблицы внешних подключений (ШУ, КК, двигатели, датчики)' },
      { docTypeId: 'DOC-ELV-07', code: 'Алгоритм АСУТП', name: 'Описание алгоритма работы линии, блокировок, задержек и карта уставок' },
      { docTypeId: 'DOC-ALM-01', code: 'План оповещателей', name: 'План расположения сирен, маяков и трасс огнестойкого кабеля' },
      { docTypeId: 'DOC-ALM-02', code: 'Акт проверки сигнализации', name: 'Акт проверки предпусковой звуковой/световой сигнализации' },
      { docTypeId: 'DOC-ELV-08', code: 'Акт готовности', name: 'Акт приёмки строительной и механической готовности под электромонтаж' },
      { docTypeId: 'DOC-ELV-09', code: 'Ведомость ВК', name: 'Ведомость входного контроля ШУ, кабелей, датчиков и взрывозащиты Ex' },
      { docTypeId: 'DOC-ELV-10', code: 'Акт скрытых работ', name: 'Акт освидетельствования скрытых работ (контур заземления, трубы в грунте)' },
      { docTypeId: 'DOC-ELV-11', code: 'Протокол изоляции', name: 'Протокол измерения сопротивления изоляции кабелей мегаомметром' },
      { docTypeId: 'DOC-ELV-12', code: 'Протокол ЭТЛ', name: 'Протоколы ЭТЛ: металлосвязь PE и петля «фаза-ноль»' },
      { docTypeId: 'DOC-ELV-13', code: 'Акт подачи напряжения', name: 'Акт допуска и подачи рабочего напряжения от щитовой на ШУ' },
      { docTypeId: 'DOC-ELV-14', code: 'Акт ИИ', name: 'Акт индивидуальных испытаний оборудования на холостом ходу' },
      { docTypeId: 'DOC-ELV-15', code: 'Акт КО', name: 'Акт комплексного опробования технологической линии (72 часа)' },
    ],

    // Оборудование (8)
    equipment: [
      { eqId: 'EQ-ELV-MEGGER', name: 'Мегаомметр цифровой (500/1000/2500 В)' },
      { eqId: 'EQ-ELV-LOOPTESTER', name: 'Измеритель параметров электробезопасности (петля фаза-ноль, металлосвязь, УЗО)' },
      { eqId: 'EQ-ELV-MULTIMETER', name: 'Мультиметр True-RMS с прозвонкой и генератором 4–20 мА' },
      { eqId: 'EQ-ELV-CLAMP', name: 'Токоизмерительные клещи (Inrush, чередование фаз)' },
      { eqId: 'EQ-ELV-LUX-SOUND', name: 'Люксметр-шумомер (освещённость и слышимость сирен)' },
      { eqId: 'EQ-ELV-WELD-INV', name: 'Инвертор сварочный MMA (контур 40×4 и консоли)' },
      { eqId: 'EQ-ELV-CABLE-JACK', name: 'Домкраты кабельные винтовые (барабаны до 3 т)' },
      { eqId: 'EQ-ELV-MARKER-PRN', name: 'Портативный принтер кабельных бирок и кембриков' },
    ],

    // Комплекты инструмента (6)
    toolKits: [
      { kitId: 'KIT-ELV-MOUNT', name: 'Комплект монтажника трасс и шкафов' },
      { kitId: 'KIT-ELV-WELD', name: 'Комплект сварщика контура PE' },
      { kitId: 'KIT-ELV-PIPE', name: 'Комплект для трубных переходов под дорогами' },
      { kitId: 'KIT-ELV-INST', name: 'Комплект монтажника КИПиА' },
      { kitId: 'KIT-ELV-CABLE', name: 'Комплект бригады кабельной протяжки' },
      { kitId: 'KIT-ELV-TERM', name: 'Комплект расключника VDE 1000V' },
    ],
  },
};