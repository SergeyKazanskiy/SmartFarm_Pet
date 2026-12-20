/**
 * Модель «Модельный график: этапы оплаты и стадии».
 *
 * Два уровня времени:
 *  - stage.weekStart / weekEnd — как в матрице, включительно (этап 1: 1–7).
 *    Соседние этапы делят пограничную неделю, поэтому для раскладки нельзя
 *    брать width = end - start + 1: используйте getStageBands().
 *  - track.weekStart + durationWeeks — длительность полосы в неделях.
 *    Все координаты раскладки считаются в неделях от старта (0 = начало 1-й недели).
 */

export type GanttStageId = string; // Строковый идентификатор этапа, например "E4" или "E5". Используется в ключах и ссылках.
export type GanttLifecycleId = string; // Строковый идентификатор жизненного цикла, например "M" или "P". Используется в ключах и ссылках.
export type GanttTrackId = string; // Строковый идентификатор дорожки, например "M:main" или "P:prep". Используется в ключах и ссылках.

export type GanttTrackKind = 'main' | 'prep'; // main — работа жизненного цикла, prep — подготовка внутри этапа

/** result — закрывает этап, running — продолжается, starting — начинается/возобновляется, none — не участвует. */
export type GanttCellMark = 'result' | 'running' | 'starting' | 'none';

/** Статусы готовности этапа: not_started — не проверялось, in_progress — проверялось, но не готово, ready_for_acceptance — готово к предъявлению, accepted — принято, blocked — есть открытые замечания. */
export type GanttReadinessStatus =
  | 'not_started'
  | 'in_progress'
  | 'ready_for_acceptance'
  | 'accepted'
  | 'blocked';

/** Статусы оплаты этапа: unpaid — не выставлен счёт, invoiced — выставлен счёт, paid — оплачено, withheld — удержано. */
export type GanttPaymentStatus = 'unpaid' | 'invoiced' | 'paid' | 'withheld';
export type GanttViewMode = 'chart' | 'table'; /** chart — диаграмма Ганта, table — табличный вид. */
export type GanttLoadStatus = 'idle' | 'loading' | 'ready' | 'error'; // idle — не загружено, loading — идёт загрузка, ready — данные загружены, error — ошибка загрузки
export type GanttStatusModel = 'demo' | 'contract' | 'as_built'; // demo — статусы проставлены для примера, contract — из договора, as_built — по факту

// ------------------------------- метаданные ------------------------------- //
export interface GanttMeta {
  id: string;
  title: string; // название проекта, например «Строительство завода» или «Поставка оборудования».
  subtitle: string; // краткое описание проекта, например «Проектирование и строительство» или «Поставка оборудования».
  totalWeeks: number; // всего недель в графике, включая переносы и буферные недели
  weekOrigin: string; // дата начала первой недели в формате ISO 8601, например «2024-01-01».
  version: number; // версия модели, увеличивается при изменении данных (для кэширования и сброса демо-статусов).
  updatedAt: string; // дата последнего обновления модели в формате ISO 8601, например «2024-01-01T12:00:00Z».
  statusModel: GanttStatusModel; // demo — статусы проставлены для примера, contract — из договора, as_built — по факту.
  disclaimer: string; // текстовое предупреждение, например «Данные для ознакомления. Не является официальным документом.»
  markLegend: Record<GanttCellMark, string>; // легенда для маркировки ячеек: result — закрывает этап, running — продолжается, starting — начинается/возобновляется, none — не участвует.
}

// ------------------------------- жизненные циклы ------------------------------- //
export interface GanttLifecycle {
  id: GanttLifecycleId; // Строковый идентификатор жизненного цикла, например "M" или "P". Используется в ключах и ссылках.
  order: number; // Порядок отображения в таблице и на диаграмме (меньше — выше).
  title: string; //  Короткое имя для строки графика: «Проектирование»
  fullTitle: string; // Полное имя для таблиц и подсказок: «Проектирование (П и Р)»
  color: string; // CSS-цвет полосы; при переносе в тему замените на var(--gantt-life-*)
}

// Этап готовности к предъявлению и оплаты. Включает в себя статус готовности, статус оплаты, вес этапа и условия закрытия.
export interface GanttStageReadiness {
  percent: number; // 0–100. Считается по принятым работам, а не по личным отметкам чек-листа
  status: GanttReadinessStatus; // Статус готовности этапа: not_started — не проверялось, in_progress — проверялось, но не готово, ready_for_acceptance — готово к предъявлению, accepted — принято, blocked — есть открытые замечания.
  blockingIssues: string[]; // Открытые замечания, из-за которых этап нельзя предъявить
  checkedAtWeek: number | null; // Неделя, на которой зафиксирована готовность (null — не проверялось)
}

