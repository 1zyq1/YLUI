import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code,
  Layers,
  Palette,
  Sparkles,
} from "lucide-react";
import { Badge, Button, Card } from "ylui";

import { CodeBlock, CommandSnippet } from "@/components/code-block";
import { HeroShowcase } from "@/components/hero-showcase";
import { ThemeDuo } from "@/components/theme-duo";
import {
  componentCategories,
  componentMeta,
  getComponentsByCategory,
} from "@/lib/component-meta";
import { siteConfig } from "@/lib/site";

const stats = [
  { value: String(componentMeta.length), label: "Production-ready components" },
  { value: "3", label: "Theme modes: light, dark, system" },
  { value: "0", label: "Tailwind config required for consumers" },
  { value: "100%", label: "Typed ESM with tree-shaking" },
];

const quickStartCode = `
import { Button, Card, CardContent, Input } from "ylui";
import "ylui/styles.css";

export default function Page() {
  return (
    <main className="mx-auto max-w-md py-24">
      <Card>
        <CardContent className="grid gap-3 p-6">
          <h1 className="text-lg font-semibold">Welcome back</h1>
          <Input type="email" placeholder="you@company.com" />
          <Button className="w-full">Continue</Button>
        </CardContent>
      </Card>
    </main>
  );
}
`;

