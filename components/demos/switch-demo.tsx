"use client";

import { useState } from "react";
import { Badge, Label, Separator, Switch } from "ylui";

const initialSettings = [
  {
    id: "profile",
    label: "Public profile",
    description: "Make your profile visible to everyone.",
    checked: true,
  },
  {
    id: "analytics",
    label: "Usage analytics",
    description: "Share anonymous usage data to improve YLUI.",
    checked: false,
  },
  {
    id: "two-factor",
    label: "Two-factor authentication",
    description: "Require a second step when signing in.",
    checked: true,
    disabled: true,
  },
];

export function SwitchDemo() {
  const [values, setValues] = useState<Record<string, boolean>>(
    Object.fromEntries(initialSettings.map((setting) => [setting.id, setting.checked])),
  );

  return (
    <div className="w-full max-w-md rounded-[10px] border border-border bg-surface p-5 shadow-[var(--yl-shadow-xs)]">
      <div className="flex items-center justify-between gap-3 pb-4">
        <div>
          <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-foreground">
            Privacy
          </h3>
          <p className="mt-0.5 text-[12px] text-muted-foreground">Changes are saved instantly.</p>
        </div>
        <Badge variant="primary" size="sm">
          Live
        </Badge>
      </div>
      <Separator />
      <div className="grid gap-4 pt-4">
        {initialSettings.map((setting) => (
          <div key={setting.id} className="flex items-start justify-between gap-4">
            <div className="grid gap-0.5">
              <Label htmlFor={`demo-switch-${setting.id}`}>{setting.label}</Label>
              <p className="text-[12px] text-muted-foreground">{setting.description}</p>
            </div>
            <Switch
              id={`demo-switch-${setting.id}`}
              checked={values[setting.id] ?? false}
              disabled={setting.disabled}
              onCheckedChange={(checked) =>
                setValues((previous) => ({ ...previous, [setting.id]: checked }))
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}
