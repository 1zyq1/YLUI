"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "ylui";

import { CodeBlock } from "./code-block";

const managers = [
  { id: "npm", label: "npm", command: "npm install ylui" },
  { id: "pnpm", label: "pnpm", command: "pnpm add ylui" },
  { id: "yarn", label: "yarn", command: "yarn add ylui" },
  { id: "bun", label: "bun", command: "bun add ylui" },
] as const;

export function InstallTabs() {
  return (
    <Tabs defaultValue="npm" className="not-prose">
      <TabsList aria-label="Package manager">
        {managers.map((manager) => (
          <TabsTrigger key={manager.id} value={manager.id}>
            {manager.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {managers.map((manager) => (
        <TabsContent key={manager.id} value={manager.id} className="mt-3">
          <CodeBlock code={manager.command} title="Terminal" showHeader className="shadow-none" />
        </TabsContent>
      ))}
    </Tabs>
  );
}