const developerPoints = [
  "Import components from one typed ESM entry point.",
  "Load a single compiled stylesheet — Tailwind is optional.",
  "Static components stay Server Components; interactive ones ship their own client boundary.",
  "Tree-shakeable modules and narrow runtime dependencies keep bundles lean.",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-14 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:px-12 lg:pt-24 lg:pb-28">
          <div className="max-w-2xl">
            <Badge variant="secondary" size="md" className="gap-1.5">
              <Sparkles className="size-3 text-[var(--yl-primary)]" aria-hidden="true" />
              v{siteConfig.version} · React 19 component library
            </Badge>

            <h1 className="mt-6 text-[44px] leading-[1.02] font-semibold tracking-[-0.045em] text-foreground sm:text-[58px] lg:text-[66px]">
              Minimal.
              <br />
              Consistent.
              <br />
              <span className="text-muted-foreground">Beautiful.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[16px] leading-7 text-muted-foreground sm:text-[17px]">
              YLUI is a modern React component library with a restrained, Linear-inspired design
              language, seamless light and dark theming, and first-class Next.js App Router
              support.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <Link href="/docs/quick-start">
                  Start building
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/docs/components">Explore components</Link>
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-[12px] font-medium tracking-[0.04em] text-muted-foreground uppercase">
                Install
              </span>
              <CommandSnippet command="npm install ylui" />
            </div>
          </div>

          <HeroShowcase />
        </div>
      </section>

      {/* Stats */}
      <section aria-label="YLUI at a glance" className="border-b border-border bg-surface/40">
        <dl className="mx-auto grid w-full max-w-[1440px] grid-cols-2 divide-x divide-y divide-border px-0 lg:grid-cols-4 lg:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="px-6 py-7 sm:px-8 lg:px-10">
              <dd className="text-[26px] leading-none font-semibold tracking-[-0.035em] text-foreground sm:text-[30px]">
                {stat.value}
              </dd>
              <dt className="mt-2 text-[12.5px] leading-5 text-muted-foreground">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-medium tracking-[0.08em] text-[var(--yl-primary)] uppercase">
            Why YLUI
          </p>
          <h2 className="mt-3 text-[30px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[38px]">
            Considered details, engineered for production.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
            A small, coherent API surface built on accessible primitives — so your team spends
            time shipping product, not reinventing form controls.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <Card className="overflow-hidden bg-surface lg:col-span-2">
            <div className="grid h-full gap-6 p-6 sm:p-7 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <span className="inline-flex size-9 items-center justify-center rounded-[8px] border border-border bg-background text-[var(--yl-primary)]">
                  <Palette className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-foreground">
                  A theme system without the flash
                </h3>
                <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
                  Semantic CSS variables drive light, dark and system themes. ThemeScript applies
                  the saved preference before first paint, while ThemeProvider keeps the DOM,
                  tabs and system preference in sync.
                </p>
                <p className="mt-3 font-mono text-[11.5px] text-muted-foreground">
                  {"<html data-theme=\"system\">"}
                </p>
              </div>
              <ThemeDuo />
            </div>
          </Card>

          <Card className="bg-surface">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <span className="inline-flex size-9 items-center justify-center rounded-[8px] border border-border bg-background text-[var(--yl-primary)]">
                <Layers className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-foreground">
                Server Components by default
              </h3>
              <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
                Card, Badge, Input and other static components render on the server. Only
                interactive modules are marked as client components, so the entry point never
                forces your whole page into the client bundle.
              </p>
              <div className="mt-auto grid gap-2 pt-6">
                {[
                  { name: "Card", mode: "Server Component", variant: "secondary" as const },
                  { name: "Button", mode: "Server-safe wrapper", variant: "secondary" as const },
                  { name: "Dialog", mode: "use client", variant: "primary" as const },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between gap-3 rounded-[6px] border border-border bg-background px-3 py-2 font-mono text-[11.5px]"
                  >
                    <span className="text-foreground">{row.name}</span>
                    <Badge variant={row.variant} size="sm" className="font-sans">
                      {row.mode}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="bg-surface">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <span className="inline-flex size-9 items-center justify-center rounded-[8px] border border-border bg-background text-[var(--yl-primary)]">
                <Accessibility className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-foreground">
                Accessible by construction
              </h3>
              <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
                Radix primitives power complex interactions. Focus traps, roving tabindex,
                typeahead, Escape handling and ARIA wiring are built in and tested.
              </p>
              <ul className="mt-auto grid gap-2 pt-5 text-[12.5px] text-muted-foreground">
                {["Focus returns to the trigger", "Keyboard-first menus and dialogs", "Reduced-motion aware animations"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="size-3.5 text-[var(--yl-success)]" aria-hidden="true" />
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </Card>

          <Card className="bg-surface">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <span className="inline-flex size-9 items-center justify-center rounded-[8px] border border-border bg-background text-[var(--yl-primary)]">
                <Code className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-foreground">
                One stylesheet. No Tailwind required.
              </h3>
              <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
                Import the compiled CSS once. Styles live in the{" "}
                <code className="font-mono text-[12px] text-foreground">components</code> cascade
                layer, so Tailwind utilities or your own CSS can still override them cleanly.
              </p>
              <pre className="mt-auto overflow-x-auto rounded-[8px] border border-border bg-background p-3 font-mono text-[11.5px] leading-5 text-muted-foreground">
                <code>{'import "ylui/styles.css";'}</code>
              </pre>
            </div>
          </Card>

          <Card className="bg-surface">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <span className="inline-flex size-9 items-center justify-center rounded-[8px] border border-border bg-background text-[var(--yl-primary)]">
                <Braces className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.02em] text-foreground">
                Typed, tree-shakeable, lean
              </h3>
              <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">
                Strict TypeScript props, ESM modules and a CSS-only side effect. Importing Button
                never pulls DataTable or Command into your bundle.
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {["ESM", ".d.ts included", "sideEffects: CSS only", "React 19"].map((tag) => (
                  <Badge key={tag} variant="outline" size="sm" className="font-mono">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Components */}
      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14 lg:px-12 lg:py-28">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-[12px] font-medium tracking-[0.08em] text-[var(--yl-primary)] uppercase">
              Components
            </p>
            <h2 className="mt-3 text-[30px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[38px]">
              Everything you need. Nothing you don&apos;t.
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
              Every component ships with complete types, keyboard support, disabled and loading
              states, light and dark theming, and a dedicated documentation page with live
              previews and copyable code.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/docs/components">
                  Browse all components
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/docs/theming">Theming guide</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-8">
            {componentCategories.map((category) => (
              <div key={category.name}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-foreground">
                    {category.name}
                  </h3>
                  <span className="text-[11px] text-muted-foreground">
                    {getComponentsByCategory(category.name).length} components
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] text-muted-foreground">{category.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {getComponentsByCategory(category.name).map((item) => (
                    <Link
                      key={item.slug}
                      href={`/docs/components/${item.slug}`}
                      className="group inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-border bg-background px-3 text-[13px] font-medium text-muted-foreground shadow-[var(--yl-shadow-xs)] outline-none transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)]"
                    >
                      {item.name}
                      <ArrowUpRight
                        className="size-3 text-muted-foreground/60 transition-colors group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Developer experience */}
      <section className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-28">
        <div className="max-w-xl">
          <p className="text-[12px] font-medium tracking-[0.08em] text-[var(--yl-primary)] uppercase">
            Developer experience
          </p>
          <h2 className="mt-3 text-[30px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[38px]">
            From install to interface in two imports.
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
            No config files, no provider ceremony and no CSS-in-JS runtime. Install the package,
            import the stylesheet once and compose accessible components directly inside your
            Next.js or React application.
          </p>
          <ul className="mt-6 grid gap-3">
            {developerPoints.map((point) => (
              <li key={point} className="flex gap-3 text-[14px] leading-6 text-muted-foreground">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--yl-success-soft)] text-[var(--yl-success)]">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <Link href="/docs/installation">
                Installation guide
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/docs/customization">Customization</Link>
            </Button>
          </div>
        </div>

        <div className="min-w-0">
          <CodeBlock code={quickStartCode} title="app/page.tsx" language="tsx" />
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <div className="relative overflow-hidden rounded-[16px] border border-border bg-surface px-6 py-14 text-center shadow-[var(--yl-shadow-sm)] sm:px-10">
          <div className="docs-grid-fade pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <h2 className="text-[30px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[38px]">
              Build something beautiful with YLUI.
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-7 text-muted-foreground">
              Start with the quick start guide, explore every component, or make YLUI yours with
              theme tokens and CSS variables.
            </p>
            <div className="mt-6">
              <CommandSnippet command="npm install ylui" />
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button size="lg" asChild>
                <Link href="/docs/quick-start">
                  Get started
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/docs/components">View components</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
