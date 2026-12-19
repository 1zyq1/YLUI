"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "ylui";

import { getDictionary } from "@/lib/i18n/config";
import { useDocsLocale } from "@/lib/i18n/use-docs-locale";
import { CodeBlock } from "./code-block";

const managers = [
  { id: "npm", label: "npm", command: "npm install ylui" },
  { id: "pnpm", label: "pnpm", command: "pnpm add ylui" },
  { id: "yarn", label: "yarn", command: "yarn add ylui" },
  { id: "bun", label: "bun", command: "bun add ylui" },
] as const;

export function InstallTabs() {
  const t = getDictionary(useDocsLocale());
  return (
    <Tabs defaultValue="npm" className="not-prose">
      <TabsList aria-label={t.common.packageManager}>
        {managers.map((manager) => (
          <TabsTrigger key={manager.id} value={manager.id}>
            {manager.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {managers.map((manager) => (
        <TabsContent key={manager.id} value={manager.id} className="mt-3">
          <CodeBlock code={manager.command} title={t.common.terminal} showHeader className="shadow-none" />
        </TabsContent>
      ))}
    </Tabs>
  );
}
