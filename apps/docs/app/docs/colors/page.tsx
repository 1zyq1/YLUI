import type { Metadata } from "next";
import { Moon, Sun } from "lucide-react";
import { accentNames, accentPresets } from "ylui";

import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";

export const metadata: Metadata = {
  title: "Colors",
  description:
    "Semantic color tokens for YLUI light and dark themes, accent presets and usage guidance.",
};

const swatches = [
  { name: "Background", token: "--yl-background", light: "#FFFFFF", dark: "#111113", usage: "Page and input backgrounds." },
  { name: "Surface", token: "--yl-surface", light: "#FAFAFA", dark: "#18181B", usage: "Cards, dialogs and menus." },
  { name: "Foreground", token: "--yl-foreground", light: "#171717", dark: "#FAFAFA", usage: "Primary text and icons." },
  { name: "Muted", token: "--yl-muted", light: "#F3F4F6", dark: "#27272A", usage: "Secondary surfaces, hover fills, tracks." },
  { name: "Border", token: "--yl-border", light: "#E5E7EB", dark: "#303036", usage: "Hairlines and control outlines." },
  { name: "Secondary", token: "--yl-secondary", light: "#737373", dark: "#A1A1AA", usage: "Supporting text and labels." },
  { name: "Primary", token: "--yl-primary", light: "#635BFF", dark: "#8B83FF", usage: "Primary actions, focus rings and links." },
  { name: "Primary foreground", token: "--yl-primary-foreground", light: "#FFFFFF", dark: "#0E0D1A", usage: "Text and icons on primary fills." },
  { name: "Destructive", token: "--yl-destructive", light: "#DC2626", dark: "#F87171", usage: "Errors and dangerous actions." },
  { name: "Success", token: "--yl-success", light: "#16A34A", dark: "#4ADE80", usage: "Healthy and complete states." },
  { name: "Warning", token: "--yl-warning", light: "#D97706", dark: "#FBBF24", usage: "Attention and in-progress states." },
  { name: "Info", token: "--yl-info", light: "#2563EB", dark: "#60A5FA", usage: "Neutral informational highlights." },
];

