"use client";

import { useState } from "react";
import { Calendar } from "ylui";

export function CalendarDemo() {
  const [selected, setSelected] = useState<Date | null>(new Date(2026, 0, 15));

  return (
    <Calendar
      selected={selected}
      onSelect={(date) => setSelected(date ?? null)}
      defaultMonth={new Date(2026, 0, 1)}
      footer={
        <>
          <span>Selected date</span>
          <span className="font-medium text-foreground">
            {selected
              ? selected.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "None"}
          </span>
        </>
      }
    />
  );
}
