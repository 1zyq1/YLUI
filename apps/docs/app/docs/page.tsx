import type { Metadata } from "next";
import Link from "next/link";
import { Accessibility, ArrowRight, Braces, Layers, Palette, Sparkles } from "lucide-react";
import { Badge, Button, Card } from "ylui";

import { DocArticle, DocHeader } from "@/components/doc-shell";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Introduction",
  description:
    "Learn what YLUI is, the principles behind its design language and what is included in the library.",
};

const principles = [
  {
    title: "Minimal by default",
    description:
      "Neutral surfaces, crisp one-pixel borders and restrained accent color keep interfaces quiet and readable.",
    icon: Sparkles,
  },
  {
    title: "Consistent by tokens",
    description:
      "Color, radius, spacing, typography, shadows and motion come from one semantic token set shared by every component.",
    icon: Palette,
  },
  {
    title: "Accessible by construction",
    description:
      "Focus management, keyboard navigation, ARIA wiring and reduced-motion support are built into the primitives.",
    icon: Accessibility,
  },
  {
    title: "Built for modern React",
    description:
      "React 19, Server Components, strict TypeScript, ESM and tree-shaking are first-class concerns, not afterthoughts.",
    icon: Layers,
  },
];

const included = [
  { label: "Components", value: "32", href: "/docs/components" },
  { label: "Hooks", value: "5", href: "/docs/hooks" },
  { label: "Theme modes", value: "3", href: "/docs/theming" },
  { label: "Stylesheets needed", value: "1", href: "/docs/installation" },
];

export default function IntroductionPage() {
  return (
    <DocArticle>
      <DocHeader
        eyebrow="Introduction"
        title="A design system disguised as a component library."
        description={
          <>
            YLUI is a modern React 19 UI library for product teams that care about craft. It pairs
            a restrained Linear and Vercel inspired aesthetic with accessible primitives, semantic
            design tokens and effortless light, dark and system themes.
          </>
        }
      />

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button asChild>
          <Link href="/docs/quick-start">
            Quick Start
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/docs/installation">Installation</Link>
        </Button>
        <Badge variant="secondary" className="ml-1 font-mono">
          v{siteConfig.version}
        </Badge>
      </div>

      <div className="docs-prose mt-10">
        <h2>What is YLUI?</h2>
        <p>
          YLUI gives you the components almost every application needs — buttons, inputs, dialogs,
          menus, tables, dates and more — designed as one coherent family. Each component is
          independently typed, accessible and themeable, yet shares the same visual grammar:
          4px spacing, 6px default radius, subtle elevation and deliberate motion.
        </p>
        <p>
          The library ships as a single npm package with compiled ESM modules, complete TypeScript
          declarations and one standalone CSS file. Your application does not need Tailwind CSS,
          a CSS-in-JS runtime or a specific state management library to use it.
        </p>

        <h2>Design principles</h2>
        <div className="not-prose mt-5 grid gap-3 sm:grid-cols-2">
          {principles.map((principle) => {
            const Icon = principle.icon;
            return (
              <Card key={principle.title} className="bg-surface">
                <div className="p-5">
                  <span className="inline-flex size-8 items-center justify-center rounded-[6px] border border-border bg-background text-[var(--yl-primary)]">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 text-[14px] font-semibold tracking-[-0.01em] text-foreground">
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-6 text-muted-foreground">
                    {principle.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <h2>What&apos;s included</h2>
        <div className="not-prose mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {included.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group rounded-[10px] border border-border bg-surface p-4 shadow-[var(--yl-shadow-xs)] outline-none transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)]"
            >
              <p className="text-[24px] leading-none font-semibold tracking-[-0.03em] text-foreground">
                {item.value}
              </p>
              <p className="mt-2 text-[12px] text-muted-foreground group-hover:text-foreground">
                {item.label}
              </p>
            </Link>
          ))}
        </div>

        <h2>Architecture at a glance</h2>
        <ul>
          <li>
            <strong>Design tokens</strong> are defined once as TypeScript objects and generated
            into semantic CSS custom properties such as <code>--yl-primary</code> and{" "}
            <code>--yl-radius-md</code>.
          </li>
          <li>
            <strong>Theme state</strong> lives on <code>data-theme</code> on any element.{" "}
            <code>ThemeScript</code> prevents flashes on first paint and <code>ThemeProvider</code>{" "}
            synchronizes stored preferences and system changes.
          </li>
          <li>
            <strong>Components</strong> import their own CSS modules during library build; the
            published package exposes one compiled <code>ylui/styles.css</code> inside the{" "}
            <code>components</code> cascade layer.
          </li>
          <li>
            <strong>Complex interactions</strong> use Radix UI primitives and cmdk; simple
            components are implemented directly with a minimal runtime footprint.
          </li>
        </ul>

        <h2>Requirements</h2>
        <ul>
          <li>React 19 and React DOM 19 (declared as peer dependencies).</li>
          <li>
            An ESM-aware toolchain such as Next.js, Vite, Webpack 5, Rspack or Parcel. Node.js
            20.9 or newer is recommended for tooling.
          </li>
          <li>
            A modern browser with CSS custom properties, <code>color-mix()</code> and{" "}
            <code>light-dark()</code> support (Chrome 123+, Edge 123+, Firefox 120+, Safari 17.5+).
          </li>
        </ul>

        <div className="not-prose mt-8 flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <Link href="/docs/installation">
              <Braces className="size-4" aria-hidden="true" />
              Installation guide
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/docs/components">Browse components</Link>
          </Button>
        </div>
      </div>
    </DocArticle>
  );
}
