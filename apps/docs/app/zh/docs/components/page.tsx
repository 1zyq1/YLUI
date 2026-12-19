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
import { getComponentDescriptionZh } from "@/lib/i18n/component-meta-zh";
import { getDictionary } from "@/lib/i18n/config";

export const metadata: Metadata = {
  title: "组件",
  description: "浏览 YLUI 全部 32 个组件：面向 React 19 与 Next.js 的无障碍、带类型、可主题化的构建块。",
  alternates: { languages: { en: "/docs/components", "zh-CN": "/zh/docs/components" } },
};

const categoryIcons: Record<ComponentCategory, typeof Box> = {
  General: Layers,
  Forms: SlidersHorizontal,
  Overlays: Box,
  Navigation: Navigation,
  "Data Display": Table,
};

const phaseSummary = [
  { phase: "P0", label: "基础与表单", count: componentMeta.filter((item) => item.phase === "P0").length },
  { phase: "P1", label: "浮层与导航", count: componentMeta.filter((item) => item.phase === "P1").length },
  { phase: "P2", label: "数据与高级控件", count: componentMeta.filter((item) => item.phase === "P2").length },
];

export default function ZhComponentsOverviewPage() {
  const t = getDictionary("zh");
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <header className="max-w-3xl">
        <p className="text-[12px] font-medium tracking-[0.08em] text-[var(--yl-primary)] uppercase">组件</p>
        <h1 className="mt-3 text-[34px] leading-[1.12] font-semibold tracking-[-0.035em] text-foreground sm:text-[40px]">
          {componentMeta.length} 个构建块，一套设计语言。
        </h1>
        <p className="mt-4 text-[16px] leading-7 text-muted-foreground">
          每个组件共享相同的语义化令牌、焦点样式、圆角与动效。静态组件可在服务端组件中渲染，交互组件则各自声明客户端边界。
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
              <p className="mt-0.5 text-[14px] font-medium text-foreground">{item.count} 个组件</p>
            </div>
            <Badge variant="secondary" size="sm">{item.phase}</Badge>
          </div>
        ))}
      </div>

      <nav aria-label="组件分类" className="mt-10 flex flex-wrap gap-2">
        {componentCategories.map((category) => (
          <a
            key={category.name}
            href={`#${category.name.toLowerCase().replace(/\s+/g, "-")}`}
            className="inline-flex h-8 items-center gap-2 rounded-full border border-border bg-background px-3 text-[12px] font-medium text-muted-foreground outline-none transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)]"
          >
            {t.categoryNames[category.name]}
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
          const anchor = category.name.toLowerCase().replace(/\s+/g, "-");
          return (
            <section key={category.name} id={anchor} aria-labelledby={`category-${anchor}`} className="scroll-mt-24">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] border border-border bg-surface text-muted-foreground">
                  <CategoryIcon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 id={`category-${anchor}`} className="text-[18px] font-semibold tracking-[-0.02em] text-foreground">
                    {t.categoryNames[category.name]}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">
                    {t.categoryDescriptions[category.name]}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/zh/docs/components/${item.slug}`}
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
                      {getComponentDescriptionZh(item.slug)}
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
