"use client";

import { useState } from "react";
import type { WorkspaceMode } from "../types";
import { InstallWorkspace } from "../index";
import { mockInstallAsset } from "./mockDataSources";
import { cn } from "@/utils/cn";

interface Props {
  asset?: typeof mockInstallAsset;
}

const MODES: { value: WorkspaceMode; label: string }[] = [
  { value: "work", label: "Work (монтажник)" },
  { value: "view", label: "View (клиент)" },
];

export default function TestInstallWorkspace({ asset = mockInstallAsset }: Props) {
  const [mode, setMode] = useState<WorkspaceMode>("work");

  return (
    <div className="flex flex-col w-full h-[100dvh] bg-background text-foreground">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-surface">
        <span className="text-xs text-muted-foreground">Режим:</span>
        {MODES.map((m) => (
          <button
            key={m.value}
            type="button"
            onClick={() => setMode(m.value)}
            className={cn(
              "px-3 py-1 text-xs rounded-[var(--radius-sm)] border border-border",
              "transition-colors duration-fast",
              mode === m.value ? "bg-primary text-primary-foreground" : "bg-surface text-foreground hover:bg-accent",
            )}
            data-interactive
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="flex-1 min-h-0">
        <InstallWorkspace mode={mode} asset={asset} />
      </div>
    </div>
  );
}