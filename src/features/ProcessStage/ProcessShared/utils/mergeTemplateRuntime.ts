import type {
    ProcessTemplate,
    ProcessRuntime,
    ProcessRuntimeOverlay,
    ProcessStageData,
  } from "../types/models";
  
  /**
   * Собирает ProcessStageData из шаблона (yaml) и runtime-слоя (Python).
   * Отсутствующие в overlay задачи/операции/участники → pending / 0 / без employee.
   */
  export function mergeTemplateRuntime(
    template: ProcessTemplate,
    runtime: ProcessRuntime,
    overlay: ProcessRuntimeOverlay,
  ): ProcessStageData {
    return {
      meta: template.meta,
      runtime,
      catalogs: template.catalogs,
      tasks: template.tasks.map((tt) => {
        const rt = overlay.tasks.find((t) => t.taskId === tt.taskId);
        return {
          taskId: tt.taskId,
          code: tt.code,
          title: tt.title,
          subtitle: tt.subtitle,
          status: rt?.status ?? "pending",
          operations: tt.operations.map((to) => {
            const ro = rt?.operations.find((o) => o.opId === to.opId);
            return {
              opId: to.opId,
              name: to.name,
              description: to.description,
              status: ro?.status ?? "pending",
              infographic: to.infographic,
              dependsOn: to.dependsOn,
              participants: to.participants.map((tp) => {
                const rp = ro?.participants.find((p) => p.roleId === tp.roleId);
                return {
                  roleId: tp.roleId,
                  form: tp.form,
                  employee: rp?.employee,
                  formState: rp?.formState,
                };
              }),
              requiredDocs: to.requiredDocs,
              equipmentId: to.equipmentId,
              kitId: to.kitId,
              normTimeMin: to.normTimeMin,
              qtyPlanned: to.qtyPlanned,
              qtyActual: ro?.qtyActual ?? 0,
              actualMin: ro?.actualMin ?? 0,
            };
          }),
        };
      }),
    };
  }