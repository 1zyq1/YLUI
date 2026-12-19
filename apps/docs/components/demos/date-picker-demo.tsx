"use client";

import { useState } from "react";
import { DatePicker, Label } from "ylui";

export function DatePickerDemo() {
  const [start, setStart] = useState<Date | null>(new Date(2026, 0, 15));
  const [due, setDue] = useState<Date | null>(new Date(2026, 0, 22));

  const format = (date: Date | null) =>
    date
      ? date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      : "Not set";

  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="demo-start-date">Start date</Label>
          <DatePicker
            id="demo-start-date"
            value={start}
            onChange={setStart}
            clearable
            placeholder="Pick a start date"
          />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="demo-due-date">Due date</Label>
          <DatePicker
            id="demo-due-date"
            value={due}
            onChange={setDue}
            minDate={start ?? undefined}
            clearable
            align="end"
            placeholder="Pick a due date"
          />
        </div>
      </div>
      <p className="text-[12px] text-muted-foreground">
        Timeline: <span className="font-medium text-foreground">{format(start)}</span> →{" "}
        <span className="font-medium text-foreground">{format(due)}</span>. The due date cannot be
        earlier than the start date.
      </p>
    </div>
  );
}
