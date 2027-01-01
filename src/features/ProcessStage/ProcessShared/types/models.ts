// ============================================================================
// models.ts — Доменная модель ProcessStage (общая для Shared / Viewer / Editor)
// ============================================================================

// --- Статусы ----------------------------------------------------------------

/** Статус задачи или операции. */
export type ProcessStatus = 'pending' | 'in_progress' | 'completed' | 'rework' | 'blocked'; // единый набор для задач и операций

// --- Базовые ссылки ---------------------------------------------------------

/** Ссылка на нормативный документ (в попапе «Стандарты»). */
export interface StandardRef {
  code: string;  // "ПУЭ гл. 1.7"
  scope: string; // "Заземление и ПСИ в пылевых зонах"
}

/** Ссылка на сотрудника (ответственный процесса или назначенный исполнитель). */
export interface EmployeeRef {
  employeeId: string; // "emp-0001"
  fullName: string;   // "Иванов И.И."
}

/** Зависимость операции от другой операции (для контрастной панели на телефоне). */
export interface DependencyRef {
  taskCode: string; // "ЭМР-03А" — код задачи-источника
  opId: string;     // "OP-ELV-0302" — id операции-источника
}

// --- Метаданные процесса ----------------------------------------------------

/** Метаданные процесса — для шапки. */
export interface ProcessMeta {
  templateId: string;                 // "TPL-ELEVATOR-SITE-ELEC-01"
  name: string;                       // название процесса
  version: string;                    // "1.0"
  applicableStandards: StandardRef[]; // для попапа «Доп. требования»
}

// --- Runtime (то, что приходит от Python под объект клиента) ----------------

/** Runtime-метаданные процесса — для шапки. */
export interface ProcessRuntime {
  instanceId: string;               // "WO-2026-0147"
  plannedStart: string;             // ISO-дата, "2026-12-30"
  plannedEnd: string;               // ISO-дата, "2027-02-15"
  responsibleEmployee: EmployeeRef; // ответственный за процесс
  progressPct: number;              // 0..100, агрегат по всем задачам
}

/** Рантайм-слой: статусы и факты по задачам/операциям (приходит от Python). */
export interface ProcessRuntimeOverlay {
  tasks: RuntimeTask[]; // рантайм по задачам
}

/** Runtime-часть задачи. */
export interface RuntimeTask {
  taskId: string;               // "NODE-ELV-01"
  status: ProcessStatus;        // статус задачи
  operations: RuntimeOperation[]; // рантайм по операциям
}

/** Runtime-часть операции. */
export interface RuntimeOperation {
  opId: string;                    // "OP-ELV-0101"
  status: ProcessStatus;           // статус операции
  qtyActual: number;               // фактически выполнено единиц
  actualMin: number;               // фактически потрачено, мин
  participants: RuntimeParticipant[]; // фактические исполнители и formState
}

/** Runtime-часть участника операции. */
export interface RuntimeParticipant {
  roleId: string;                        // "ROLE-ELV-LEAD"
  employee?: EmployeeRef;                // назначенный сотрудник
  formState?: Record<string, FormValue>; // заполненная форма
}

// --- Шаблон процесса (yaml, то, что редактирует инженер) --------------------

/** Шаблон процесса — то, что сохраняется в yaml и разворачивает Python. */
export interface ProcessTemplate {
  meta: ProcessMeta;
  catalogs: ProcessCatalogs;
  tasks: TemplateTask[];
}

/** Задача в шаблоне (без статусов и фактов). */
export interface TemplateTask {
  taskId: string;   // стабильный id ("NODE-ELV-01")
  code: string;     // "ЭМР-01"
  title: string;    // название задачи
  subtitle: string; // подзаголовок
  operations: TemplateOperation[];
}

/** Операция в шаблоне (без статусов и фактов). */
export interface TemplateOperation {
  opId: string;                        // "OP-ELV-0101"
  name: string;                        // название операции
  description: string;                 // описание
  infographic: string;                 // путь к PNG: "/mimic/elv-01-01.png"
  dependsOn: DependencyRef[];          // зависимости
  participants: TemplateParticipant[]; // роли и формы (без назначенных сотрудников)
  requiredDocs: string[];              // doc_type_id
  equipmentId: string | null;          // eq_id
  kitId: string | null;                // kit_id
  normTimeMin: number;                 // норма на 1 единицу, мин
  qtyPlanned: number;                  // сколько единиц запланировано
}

/** Участник в шаблоне: только роль + форма, без runtime. */
export interface TemplateParticipant {
  roleId: string;       // "ROLE-ELV-LEAD"
  form: OperationForm;  // шаблон формы
}

