"use client";

import { useState } from "react";
import { ArrowRight, Plus, Settings, Trash2 } from "lucide-react";
import { Button } from "ylui";

export function ButtonDemo() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setCount((value) => value + 1)}>
          <Plus className="size-4" aria-hidden="true" />
          New project
        </Button>
        <Button variant="secondary">Invite</Button>
        <Button variant="outline">
          Export
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="destructive">
          <Trash2 className="size-4" aria-hidden="true" />
          Delete
        </Button>
        <Button variant="link">Learn more</Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <Button variant="outline" size="icon" aria-label="Open settings">
          <Settings className="size-4" aria-hidden="true" />
        </Button>
        <Button loading>Deploying</Button>
        <Button disabled>Disabled</Button>
      </div>

      <p className="text-[13px] text-muted-foreground">
        Created{" "}
        <span className="font-medium text-foreground tabular-nums">{count}</span>{" "}
        {count === 1 ? "project" : "projects"} in this preview.
      </p>
    </div>
  );
}
