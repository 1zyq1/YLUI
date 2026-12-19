import type { Metadata } from "next";

import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";
import { ThemeCustomizer } from "@/components/theme-customizer";

export const metadata: Metadata = {
  title: "Theming",
  description:
    "Light, dark and system themes for YLUI with CSS variables, no flash on load and full customization.",
};

const setupCode = `
import type { ReactNode } from "react";
import { ThemeProvider, ThemeScript } from "ylui";
import "ylui/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeScript />
        <ThemeProvider defaultTheme="system" storageKey="my-app-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
`;

const useThemeCode = `
"use client";

import { Moon, Sun } from "lucide-react";
import { Button, useTheme } from "ylui";

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const Icon = resolvedTheme === "dark" ? Sun : Moon;

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggleTheme}
    >
      <Icon className="size-4" aria-hidden="true" />
    </Button>
  );
}
`;

const customThemeCode = `
import { createThemeCSS } from "ylui";

// Generate CSS once at build time or in a <style> tag.
const themeCss = createThemeCSS({
  accent: "blue",
  radius: 5,
  fontSans: '"Inter", system-ui, sans-serif',
  overrides: {
    background: { light: "#ffffff", dark: "#0b1020" },
    success: "#0d9488",
  },
});

// themeCss contains:
// :root {
//   --yl-primary: light-dark(#2563eb, #60a5fa);
//   --yl-primary-foreground: light-dark(#ffffff, #0b1220);
//   --yl-radius-unit: 5px;
//   --yl-font-sans: "Inter", system-ui, sans-serif;
//   --yl-background: light-dark(#ffffff, #0b1020);
//   --yl-success: #0d9488;
//   ...derived tints, hover states and focus ring
// }
`;

const scopedCode = `
// Theme any subtree, independent of the page theme.
<section data-theme="dark" className="rounded-xl border border-border p-6">
  <Button>Always dark</Button>
</section>

// Or let a scoped panel follow the operating system.
<aside data-theme="system">
  <Badge>Follows prefers-color-scheme</Badge>
</aside>
`;

const portalCode = `
"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger, PortalContainerProvider, Button } from "ylui";

export function ScopedDialog() {
  const [host, setHost] = useState<HTMLDivElement | null>(null);

  return (
    <div ref={setHost} data-theme="dark" className="rounded-xl bg-background p-8">
      {host ? (
        <PortalContainerProvider container={host}>
          <Dialog>
            <DialogTrigger asChild>
              <Button>Open dark dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>Inherits the dark theme</DialogTitle>
            </DialogContent>
          </Dialog>
        </PortalContainerProvider>
      ) : null}
    </div>
  );
}
`;

