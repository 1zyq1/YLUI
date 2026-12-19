import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Box, Layers, Navigation, SlidersHorizontal, Table } from "lucide-react";
import { Badge } from "ylui";

import {
  componentCategories,
  componentMeta,
  getComponentsByCategory,
  type ComponentCategory,
} from "@/lib/component-meta";

export const metadata: Metadata = {
  title: "Components",
  description:
    "Browse all 32 YLUI components: accessible, typed and themeable building blocks for React 19 and Next.js.",
};

const categoryIcons: Record<ComponentCategory, typeof Box> = {
  General: Layers,
  Forms: SlidersHorizontal,
  Overlays: Box,
  Navigation: Navigation,
  "Data Display": Table,
};

const phaseSummary = [
  { phase: "P0", label: "Foundations & forms", count: componentMeta.filter((item) => item.phase === "P0").length },
  { phase: "P1", label: "Overlays & navigation", count: componentMeta.filter((item) => item.phase === "P1").length },
  { phase: "P2", label: "Data & advanced", count: componentMeta.filter((item) => item.phase === "P2").length },
];

export default function ComponentsOverviewPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <header className="max-w-3xl">
        <p className="text-[12px] font-medium tracking-[0.08em] text-[var(--yl-primary)] uppercase">
          Components
        </p>
        <h1 className="mt-3 text-[34px] leading-[1.1] font-semibold tracking-[-0.035em] text-foreground sm:text-[40px]">
          {componentMeta.length} building blocks. One design language.
        </h1>
        <p className="mt-4 text-[16px] leading-7 text-muted-foreground">
          Every component shares the same semantic tokens, focus treatment, radii and motion.
          Static components render in Server Components; interactive ones declare their own
          client boundary.
        </p>
      </header>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {phaseSummary.map((item) => (
          <div
            key={item.phase}
            className="flex items-center justify-between gap-3 rounded-[10px] border border-border bg-surface px-4 py-3.5 shadow-[var(--yl-shadow-xs)]"
          >
            <div>
              <p className="text-[12px] text-muted-foreground">{item.label}</p>
              <p className="mt-0.5 text-[14px] font-medium text-foreground">
                {item.count} components
              </p>
            </div>
            <Badge variant="secondary" size="sm">
              {item.phase}
            </Badge>
          </div>
        ))}
      </div>

      <nav aria-label="Component categories" className="mt-10 flex flex-wrap gap-2">
        {componentCategories.map((category) => (
          <a
            key={category.name}
            href={`#${category.name.toLowerCase().replace(/\s+/g, "-")}`}
            className="inline-flex h-8 items-center gap-2 rounded-full border border-border bg-background px-3 text-[12px] font-medium text-muted-foreground outline-none transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)]"
          >
            {category.name}
            <span className="text-[11px] text-muted-foreground/70">
              {getComponentsByCategory(category.name).length}
            </span>
          </a>
        ))}
      </nav>

      <div className="mt-10 flex flex-col gap-12">
        {componentCategories.map((category) => {
          const CategoryIcon = categoryIcons[category.name];
          const items = getComponentsByCategory(category.name);
          return (
            <section
              key={category.name}
              id={category.name.toLowerCase().replace(/\s+/g, "-")}
              aria-labelledby={`category-${category.name.toLowerCase().replace(/\s+/g, "-")}`}
              className="scroll-mt-24"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] border border-border bg-surface text-muted-foreground">
                  <CategoryIcon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id={`category-${category.name.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-[18px] font-semibold tracking-[-0.02em] text-foreground"
                  >
                    {category.name}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">{category.description}</p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/docs/components/${item.slug}`}
                    className="group flex flex-col rounded-[10px] border border-border bg-surface p-4 shadow-[var(--yl-shadow-xs)] outline-none transition-colors hover:border-border-strong hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[14px] font-medium text-foreground">{item.name}</h3>
                      <ArrowUpRight
                        className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1.5 flex-1 text-[12.5px] leading-5 text-muted-foreground">
                      {item.description}
                    </p>
                    <span className="mt-3 text-[11px] font-medium tracking-[0.04em] text-muted-foreground/80 uppercase">
                      {item.phase}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
