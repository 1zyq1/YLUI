"use client";

import { useState } from "react";
import { Label, Textarea } from "ylui";

export function TextareaDemo() {
  const [notes, setNotes] = useState(
    "Improved keyboard navigation in the command palette and refreshed the dark theme palette.",
  );

  return (
    <div className="grid w-full max-w-md gap-1.5">
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor="demo-notes">Release notes</Label>
        <span className="text-[12px] text-muted-foreground tabular-nums">
          {notes.length}/240
        </span>
      </div>
      <Textarea
        id="demo-notes"
        rows={4}
        maxLength={240}
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        placeholder="What changed in this release?"
      />
      <p className="text-[12px] text-muted-foreground">
        Shown on the public changelog. Markdown is supported.
      </p>
    </div>
  );
}
