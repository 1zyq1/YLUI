"use client";

import { useState } from "react";
import { Button, Progress } from "ylui";

export function ProgressDemo() {
  const [progress, setProgress] = useState(35);

  return (
    <div className="grid w-full max-w-sm gap-5 rounded-[10px] border border-border bg-surface p-5 shadow-[var(--yl-shadow-xs)]">
      <div className="grid gap-2">
        <div className="flex items-center justify-between gap-3 text-[13px]">
          <span className="font-medium text-foreground">Project setup</span>
          <span className="text-muted-foreground tabular-nums">{progress}%</span>
        </div>
        <Progress value={progress} aria-label="Project setup progress" />
      </div>

      <div className="grid gap-2">
        <div className="flex items-center justify-between gap-3 text-[13px]">
          <span className="font-medium text-foreground">Storage</span>
          <span className="text-muted-foreground">2.4 of 10 GB</span>
        </div>
        <Progress value={24} size="sm" aria-label="Storage usage" />
      </div>

      <div className="grid gap-2">
        <div className="flex items-center justify-between gap-3 text-[13px]">
          <span className="font-medium text-foreground">Syncing workspace</span>
          <span className="text-muted-foreground">In progress</span>
        </div>
        <Progress aria-label="Syncing workspace" />
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        <Button size="sm" onClick={() => setProgress((value) => Math.min(100, value + 20))} disabled={progress >= 100}>
          {progress >= 100 ? "Complete" : "Advance 20%"}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setProgress(35)}>
          Reset
        </Button>
      </div>
    </div>
  );
}
