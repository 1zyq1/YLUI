import type { Metadata } from "next";

import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";

export const metadata: Metadata = {
  title: "Customization",
  description:
    "Customize YLUI components with className, asChild, CSS variables, data attributes, portal containers and controlled state hooks.",
};

const classNameCode = `
import { Button, cn } from "ylui";

export function Actions() {
  return (
    <div className="flex gap-2">
      {/* Later Tailwind utilities win over component styles */}
      <Button className="w-full">Full width</Button>
      <Button className="px-6">Wider padding</Button>

      {/* Merge conditional classes without Tailwind conflicts */}
      <span className={cn("rounded-md px-2", isActive ? "bg-primary-soft text-primary" : "text-muted-foreground")}>
        {label}
      </span>
    </div>
  );
}
`;

const asChildCode = `
import Link from "next/link";
import { Button } from "ylui";

export function Navigation() {
  return (
    <div className="flex gap-2">
      <Button asChild>
        <Link href="/docs">Read the docs</Link>
      </Button>
      <Button asChild variant="outline">
        <a href="https://example.com" target="_blank" rel="noreferrer">
          External link
        </a>
      </Button>
    </div>
  );
}
`;

const dataAttributeCode = `
// Style hook attributes exposed by YLUI components
.yl-tabs__trigger[data-state="active"] { /* ... */ }
.yl-dialog__content[data-state="open"] { /* ... */ }
.yl-accordion__trigger[data-state="open"] { /* ... */ }
.yl-checkbox[data-state="checked"] { /* ... */ }

// Customize one component instance without touching others
.my-promo-card {
  --yl-surface: #f7f5ff;
  border-color: var(--yl-primary-border);
}
`;

const portalCode = `
"use client";

import { useState, type ReactNode } from "react";
import { PortalContainerProvider } from "ylui";

export function Preview({ children }: { children: ReactNode }) {
  const [host, setHost] = useState<HTMLDivElement | null>(null);

  return (
    <div ref={setHost} data-theme="dark" className="relative rounded-xl border p-6">
      {host ? (
        <PortalContainerProvider container={host}>{children}</PortalContainerProvider>
      ) : (
        children
      )}
    </div>
  );
}
`;

const customComponentCode = `
"use client";

import { Slider, useControllableState } from "ylui";

interface PriceRangeProps {
  value?: number[];
  defaultValue?: number[];
  onChange?: (value: number[]) => void;
}

export function PriceRange({ value, defaultValue = [20, 80], onChange }: PriceRangeProps) {
  const [range, setRange] = useControllableState<number[]>({
    prop: value,
    defaultProp: defaultValue,
    onChange,
  });

  return (
    <div className="grid gap-2">
      <div className="flex justify-between text-sm">
        <span>Price range</span>
        <span className="text-muted-foreground">
          \${range[0]} – \${range[1]}
        </span>
      </div>
      <Slider
        aria-label="Price range"
        thumbLabels={["Minimum price", "Maximum price"]}
        value={range}
        min={0}
        max={100}
        step={5}
        onValueChange={setRange}
      />
    </div>
  );
}
`;

const tailwindCode = `
/* app/globals.css — Tailwind CSS 4 + YLUI */
@import "tailwindcss";
@import "ylui/styles.css";

@theme inline {
  --color-background: var(--yl-background);
  --color-foreground: var(--yl-foreground);
  --color-primary: var(--yl-primary);
  --color-muted: var(--yl-muted);
  --color-muted-foreground: var(--yl-muted-foreground);
  --color-border: var(--yl-border);
  --radius-lg: var(--yl-radius-lg);
}
`;

