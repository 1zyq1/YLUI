"use client";

import { useState } from "react";
import {
  Label,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "ylui";

export function SelectDemo() {
  const [framework, setFramework] = useState("next");

  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="demo-framework">Framework</Label>
      <Select value={framework} onValueChange={setFramework}>
        <SelectTrigger id="demo-framework">
          <SelectValue placeholder="Choose a framework" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>React</SelectLabel>
            <SelectItem value="next">Next.js</SelectItem>
            <SelectItem value="vite">Vite + React</SelectItem>
            <SelectItem value="remix" disabled>
              Remix (coming soon)
            </SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Other</SelectLabel>
            <SelectItem value="svelte">SvelteKit</SelectItem>
            <SelectItem value="astro">Astro</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <p className="text-[12px] text-muted-foreground">
        Selected value: <code className="docs-inline-code">{framework}</code>
      </p>
    </div>
  );
}