// --- Смерженные данные для Viewer -------------------------------------------

/** Задача — уровень Task (одна вкладка в dots-навигации). */
export interface ProcessTask {
  taskId: string;      // "NODE-ELV-01"
  code: string;        // "ЭМР-01"
  title: string;       // название задачи
  subtitle: string;    // подзаголовок
  status: ProcessStatus; // статус для цвета точки в dots
  operations: ProcessOperation[]; // операции этой задачи
}

/** Операция — уровень Operation (одна «карточка-телефон»). */
export interface ProcessOperation {
  opId: string;                      // "OP-ELV-0101"
  name: string;                      // название операции
  description: string;               // описание для телефона
  status: ProcessStatus;             // статус операции
  infographic: string;               // путь к PNG
  dependsOn: DependencyRef[];        // активные зависимости (только не completed)
  participants: OperationParticipant[]; // участники с формами
  requiredDocs: string[];            // doc_type_id
  equipmentId: string | null;        // eq_id
  kitId: string | null;              // kit_id
  normTimeMin: number;               // норма на 1 единицу, мин
  qtyPlanned: number;                // сколько единиц запланировано
  qtyActual: number;                 // сколько фактически сделано
  actualMin: number;                 // суммарно потрачено, мин
}

/** Участник операции — роль + форма + runtime (employee, formState). */
export interface OperationParticipant {
  roleId: string;                        // "ROLE-ELV-LEAD"
  form: OperationForm;                   // форма (шаблон)
  employee?: EmployeeRef;                // назначенный сотрудник
  formState?: Record<string, FormValue>; // заполненная форма (runtime)
}

// --- Формы ------------------------------------------------------------------

/** Значение поля формы в runtime. */
export type FormValue = boolean | number | string | null;

/** Вид формы — определяет, как её рендерит модалка. */
export type OperationFormKind = 'checklist' | 'fields' | 'readings' | 'list';

/** Описание формы для модалки. */
export interface OperationForm {
  kind: OperationFormKind;
  title: string;              // заголовок модалки
  items?: ChecklistItem[];    // для kind === 'checklist'
  fields?: FormField[];       // для kind === 'fields' | 'readings'
  list?: string[];            // для kind === 'list'
}

/** Пункт чек-листа. */
export interface ChecklistItem {
  key: string;        // "plan_trass"
  label: string;      // "План трасс"
  required?: boolean; // обязателен ли пункт
}

/** Поле формы (fields / readings). */
export interface FormField {
  key: string;                      // "r_isolation"
  label: string;                    // "Rиз, МОм"
  type: 'number' | 'text' | 'boolean' | 'enum' | 'textarea'; // тип поля
  required?: boolean;               // обязательное поле
  unit?: string;                    // "МОм", "мин" — единица измерения
  min?: number;                     // минимум (для number)
  max?: number;                     // максимум (для number)
  values?: string[];                // допустимые значения (для enum)
}

// --- Каталоги ---------------------------------------------------------------

/** Каталоги процесса — общий справочник для резолва id → name. */
export interface ProcessCatalogs {
  roles: RoleCatalogItem[];
  documents: DocumentCatalogItem[];
  equipment: EquipmentCatalogItem[];
  toolKits: ToolKitCatalogItem[];
}

/** Роль — источник названия должности для строки участника. */
export interface RoleCatalogItem {
  roleId: string; // "ROLE-ELV-LEAD"
  title: string;  // "Производитель работ (прораб)"
}

/** Документ — источник полного названия для списка документов на телефоне. */
export interface DocumentCatalogItem {
  docTypeId: string; // "DOC-ELV-01"
  code: string;      // "План трасс"
  name: string;      // "План расположения электрооборудования..."
}

/** Оборудование — источник названия для секции «Оборудование». */
export interface EquipmentCatalogItem {
  eqId: string; // "EQ-ELV-MEGGER"
  name: string; // "Мегаомметр цифровой (500/1000/2500 В)"
}

/** Комплект инструмента — источник названия для секции «Инструменты». */
export interface ToolKitCatalogItem {
  kitId: string; // "KIT-ELV-MOUNT"
  name: string;  // "Комплект монтажника трасс и шкафов"
}

// --- Корневой тип данных Viewer ---------------------------------------------

/** Единый объект данных, который принимает ProcessStageView (смерженный). */
export interface ProcessStageData {
  meta: ProcessMeta;
  runtime: ProcessRuntime;
  tasks: ProcessTask[];
  catalogs: ProcessCatalogs;
}