export default function ThemingPage() {
  return (
    <DocArticle width="5xl">
      <DocHeader
        eyebrow="Foundations"
        title="Theming"
        description="YLUI themes are pure CSS variables controlled by a single data-theme attribute. The same tokens power light, dark and system modes, scoped previews and custom brand themes — with no flash of the wrong theme on load."
      />

      <div className="docs-prose mt-8">
        <h2>How theming works</h2>
        <p>
          Set <code>data-theme</code> on <code>&lt;html&gt;</code> (or any ancestor element) to{" "}
          <code>&quot;light&quot;</code>, <code>&quot;dark&quot;</code> or{" "}
          <code>&quot;system&quot;</code>. Every semantic token — background, surface, foreground,
          muted, border, primary, destructive and status colors — is defined as a CSS custom
          property on that element, and every component consumes only those variables.
        </p>
        <div className="not-prose my-5 grid gap-3 sm:grid-cols-3">
          {[
            { mode: "light", hint: "Neutral white surfaces with a violet accent." },
            { mode: "dark", hint: "Deep neutral surfaces with a brighter accent." },
            { mode: "system", hint: "Follows prefers-color-scheme in real time." },
          ].map((item) => (
            <div
              key={item.mode}
              data-theme={item.mode}
              className="rounded-[10px] border border-border bg-background p-4 text-foreground shadow-[var(--yl-shadow-xs)]"
            >
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono text-[12px] text-foreground">
                  data-theme=&quot;{item.mode}&quot;
                </code>
                <span className="size-3 rounded-full bg-[var(--yl-primary)]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-[12px] leading-5 text-muted-foreground">{item.hint}</p>
            </div>
          ))}
        </div>

        <h2>Quick setup</h2>
        <p>
          Render <code>ThemeScript</code> once near the top of <code>&lt;body&gt;</code> and wrap
          your application with <code>ThemeProvider</code>. Use matching{" "}
          <code>storageKey</code> and <code>defaultTheme</code> values so the pre-paint script and
          the provider agree.
        </p>
        <CodeBlock code={setupCode} title="app/layout.tsx" language="tsx" />
        <ul>
          <li>
            <strong>Flash-free first paint</strong> — the inline script reads localStorage and
            applies <code>data-theme</code> before React hydrates.
          </li>
          <li>
            <strong>System tracking</strong> — when the preference is <code>system</code>, the
            provider listens to <code>prefers-color-scheme</code> and updates{" "}
            <code>resolvedTheme</code>.
          </li>
          <li>
            <strong>Persistence and sync</strong> — the preference is stored in localStorage,
            synchronized across tabs and falls back to in-memory storage if storage is blocked.
          </li>
          <li>
            <strong>No transition flicker</strong> — CSS transitions are temporarily suppressed
            while the theme changes and restored immediately afterwards.
          </li>
        </ul>

        <h2>Switching themes</h2>
        <p>
          Use the <code>useTheme()</code> hook inside a Client Component. It returns{" "}
          <code>theme</code> (the stored preference: <code>light</code>, <code>dark</code> or{" "}
          <code>system</code>), <code>resolvedTheme</code> (always <code>light</code> or{" "}
          <code>dark</code>), <code>systemTheme</code>, <code>setTheme</code> and{" "}
          <code>toggleTheme</code>.
        </p>
        <CodeBlock code={useThemeCode} title="components/theme-toggle.tsx" language="tsx" />
        <Callout tone="info">
          <strong>SSR-safe by design.</strong> During hydration <code>useTheme()</code> returns the
          server snapshot so markup matches, then updates after hydration. Avoid rendering
          theme-dependent text directly in a way that differs on the server, or gate it behind a
          mounted check if your UI is sensitive to the first frame.
        </Callout>

        <h2>Customize your theme</h2>
        <p>
          Adjust the accent, radius, fonts or any individual token and watch every component
          update. The generated CSS updates live — the preview below applies the same variables
          that <code>createThemeCSS</code> emits.
        </p>
        <div className="not-prose my-6">
          <ThemeCustomizer />
        </div>

        <h3>createThemeCSS()</h3>
        <p>
          <code>createThemeCSS()</code> is a pure function that returns a CSS block. Write it to a
          stylesheet at build time or render it in a <code>&lt;style&gt;</code> tag. It accepts:
        </p>
        <div className="not-prose my-5 overflow-x-auto rounded-[10px] border border-border">
          <table className="w-full min-w-[620px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-border bg-surface">
                <th scope="col" className="px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase">Option</th>
                <th scope="col" className="px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase">Type</th>
                <th scope="col" className="px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-muted-foreground uppercase">Description</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["accent", '"violet" | "blue" | "emerald" | "amber" | "rose" | "neutral"', "Applies a contrast-checked primary and primary-foreground pair for both color modes."],
                ["radius", "number | { unit?, sm?, md?, lg?, xl?, full? }", "A number sets --yl-radius-unit; sm, md, lg and xl scale from it. An object overrides individual radii."],
                ["fontSans / fontMono", "string", "Sets --yl-font-sans or --yl-font-mono. Provide a full font stack."],
                ["overrides", "Record<string, string | { light, dark }>", "Additional variables using token names or full --yl-* names. A pair emits light-dark(light, dark)."],
                ["selector", "string (default \":root\")", "Scope for the generated block, for example [data-yl-theme=\"ocean\"]."],
              ].map(([option, type, description]) => (
                <tr key={option} className="border-b border-border last:border-b-0">
                  <td className="px-4 py-3 align-top font-mono text-[12px] font-medium text-foreground">{option}</td>
                  <td className="px-4 py-3 align-top font-mono text-[12px] leading-5 text-muted-foreground">{type}</td>
                  <td className="px-4 py-3 align-top text-[13px] leading-5 text-muted-foreground">{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <CodeBlock code={customThemeCode} title="theme.ts" language="ts" />

        <h3>Customizing individual tokens</h3>
        <p>
          Every token is a CSS custom property. Override them in your own stylesheet after
          importing YLUI — theme selectors in YLUI use zero-specificity <code>:where()</code> so
          application overrides win naturally:
        </p>
        <CodeBlock
          title="app/globals.css"
          language="css"
          code={`
@import "ylui/styles.css";

:root {
  --yl-radius-unit: 5px;
  --yl-font-sans: "Inter", system-ui, sans-serif;
}

[data-theme="dark"] {
  --yl-background: #0a0a0c;
  --yl-surface: #131316;
}
`}
        />

        <h2>Scoped themes</h2>
        <p>
          Because themes are just variables on an element, any subtree can use a different theme.
          YLUI&apos;s own documentation previews use this to show light and dark previews side by
          side on the same page.
        </p>
        <CodeBlock code={scopedCode} title="Scoped themes" language="tsx" />
        <p>
          Overlays rendered in a portal (dialogs, menus, popovers, tooltips, toasts) leave the
          subtree in the DOM. Wrap them in <code>PortalContainerProvider</code> or pass the{" "}
          <code>container</code> prop so portals mount inside the themed element:
        </p>
        <CodeBlock code={portalCode} title="components/scoped-dialog.tsx" language="tsx" />

        <h2>Using next-themes</h2>
        <p>
          YLUI does not require <code>next-themes</code>; <code>ThemeProvider</code> already handles
          persistence, system tracking and SSR. If your application already uses{" "}
          <code>next-themes</code>, configure it with <code>attribute=&quot;data-theme&quot;</code>{" "}
          and do not render YLUI&apos;s <code>ThemeProvider</code> at the same time — YLUI styles
          react to the attribute automatically.
        </p>

        <h2>Theme design tokens</h2>
        <p>
          The eight core semantic colors are specified for both themes. Tints, hover states and
          focus rings are derived from them at runtime with <code>color-mix()</code>, so changing
          one variable updates every related state.
        </p>
        <div className="not-prose my-5 grid gap-3 sm:grid-cols-2">
          {[
            ["Background", "#FFFFFF", "#111113"],
            ["Surface", "#FAFAFA", "#18181B"],
            ["Foreground", "#171717", "#FAFAFA"],
            ["Muted", "#F3F4F6", "#27272A"],
            ["Border", "#E5E7EB", "#303036"],
            ["Secondary", "#737373", "#A1A1AA"],
            ["Primary", "#635BFF", "#8B83FF"],
            ["Radius", "4px base · 6px default · 10px card · 12px dialog", "Same scale in both modes"],
          ].map(([label, light, dark]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 rounded-[8px] border border-border bg-surface px-4 py-3"
            >
              <span className="text-[13px] font-medium text-foreground">{label}</span>
              <span className="text-right font-mono text-[11px] leading-4 text-muted-foreground">
                {light}
                {light !== dark ? (
                  <>
                    <br />
                    {dark}
                  </>
                ) : null}
              </span>
            </div>
          ))}
        </div>
      </div>
    </DocArticle>
  );
}
