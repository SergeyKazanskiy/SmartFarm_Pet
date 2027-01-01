// ============================================================================
// mockTemplate.ts — Небольшой ручной мок ProcessTemplate (2 задачи / 3 операции)
// ============================================================================

import type { ProcessTemplate } from "../../ProcessShared/types/models";

export const mockProcessTemplate: ProcessTemplate = {
  meta: {
    templateId: "TPL-DEMO-01",
    name: "Демо-процесс электромонтажа",
    version: "1.0",
    applicableStandards: [
      { code: "ПУЭ гл. 1.7", scope: "Заземление и ПСИ" },
    ],
  },
  catalogs: {
    roles: [
      { roleId: "ROLE-LEAD", title: "Производитель работ" },
      { roleId: "ROLE-ELEC", title: "Электромонтажник" },
    ],
    documents: [
      { docTypeId: "DOC-01", code: "План трасс", name: "План расположения оборудования" },
      { docTypeId: "DOC-02", code: "Кабельный журнал", name: "Кабельный журнал" },
    ],
    equipment: [
      { eqId: "EQ-01", name: "Мегаомметр" },
    ],
    toolKits: [
      { kitId: "KIT-01", name: "Комплект монтажника" },
    ],
  },
  tasks: [
    {
      taskId: "NODE-01",
      code: "ЗАДАЧА-1",
      title: "Приёмка фронта работ",
      subtitle: "Входной контроль ПСД и ТМЦ",
      operations: [
        {
          opId: "OP-01",
          name: "Проверка комплектности документации",
          description: "Проверить наличие штампов «В производство работ».",
          infographic: "",
          dependsOn: [],
          participants: [
            {
              roleId: "ROLE-LEAD",
              form: { kind: "checklist", title: "Проверка ПСД", items: [] },
            },
          ],
          requiredDocs: ["DOC-01"],
          equipmentId: null,
          kitId: null,
          normTimeMin: 60,
          qtyPlanned: 1,
        },
        {
          opId: "OP-02",
          name: "Приёмка строительной части",
          description: "Осмотр закладных и контура PE.",
          infographic: "",
          dependsOn: [{ taskCode: "ЗАДАЧА-1", opId: "OP-01" }],
          participants: [
            {
              roleId: "ROLE-LEAD",
              form: { kind: "fields", title: "Акт готовности", fields: [] },
            },
          ],
          requiredDocs: ["DOC-01", "DOC-02"],
          equipmentId: null,
          kitId: "KIT-01",
          normTimeMin: 90,
          qtyPlanned: 1,
        },
      ],
    },
    {
      taskId: "NODE-02",
      code: "ЗАДАЧА-2",
      title: "Монтаж кабельных трасс",
      subtitle: "Лотки и трубы",
      operations: [
        {
            opId: "OP-03",
            name: "Установка консолей и подвесов",
            description: "Разметка и монтаж консолей по трассе.",
            infographic: "",
            // Cross-task зависимость: OP-03 зависит от OP-01 (задача 1)
            dependsOn: [{ taskCode: "ЗАДАЧА-1", opId: "OP-01" }],
            participants: [
              {
                roleId: "ROLE-ELEC",
                form: { kind: "checklist", title: "Монтаж консолей", items: [] },
              },
            ],
            requiredDocs: ["DOC-01"],
            equipmentId: null,
            kitId: "KIT-01",
            normTimeMin: 65,
            qtyPlanned: 45,
          },
      ],
    },
  ],
};