// Этап оплаты. Включает в себя статус оплаты, процент оплаты, неделю оплаты и номер документа.
export interface GanttStagePayment {
  status: GanttPaymentStatus; // Статус оплаты этапа: unpaid — не выставлен счёт, invoiced — выставлен счёт, paid — оплачено, withheld — удержано
  percentPaid: number; // Сколько процентов от веса этапа уже оплачено: 0–100
  paidAtWeek: number | null; // Неделя, на которой зафиксирована оплата (null — не оплачено)
  documentRef: string | null; // Номер акта или счёта; null — реквизит ещё не заведён
}

// ------------------------------- этапы ------------------------------- //
export interface GanttStage {
  id: GanttStageId; // Строковый идентификатор этапа, например "E4" или "E5". Используется в ключах и ссылках.
  order: number; // Порядок отображения в таблице и на диаграмме (меньше — выше).
  title: string; // Короткое имя для таблицы и полосы графика: «Этап 1»
  weekStart: number; // Включительно, как в матрице. Первая неделя = 1.
  weekEnd: number; // Включительно, как в матрице. Первая неделя = 1.
  weightPct: number; // Вес этапа в оплате, %. Сумма по всем этапам = 100.
  cumulativePct: number; // Накопительный процент после приёмки этапа
  paymentCondition: string; // Что должно быть принято, чтобы этап закрылся
  closingLifecycleIds: GanttLifecycleId[]; // Жизненные циклы, которые закрывают этап (●). Обычно один, но может быть несколько.
  parallelLifecycleIds: GanttLifecycleId[]; // Жизненные циклы, которые идут параллельно (◐ и ○)
  readiness: GanttStageReadiness; // Статус готовности этапа: not_started — не проверялось, in_progress — проверялось, но не готово, ready_for_acceptance — готово к предъявлению, accepted — принято, blocked — есть открытые замечания.
  payment: GanttStagePayment; // Статус оплаты этапа: unpaid — не выставлен счёт, invoiced — выставлен счёт, paid — оплачено, withheld — удержано.
}

// ------------------------------- дорожки ------------------------------- //
export interface GanttTrack {
  id: GanttTrackId;
  lifecycleId: GanttLifecycleId; // Жизненный цикл, к которому относится дорожка. Используется в ключах и ссылках.
  kind: GanttTrackKind; // main — работа жизненного цикла, prep — подготовка внутри этапа
  label: string; // Полное имя работы для подсказки, например «Проектирование (П и Р)» или «Подготовка к монтажу (П)».
  shortLabel: string; // Короткое имя работы для подписи внутри полосы, например «Проектирование» или «Подготовка».
  weekStart: number; // Первая неделя, 1-based
  durationWeeks: number; // Длительность полосы в неделях. Для prep-дорожки может быть меньше, чем у main-дорожки.
}

// ------------------------------- ячейки ------------------------------- //
export interface GanttCellWork {
  title: string; // Короткое имя работы для подсказки, например «Проектирование (П и Р)» или «Подготовка к монтажу (П)».
  documents: string[]; // Список документов, которые нужно предъявить для закрытия работы. Например «Акт №1», «Счёт №2».
  roles: string[]; // Список ролей, которые участвуют в работе. Например «Проектировщик», «Монтажник».
  phase?: string; // Фаза/пакет работ, если задана в матрице. Например «Фаза 1», «Пакет 2».
  precondition?: string; // Условие, которое должно быть выполнено до начала работы. Например «Согласовать проект» или «Закупить оборудование».
}

export interface GanttCell {
  stageId: GanttStageId;
  lifecycleId: GanttLifecycleId;
  mark: GanttCellMark;
  works: GanttCellWork[];
}

/** Ключ — `${stageId}:${lifecycleId}`, например `E4:M`. */
export type GanttCells = Record<string, GanttCell>;

// ------------------------------- payload ------------------------------- //
export interface GanttPayload {
  meta: GanttMeta; // Метаданные графика: название, дата старта, версия, легенда.
  lifecycles: GanttLifecycle[]; // Жизненные циклы: проектирование, подготовка, монтаж, пусконаладка.
  stages: GanttStage[]; // Этапы: E1, E2, E3, E4, E5.
  tracks: GanttTrack[]; // Дорожки: проектирование, подготовка, монтаж, пусконаладка.
  cells: GanttCells; // Ячейки: пересечения этапов и жизненных циклов, с указанием маркировки и работ.
}

