"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { useActiveFlowView } from "@/stores/client/useClientViews";
import type { FlowId } from "@/settings/flows";

// React.lazy + Next.js dynamic() для ленивой загрузки компонентов view.

const VIEW_COMPONENTS = {
  initial:      { schema: dynamic(() => import("@/features/ModelDesigner")) },
  design:       {
    schema:  dynamic(() => import("@/features/DesignWorkspace/tests/TestDesignWorkspace")),
    model3d: dynamic(() => import("@/features/InstallWorkspace/tests/TestInstallWorkspace")),
    bpmn:    dynamic(() => import("@/features/ProcessStage/ProcessViewer/tests/TestProcessStage")),
  },
  production:   {
    kanban: dynamic(() => import("@/features/Macros/tests/TestMacros")),
    gantt:  dynamic(() => import("@/features/gantt/test/TestGantt")),
  },
  delivery:     { list: dynamic(() => import("@/features/dashboard/tests/TestIndicator")) },
  installation: { list: dynamic(() => import("@/features/dashboard/tests/TestChart")) },
  //launch:       { list: dynamic(() => import("@/features/dashboard/tests/TestTable")) },
  launch:       { list: dynamic(() => import("@/features/ProcessStage/ProcessEditor/tests/TestProcessEditor")) },
  management:   { list: dynamic(() => import("@/features/dashboard/tests/TestDashboard")) },
  //management:   { list: dynamic(() => import("@/features/flow-tabs/ManagementListView")) },
} satisfies Record<FlowId, Record<string, ComponentType>>;

// Страница /client/[flow]/[view] → рендерит соответствующий view. Если view не найден — рендерит первый доступный для flow.
export default function ClientPage() {
  const { flowId, viewId } = useActiveFlowView();
  const flowViews = VIEW_COMPONENTS[flowId];
  const View =
    (flowViews[viewId as keyof typeof flowViews] ??
      Object.values(flowViews)[0]) as ComponentType;
  return <View />;
}