"use client";

import { useState } from "react";
import { Checkbox, Label } from "ylui";

const items = [
  { id: "product", label: "Product updates", description: "New features and improvements." },
  { id: "security", label: "Security alerts", description: "Important notices about your account." },
  { id: "marketing", label: "Marketing emails", description: "Occasional stories and tips." },
] as const;

type ItemId = (typeof items)[number]["id"];

export function CheckboxDemo() {
  const [selected, setSelected] = useState<Record<ItemId, boolean>>({
    product: true,
    security: true,
    marketing: false,
  });

  const selectedCount = items.filter((item) => selected[item.id]).length;
  const allChecked = selectedCount === items.length;

  return (
    <div className="w-full max-w-sm rounded-[10px] border border-border bg-surface p-5 shadow-[var(--yl-shadow-xs)]">
      <div className="flex items-start gap-3 border-b border-border pb-4">
        <Checkbox
          id="demo-select-all"
          checked={allChecked ? true : selectedCount > 0 ? "indeterminate" : false}
          onCheckedChange={(checked) =>
            setSelected({ product: checked === true, security: checked === true, marketing: checked === true })
          }
        />
        <div className="grid gap-0.5">
          <Label htmlFor="demo-select-all">Email preferences</Label>
          <p className="text-[12px] text-muted-foreground">
            {selectedCount} of {items.length} notifications enabled
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3.5">
        {items.map((item) => (
          <div key={item.id} className="flex items-start gap-3">
            <Checkbox
              id={`demo-${item.id}`}
              checked={selected[item.id]}
              onCheckedChange={(checked) =>
                setSelected((previous) => ({ ...previous, [item.id]: checked === true }))
              }
              className="mt-0.5"
            />
            <div className="grid gap-0.5">
              <Label htmlFor={`demo-${item.id}`}>{item.label}</Label>
              <p className="text-[12px] text-muted-foreground">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