export default function CustomizationPage() {
  return (
    <DocArticle>
      <DocHeader
        eyebrow="Foundations"
        title="Customization"
        description="YLUI is designed to be extended, not wrapped. Adjust any instance with classes, swap elements with asChild, theme with CSS variables or build your own components on YLUI primitives and hooks."
      />

      <div className="docs-prose mt-8">
        <h2>Styling with className</h2>
        <p>
          Every component accepts <code>className</code> and merges it with its internal classes
          using <code>cn()</code> — a small helper built on <code>clsx</code> and{" "}
          <code>tailwind-merge</code>. YLUI component styles live in the{" "}
          <code>components</code> cascade layer, so Tailwind utilities and your own unlayered CSS
          override them without <code>!important</code>.
        </p>
        <CodeBlock code={classNameCode} title="components/actions.tsx" language="tsx" />

        <h2>Composing with asChild</h2>
        <p>
          Components that render a button or link accept <code>asChild</code>. Instead of nesting
          an anchor inside a button, <code>asChild</code> merges YLUI&apos;s props and classes into
          your child — keeping valid HTML and native router behavior.
        </p>
        <CodeBlock code={asChildCode} title="components/navigation.tsx" language="tsx" />
        <Callout tone="info">
          <strong>Server Components:</strong> <code>Button</code> is a Client Component because it
          supports interactive loading and composition states. You can still render it from a
          Server Component and pass a Next.js <code>Link</code> as its child — the link is rendered
          inside the client boundary automatically.
        </Callout>

        <h2>State hooks and data attributes</h2>
        <p>
          YLUI components expose state through data attributes rather than internal class names.
          Style them in your stylesheet or with Tailwind arbitrary variants. Overriding tokens on
          an individual instance scopes the change to that component&apos;s subtree.
        </p>
        <CodeBlock code={dataAttributeCode} title="custom.css" language="css" />

        <h2>Tailwind CSS integration</h2>
        <p>
          Tailwind is optional. If your project already uses Tailwind CSS 4, import it before
          YLUI and map the semantic tokens into your Tailwind theme so utilities such as{" "}
          <code>bg-surface</code> or <code>text-muted-foreground</code> follow YLUI&apos;s theme.
        </p>
        <CodeBlock code={tailwindCode} title="app/globals.css" language="css" />
        <p>
          Because YLUI&apos;s rules are inside <code>@layer components</code> and Tailwind
          utilities live in <code>@layer utilities</code>, utilities always win when both target
          the same property. Tailwind&apos;s preflight sits in <code>@layer base</code> and never
          strips component styling.
        </p>

        <h2>Portal containers</h2>
        <p>
          Dialogs, menus, popovers, selects, tooltips and context menus render in portals. By
          default they mount into <code>document.body</code>. Wrap a subtree in{" "}
          <code>PortalContainerProvider</code> to redirect portals into an element of your choice —
          useful for scoped theme previews, embedded widgets, iframes-like surfaces or Shadow DOM
          roots. Components with a <code>container</code> prop (such as{" "}
          <code>DialogContent</code> and <code>DropdownMenuContent</code>) accept a target directly
          as well.
        </p>
        <CodeBlock code={portalCode} title="components/preview.tsx" language="tsx" />

        <h2>Building custom components</h2>
        <p>
          Use the exported hooks to build your own controls with the same behavior as YLUI.{" "}
          <code>useControllableState</code> lets a component work both controlled (
          <code>value</code> + <code>onChange</code>) and uncontrolled (
          <code>defaultValue</code>), matching YLUI&apos;s API style.
        </p>
        <CodeBlock code={customComponentCode} title="components/price-range.tsx" language="tsx" />

        <h2>Custom design tokens</h2>
        <p>
          Every non-color token is a CSS variable too: spacing, radius, control heights, shadows,
          motion durations, z-index layers and font values. Adjust the ones you need:
        </p>
        <CodeBlock
          title="tokens.css"
          language="css"
          code={`
:root {
  --yl-radius-unit: 5px;          /* sm 5px · md 7.5px · lg 12.5px · xl 15px */
  --yl-control-md: 38px;          /* default button, input and select height */
  --yl-duration-fast: 100ms;      /* hover and focus transitions */
  --yl-duration-normal: 180ms;    /* panels, accordions and switch thumb */
  --yl-shadow-md: 0 10px 30px -10px rgb(0 0 0 / 0.16);
  --yl-font-sans: "Inter", system-ui, sans-serif;
  --yl-font-mono: "JetBrains Mono", ui-monospace, monospace;
}
`}
        />

        <h2>Extending recipes</h2>
        <p>
          Export variant helpers such as <code>buttonVariants</code> and{" "}
          <code>badgeVariants</code> when you need the same visual language on a different element:
        </p>
        <CodeBlock
          title="components/action-link.tsx"
          language="tsx"
          code={`
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants, cn } from "ylui";

export function ActionLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
      {children}
    </Link>
  );
}
`}
        />
      </div>
    </DocArticle>
  );
}