/* ------------------------------- раскладка ------------------------------- */
// Раскладка полос и сегментов для диаграммы Ганта. Координаты в неделях от старта (0 = начало 1-й недели).
export interface GanttStageBand {
  stageId: GanttStageId; // Этап, к которому относится полоса. Используется в ключах и ссылках.
  stage: GanttStage; // Этап, к которому относится полоса. Используется в ключах и ссылках.
  startWeek: number; // Начало в неделях от старта (0 = первая неделя).
  spanWeeks: number; // Длительность в неделях. Для соседних этапов не используйте end - start + 1, а берите spanWeeks из раскладки.
  leftPct: number; // Координата левого края полосы в процентах от ширины графика (0–100).
  widthPct: number; // Ширина полосы в процентах от ширины графика (0–100). Для соседних этапов не используйте end - start + 1, а берите widthPct из раскладки.
}

// Раскладка сегментов для диаграммы Ганта. Координаты в неделях от старта (0 = начало 1-й недели).
export interface GanttTrackSegment {
  trackId: GanttTrackId; // Дорожка, к которой относится сегмент. Используется в ключах и ссылках.
  stageId: GanttStageId; // Этап, к которому относится сегмент. Используется в ключах и ссылках.
  startWeek: number; // Начало в неделях от старта (0 = первая неделя).
  spanWeeks: number; // Длительность в неделях. Для соседних этапов не используйте end - start + 1, а берите spanWeeks из раскладки.
  leftPct: number; // Координата левого края сегмента в процентах от ширины графика (0–100).
  widthPct: number; // Ширина сегмента в процентах от ширины графика (0–100). Для соседних этапов не используйте end - start + 1, а берите widthPct из раскладки.
  isFirst: boolean; // true, если сегмент первый в дорожке (для рисования скругления слева).
  isLast: boolean; // true, если сегмент последний в дорожке (для рисования скругления справа).
}

// ------------------------------- строки ------------------------------- //
export interface GanttRow {
  lifecycle: GanttLifecycle; // Жизненный цикл, к которому относится строка. Используется в ключах и ссылках.
  tracks: GanttTrack[]; // Дорожки, которые относятся к жизненному циклу. Используется в ключах и ссылках.
  hasPrep: boolean; // true, если в строке есть и работа, и подготовка — нужны две дорожки.
}

/* --------------------------------- стор ---------------------------------- */
// Данные и UI-состояние для диаграммы Ганта. Разделены на два слайса, чтобы можно было сохранять UI-состояние при смене проекта или потере данных.
export interface GanttDataSlice {
  gantt_meta: GanttMeta | null; // Метаданные графика: название, дата старта, версия, легенда.
  gantt_lifecycles: GanttLifecycle[]; // Жизненные циклы: проектирование, подготовка, монтаж, пусконаладка.
  gantt_stages: GanttStage[]; // Этапы: E1, E2, E3, E4, E5.
  gantt_tracks: GanttTrack[]; // Дорожки: проектирование, подготовка, монтаж, пусконаладка.
  gantt_cells: GanttCells; // Ячейки: пересечения этапов и жизненных циклов, с указанием маркировки и работ.
  gantt_seed: GanttPayload | null; // Исходный снимок — для сброса демо-статусов.
  gantt_loadStatus: GanttLoadStatus; // idle — не загружено, loading — идёт загрузка, ready — данные загружены, error — ошибка загрузки
  gantt_loadError: string | null; // Сообщение об ошибке загрузки, если gantt_loadStatus = error
}

// UI-состояние для диаграммы Ганта. Разделено на два слайса, чтобы можно было сохранять UI-состояние при смене проекта или потере данных.
export interface GanttUiSlice {
  gantt_selectedStageId: GanttStageId | null; // Выбранный этап для подсветки и отображения в таблице. null — ничего не выбрано.
  gantt_selectedTrackId: GanttTrackId | null; // Выбранная дорожка для подсветки и отображения в таблице. null — ничего не выбрано.
  gantt_weekWidth: number; // Ширина недели в px: 12–32.
  gantt_showPrep: boolean; // true — показывать подготовку внутри этапа, false — скрывать.
  gantt_hiddenLifecycleIds: GanttLifecycleId[]; // Скрытые жизненные циклы. Если пустой массив, то показываются все.
  gantt_viewMode: GanttViewMode; // chart — диаграмма Ганта, table — табличный вид.
  gantt_detailOpen: boolean; // true — открыта панель с деталями выбранного этапа, false — закрыта.
}

