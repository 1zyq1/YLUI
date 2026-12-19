"use client";

import { useState } from "react";
import { Box, Code, Layers, Sparkles } from "lucide-react";
import { Combobox, type ComboboxOption } from "ylui";

const frameworks: ComboboxOption[] = [
  {
    value: "next",
    label: "Next.js",
    description: "The React framework for the web",
    icon: <Code />,
    keywords: ["react", "vercel", "app router"],
  },
  {
    value: "vite",
    label: "Vite",
    description: "Next generation frontend tooling",
    icon: <Sparkles />,
    keywords: ["react", "spa", "fast"],
  },
  {
    value: "remix",
    label: "Remix",
    description: "Full stack web framework",
    icon: <Layers />,
    keywords: ["react", "router"],
  },
  {
    value: "svelte",
    label: "SvelteKit",
    description: "Web development, streamlined",
    icon: <Box />,
    keywords: ["svelte", "compiler"],
  },
  {
    value: "solid",
    label: "SolidStart",
    description: "Coming soon",
    icon: <Box />,
    disabled: true,
  },
];

export function ComboboxDemo() {
  const [framework, setFramework] = useState<string | null>("next");
  const selected = frameworks.find((option) => option.value === framework);

  return (
    <div className="grid w-full max-w-xs gap-2">
      <Combobox
        aria-label="Framework"
        options={frameworks}
        value={framework}
        onValueChange={setFramework}
        placeholder="Select a framework"
        searchPlaceholder="Search frameworks…"
        emptyMessage="No frameworks found."
        clearable
      />
      <p className="text-[12px] text-muted-foreground">
        Selected:{" "}
        <span className="font-medium text-foreground">{selected?.label ?? "None"}</span>
        {framework ? (
          <>
            {" "}
            · <code className="docs-inline-code">{framework}</code>
          </>
        ) : null}
      </p>
    </div>
  );
}
