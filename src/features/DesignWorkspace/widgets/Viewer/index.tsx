"use client";

// Виджет Viewer: шапка + PlanViewer с фоновыми слоями и трассами активной роли.

import type { DesignAsset } from "../../types";
import { WORLD_MAX_VIEW_W, WORLD_MIN_SIZE_M } from "../../types";
import { useDesignerState } from "../../stores/useDesignerState";
import { findDuplicateTraceIds } from "../../utils";
import { PlanViewer } from "@/features/PlanViewer";
import { ViewerHeader } from "./components/ViewerHeader";
import { BackgroundElement } from "./components/BackgroundElement";
import { TraceShape } from "./components/TraceShape";

/**
 * Viewer: панель выбора файла/сетки + SVG-план с фоном и трассами.
 */

interface Props {
  asset: DesignAsset; // Объект проектирования
}

export function Viewer({ asset }: Props) {
  const viewport = useDesignerState((s) => s.viewport);
  const setViewport = useDesignerState((s) => s.setViewport);
  const gridStepCm = useDesignerState((s) => s.gridStepCm);
  const selectedRoleId = useDesignerState((s) => s.selectedRoleId);
  const selectedTraceId = useDesignerState((s) => s.selectedTraceId);
  const selectedPoint = useDesignerState((s) => s.selectedPoint); // ← добавить в селекторы

  const selectedRole = asset.roles.find((r) => r.id === selectedRoleId);
  const traces =
    selectedRole?.task.data.kind === "traces" ? selectedRole.task.data.traces : [];
  const dupIds = findDuplicateTraceIds(traces);

  // Фоновые слои (замороженные и видимые)
  const frozenLayers = asset.layers.filter((l) => l.frozen && l.visible);

  return (
    <div className="h-full flex flex-col">
      {/* Шапка */}
      <ViewerHeader asset={asset} />

      {/* Канва */}
      <div className="flex-1 min-h-0">
        <PlanViewer
          viewport={viewport}
          onViewportChange={setViewport}
          gridStepM={gridStepCm == null ? null : gridStepCm / 100}
          minW={WORLD_MIN_SIZE_M}
          maxW={WORLD_MAX_VIEW_W}
        >
          {/* Фоновые слои */}
          {frozenLayers.map((layer) => (
            <g key={layer.id} pointerEvents="none" opacity={0.5}>
              {layer.elements.map((el) => (
                <BackgroundElement key={el.id} el={el} />
              ))}
            </g>
          ))}

          {/* Трассы активной роли */}
          {selectedRoleId &&
            traces.map((t) => (
              <TraceShape
                key={t.id}
                roleId={selectedRoleId}
                trace={t}
                isSelected={t.id === selectedTraceId}
                isDuplicate={dupIds.has(t.id)}
                selectedPoint={t.id === selectedTraceId ? selectedPoint : undefined} // ← вот это важно
              />
            ))}
        </PlanViewer>
      </div>
    </div>
  );
}