export interface GanttStore extends GanttDataSlice, GanttUiSlice {}

// Готовность этапа к предъявлению. Используется для частичного обновления данных.
export type GanttReadinessPatch = Partial<
  Pick<GanttStageReadiness, 'percent' | 'status' | 'blockingIssues' | 'checkedAtWeek'>
>;

// Оплата этапа. Используется для частичного обновления данных.
export type GanttPaymentPatch = Partial<GanttStagePayment>;

export interface GanttActions {
  hydrate: (payload: GanttPayload) => void; // Загрузка данных в стор, перезаписывает все данные и UI-состояние.
  load: (fetcher: () => Promise<GanttPayload>) => Promise<void>; // Асинхронная загрузка данных в стор, перезаписывает все данные и UI-состояние.
  selectStage: (stageId: GanttStageId | null) => void; // Выбор этапа для подсветки и отображения в таблице. null — ничего не выбрано.
  toggleStage: (stageId: GanttStageId) => void; // Переключение выбора этапа: если выбран, то снимаем выбор, если не выбран, то выбираем.
  selectTrack: (trackId: GanttTrackId | null) => void; // Выбор дорожки для подсветки и отображения в таблице. null — ничего не выбрано.
  clearSelection: () => void; // Сброс выбора этапа и дорожки.
  setWeekWidth: (px: number) => void; // Установка ширины недели в px: 12–32.
  zoomIn: () => void;
  zoomOut: () => void;
  togglePrep: () => void; // Переключение показа подготовки внутри этапа: если показываем, то скрываем, если скрываем, то показываем.
  toggleLifecycle: (lifecycleId: GanttLifecycleId) => void; // Переключение показа жизненного цикла: если показываем, то скрываем, если скрываем, то показываем.
  showAllLifecycles: () => void; // Показать все жизненные циклы.
  setViewMode: (mode: GanttViewMode) => void;
  updateStageReadiness: (stageId: GanttStageId, patch: GanttReadinessPatch) => void; // Частичное обновление готовности этапа к предъявлению.
  setStagePayment: (stageId: GanttStageId, patch: GanttPaymentPatch) => void; // Частичное обновление оплаты этапа.
  resetModel: () => void; // Сброс модели к исходному снимку (для демо-статусов).
}

/** Контракт презентационного компонента: данные и колбэки только через пропсы. */
export interface GanttChartViewProps {
  meta: GanttMeta; // Метаданные графика: название, дата старта, версия, легенда.
  bands: GanttStageBand[]; // Раскладка полос для диаграммы Ганта. Координаты в неделях от старта (0 = начало 1-й недели).
  rows: GanttRow[]; // Раскладка строк для диаграммы Ганта. Координаты в неделях от старта (0 = начало 1-й недели).
  segmentsByTrack: Record<GanttTrackId, GanttTrackSegment[]>; // Раскладка сегментов для диаграммы Ганта. Координаты в неделях от старта (0 = начало 1-й недели).
  weekWidth: number; // Ширина недели в px: 12–32.
  showPrep: boolean; // true — показывать подготовку внутри этапа, false — скрывать.
  selectedStageId: GanttStageId | null; // Выбранный этап для подсветки и отображения в таблице. null — ничего не выбрано.
  onSelectStage: (stageId: GanttStageId) => void; // Выбор этапа для подсветки и отображения в таблице. null — ничего не выбрано.
  onSelectTrack?: (trackId: GanttTrackId) => void; // Выбор дорожки для подсветки и отображения в таблице. null — ничего не выбрано.
  getCell?: (stageId: GanttStageId, lifecycleId: GanttLifecycleId) => GanttCell | null; // Получение ячейки по идентификаторам этапа и жизненного цикла. null — ячейка не найдена.
  onSegmentClick?: (segment: GanttTrackSegment, cell: GanttCell | null) => void; // Клик по сегменту (открыть модалку и т.п.)
  onMilestoneClick?: (milestone: GanttMilestone) => void; // Клик по вехе (открыть модалку и т.п.)
}

// interface GanttMilestone (переносим из selectors — чтобы не было циклов)
export interface GanttMilestone {
  stageId: GanttStageId;
  week: number;
  cumulativePct: number;
  paid: boolean;
  stage: GanttStage;
}