export default function ColorsPage() {
  return (
    <DocArticle width="5xl">
      <DocHeader
        eyebrow="Foundations"
        title="Colors"
        description="YLUI uses a small set of semantic color tokens instead of raw palette values. Every component references tokens, so light, dark, system and custom themes stay consistent automatically."
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {(
          [
            { mode: "light", label: "Light theme", icon: Sun },
            { mode: "dark", label: "Dark theme", icon: Moon },
          ] as const
        ).map((panel) => {
          const Icon = panel.icon;
          return (
            <div
              key={panel.mode}
              data-theme={panel.mode}
              className="rounded-[12px] border border-border bg-background p-5 text-foreground shadow-[var(--yl-shadow-xs)]"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="inline-flex items-center gap-2 text-[14px] font-semibold tracking-[-0.01em]">
                  <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
                  {panel.label}
                </h2>
                <code className="font-mono text-[11px] text-muted-foreground">
                  data-theme=&quot;{panel.mode}&quot;
                </code>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
                {swatches.slice(0, 12).map((swatch) => (
                  <div key={swatch.token}>
                    <div
                      className="h-12 rounded-[6px] border border-border"
                      style={{ backgroundColor: `var(${swatch.token})` }}
                      aria-hidden="true"
                    />
                    <p className="mt-1.5 text-[11.5px] font-medium text-foreground">{swatch.name}</p>
                    <p className="font-mono text-[10.5px] text-muted-foreground">
                      {panel.mode === "light" ? swatch.light : swatch.dark}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="docs-prose mt-10">
        <h2>Semantic tokens</h2>
        <p>
          Use the semantic variable rather than a literal color value. Derived states such as
          hover fills, soft tints, borders and focus rings are generated with{" "}
          <code>color-mix()</code> from these base tokens.
        </p>
      </div>

      <div className="mt-5 overflow-x-auto rounded-[10px] border border-border bg-background shadow-[var(--yl-shadow-xs)]">
        <table className="w-full min-w-[760px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border bg-surface">
              {["Token", "CSS variable", "Light", "Dark", "Used for"].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {swatches.map((swatch) => (
              <tr key={swatch.token} className="border-b border-border last:border-b-0">
                <td className="px-4 py-3 align-middle">
                  <span className="inline-flex items-center gap-2 font-medium text-foreground">
                    <span
                      className="size-4 rounded-[4px] border border-border"
                      style={{ backgroundColor: `var(${swatch.token})` }}
                      aria-hidden="true"
                    />
                    {swatch.name}
                  </span>
                </td>
                <td className="px-4 py-3 align-middle">
                  <code className="font-mono text-[12px] text-muted-foreground">{swatch.token}</code>
                </td>
                <td className="px-4 py-3 align-middle font-mono text-[12px] text-muted-foreground">
                  {swatch.light}
                </td>
                <td className="px-4 py-3 align-middle font-mono text-[12px] text-muted-foreground">
                  {swatch.dark}
                </td>
                <td className="px-4 py-3 align-middle text-[13px] text-muted-foreground">
                  {swatch.usage}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="docs-prose mt-10">
        <h2>Derived tokens</h2>
        <p>
          Components never hardcode status tints. These variables are calculated from the active
          semantic colors, so overriding <code>--yl-primary</code> automatically updates every soft
          background, border and focus ring:
        </p>
        <ul>
          <li>
            <code>--yl-primary-soft</code>, <code>--yl-primary-subtle</code>,{" "}
            <code>--yl-primary-border</code>, <code>--yl-primary-hover</code>,{" "}
            <code>--yl-primary-active</code>
          </li>
          <li>
            <code>--yl-ring</code> — focus ring color derived from primary.
          </li>
          <li>
            <code>--yl-destructive-soft</code>, <code>--yl-destructive-subtle</code>,{" "}
            <code>--yl-destructive-border</code>, <code>--yl-destructive-hover</code>
          </li>
          <li>
            <code>--yl-success-soft</code>, <code>--yl-warning-soft</code>,{" "}
            <code>--yl-info-soft</code>
          </li>
        </ul>

        <h2>Accent presets</h2>
        <p>
          Six accent presets are exported from <code>ylui</code> and{" "}
          <code>@ylui/themes</code>. Each preset defines a primary and foreground pair for light
          and dark modes, tuned for readable text on primary buttons. Apply one with{" "}
          <code>createThemeCSS(&#123; accent: &quot;blue&quot; &#125;)</code> or build your own
          palette by overriding tokens.
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {accentNames.map((name) => {
          const preset = accentPresets[name];
          return (
            <div
              key={name}
              className="rounded-[10px] border border-border bg-surface p-4 shadow-[var(--yl-shadow-xs)]"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-[13px] font-medium text-foreground">{preset.label}</p>
                <code className="font-mono text-[11px] text-muted-foreground">{name}</code>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {(
                  [
                    { mode: "light", ...preset.light },
                    { mode: "dark", ...preset.dark },
                  ] as const
                ).map((variant) => (
                  <div
                    key={variant.mode}
                    data-theme={variant.mode}
                    className="rounded-[8px] border border-border bg-background p-2.5"
                  >
                    <div
                      className="flex h-9 items-center justify-center rounded-[5px] text-[12px] font-medium"
                      style={{
                        backgroundColor: variant.primary,
                        color: variant.primaryForeground,
                      }}
                    >
                      Button
                    </div>
                    <p className="mt-2 font-mono text-[10.5px] text-muted-foreground">
                      {variant.primary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="docs-prose mt-10">
        <h2>Usage guidance</h2>
        <ul>
          <li>
            <strong>One primary action.</strong> Reserve <code>--yl-primary</code> for the main
            action in a view. Use secondary, outline or ghost buttons for everything else.
          </li>
          <li>
            <strong>Status colors carry meaning.</strong> Use destructive, success, warning and
            info tints only for their semantic purpose, and always pair color with text or an icon.
          </li>
          <li>
            <strong>Avoid hardcoded colors.</strong> In your own components, reference{" "}
            <code>var(--yl-*)</code> tokens so themes remain consistent.
          </li>
          <li>
            <strong>Test both modes.</strong> Preview surfaces, borders and focus rings in light
            and dark themes — every docs preview has a built-in toggle.
          </li>
        </ul>
      </div>

      <CodeBlock
        className="mt-6"
        title="custom-colors.css"
        language="css"
        code={`
@import "ylui/styles.css";

:root {
  --yl-primary: #0f766e;
  --yl-primary-foreground: #ffffff;
}

[data-theme="dark"] {
  --yl-primary: #2dd4bf;
  --yl-primary-foreground: #042f2e;
  --yl-background: #0a0f0f;
}
`}
      />
    </DocArticle>
  );
}
