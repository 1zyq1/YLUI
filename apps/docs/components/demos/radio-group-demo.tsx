"use client";

import { useState } from "react";
import { Badge, Label, RadioGroup, RadioGroupItem } from "ylui";

const plans = [
  { value: "starter", name: "Starter", price: "$0", description: "For side projects and prototypes." },
  { value: "pro", name: "Pro", price: "$24", description: "For growing product teams." },
  { value: "scale", name: "Scale", price: "$79", description: "Advanced controls and support." },
] as const;

export function RadioGroupDemo() {
  const [plan, setPlan] = useState("pro");
  const selected = plans.find((item) => item.value === plan);

  return (
    <div className="w-full max-w-md">
      <RadioGroup value={plan} onValueChange={setPlan} aria-label="Plan" className="gap-2.5">
        {plans.map((item) => {
          const active = plan === item.value;
          return (
            <div
              key={item.value}
              className={`flex items-start gap-3 rounded-[10px] border p-4 transition-colors ${
                active
                  ? "border-[var(--yl-primary-border)] bg-[var(--yl-primary-subtle)]"
                  : "border-border bg-surface hover:border-border-strong"
              }`}
            >
              <RadioGroupItem value={item.value} id={`demo-plan-${item.value}`} className="mt-0.5" />
              <div className="grid flex-1 gap-0.5">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor={`demo-plan-${item.value}`}>{item.name}</Label>
                  <span className="text-[13px] font-medium text-foreground">
                    {item.price}
                    <span className="font-normal text-muted-foreground">/mo</span>
                  </span>
                </div>
                <p className="text-[12px] text-muted-foreground">{item.description}</p>
              </div>
            </div>
          );
        })}
      </RadioGroup>
      <p className="mt-4 text-[13px] text-muted-foreground">
        Selected plan:{" "}
        <Badge variant={plan === "pro" ? "primary" : "secondary"} size="sm">
          {selected?.name}
        </Badge>
      </p>
    </div>
  );
}
