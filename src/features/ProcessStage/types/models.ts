// ============================================================================
// models.ts — Модель данных фичи ProcessStage (MVP, только то, что рисуется)
// ============================================================================

/** Статус задачи или операции. */
export type ProcessStatus = 'pending' | 'in_progress' | 'completed' | 'rework' | 'blocked'; // единый набор для задач и операций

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

/** Метаданные процесса — для шапки. */
export interface ProcessMeta {
  templateId: string;               // "TPL-ELEVATOR-SITE-ELEC-01"
  name: string;                     // название процесса
  version: string;                  // "1.0"
  applicableStandards: StandardRef[]; // для попапа «Доп. требования»
}

/** Runtime-состояние процесса — для шапки. */
export interface ProcessRuntime {
  instanceId: string;            // "WO-2026-0147"
  plannedStart: string;          // ISO-дата, "2026-12-30"
  plannedEnd: string;            // ISO-дата, "2027-02-15"
  responsibleEmployee: EmployeeRef; // ответственный за процесс
  progressPct: number;           // 0..100, агрегат по всем задачам
}

/** Задача — уровень Task (одна вкладка в dots-навигации). */
export interface ProcessTask {
  taskId: string;      // "NODE-ELV-01"
  code: string;        // "ЭМР-01" (или "TPL-ELEVATOR-AUDIBLE-ALARM" для subprocess-task)
  title: string;       // название задачи
  subtitle: string;    // подзаголовок
  status: ProcessStatus; // статус для цвета точки в dots
  operations: ProcessOperation[]; // операции этой задачи (горизонтальная лента телефонов)
}

/** Операция — уровень Operation (одна «карточка-телефон»). */
export interface ProcessOperation {
  opId: string;                      // "OP-ELV-0101" — он же код в шапке телефона
  name: string;                      // название операции
  description: string;               // описание для телефона
  status: ProcessStatus;             // статус операции
  infographic: string;               // путь к PNG: "/mimic/elv-01-01.png"
  dependsOn: DependencyRef[];        // активные зависимости (уже отфильтрованы — только не completed)
  participants: OperationParticipant[]; // участники с формами
  requiredDocs: string[];            // doc_type_id → ищем в catalogs.documents
  equipmentId: string | null;        // eq_id → ищем в catalogs.equipment
  kitId: string | null;              // kit_id → ищем в catalogs.toolKits
  normTimeMin: number;               // норма на 1 единицу, мин
  qtyPlanned: number;                // сколько единиц запланировано
  qtyActual: number;                 // сколько фактически сделано (0 для pending)
  actualMin: number;                 // суммарно потрачено на все единицы, мин (0 для pending)
}

/** Зависимость операции от другой операции (для контрастной панели на телефоне). */
export interface DependencyRef {
  taskCode: string; // "ЭМР-03А" — код задачи-источника
  opId: string;     // "OP-ELV-0302" — id операции-источника
}

/** Участник операции — роль + форма, которую он видит. */
export interface OperationParticipant {
  roleId: string;                      // "ROLE-ELV-LEAD" → ищем в catalogs.roles
  form: OperationForm;                 // форма (шаблон)
  employee?: EmployeeRef;              // назначенный сотрудник (только для in_progress/completed)
  formState?: Record<string, FormValue>; // заполненная форма (runtime)
}

/** Значение поля формы в runtime. */
export type FormValue = boolean | number | string | null;

/** Вид формы — определяет, как её рендерит модалка. */
export type OperationFormKind = 'checklist' | 'fields' | 'readings' | 'list';

/** Описание формы для модалки. */
export interface OperationForm {
  kind: OperationFormKind;
  title: string;                    // заголовок модалки
  items?: ChecklistItem[];          // для kind === 'checklist'
  fields?: FormField[];             // для kind === 'fields' | 'readings'
  list?: string[];                  // для kind === 'list'
}

/** Пункт чек-листа. */
export interface ChecklistItem {
  key: string;      // "plan_trass"
  label: string;    // "План трасс"
  required?: boolean; // обязателен ли пункт
}

/** Поле формы (fields / readings). */
export interface FormField {
  key: string;                     // "r_isolation"
  label: string;                   // "Rиз, МОм"
  type: 'number' | 'text' | 'boolean' | 'enum' | 'textarea'; // тип поля
  required?: boolean;              // обязательное поле
  unit?: string;                   // "МОм", "мин" — единица измерения
  min?: number;                    // минимум (для number)
  max?: number;                    // максимум (для number)
  values?: string[];               // допустимые значения (для enum)
}

// ============================================================================
// КАТАЛОГИ (справочники, на которые ссылаются операции)
// ============================================================================

/** Каталоги процесса — общий справочник для резолва id → name. */
export interface ProcessCatalogs {
  roles: RoleCatalogItem[];
  documents: DocumentCatalogItem[];
  equipment: EquipmentCatalogItem[];
  toolKits: ToolKitCatalogItem[];
}

/** Роль — источник названия должности для строки участника. */
export interface RoleCatalogItem {
  roleId: string;   // "ROLE-ELV-LEAD"
  title: string;    // "Производитель работ (прораб)"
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

// ============================================================================
// КОРНЕВОЙ ТИП ДАННЫХ ФИЧИ
// ============================================================================

/** Единый объект данных, который принимает ProcessStageView. */
export interface ProcessStageData {
  meta: ProcessMeta;
  runtime: ProcessRuntime;
  tasks: ProcessTask[];
  catalogs: ProcessCatalogs;
}