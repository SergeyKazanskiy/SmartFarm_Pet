"use client";

// Viewer InstallWorkspace: шапка + PlanViewer с фоном и read-only трассами.

import type { DesignAsset } from "../../types";
import { WORLD_MAX_VIEW_W, WORLD_MIN_SIZE_M } from "../../types";
import { useInstallState } from "../../stores/useInstallState";
import { PlanViewer } from "@/features/PlanViewer";
import { ViewerHeader } from "./components/ViewerHeader";
import { BackgroundElement } from "./components/BackgroundElement";
import { TraceShape } from "./components/TraceShape";

interface Props {
  asset: DesignAsset;
}

export function Viewer({ asset }: Props) {
  const viewport = useInstallState((s) => s.viewport);
  const setViewport = useInstallState((s) => s.setViewport);
  const selectedRoleId = useInstallState((s) => s.selectedRoleId);
  const selectedTraceId = useInstallState((s) => s.selectedTraceId);

  const selectedRole = asset.roles.find((r) => r.id === selectedRoleId);
  const traces =
    selectedRole?.task.data.kind === "traces" ? selectedRole.task.data.traces : [];

  const frozenLayers = asset.layers.filter((l) => l.frozen && l.visible);

  return (
    <div className="h-full flex flex-col">
      <ViewerHeader asset={asset} />
      <div className="flex-1 min-h-0">
        <PlanViewer
          viewport={viewport}
          onViewportChange={setViewport}
          gridStepM={null}
          minW={WORLD_MIN_SIZE_M}
          maxW={WORLD_MAX_VIEW_W}
        >
          {frozenLayers.map((layer) => (
            <g key={layer.id} pointerEvents="none" opacity={0.5}>
              {layer.elements.map((el) => (
                <BackgroundElement key={el.id} el={el} />
              ))}
            </g>
          ))}
          {traces.map((t) => (
            <TraceShape key={t.id} trace={t} isSelected={t.id === selectedTraceId} />
          ))}
        </PlanViewer>
      </div>
    </div>
  );
}