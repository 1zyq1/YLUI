"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "ylui";

import { localeFromPathname } from "@/lib/i18n/config";

export default function NotFound() {
  const zh = localeFromPathname(usePathname()) === "zh";
  const copy = zh
    ? {
        code: "404",
        title: "页面不存在",
        description:
          "该页面可能已被移动，或者链接不完整。你可以返回中文文档首页，或浏览全部组件。",
        home: "返回文档首页",
        homeHref: "/zh/docs",
        components: "浏览组件",
        componentsHref: "/zh/docs/components",
      }
    : {
        code: "404",
        title: "This page doesn't exist.",
        description:
          "The page may have moved, or the link may be incomplete. Head back to the documentation or browse every component.",
        home: "Back to documentation",
        homeHref: "/docs",
        components: "Browse components",
        componentsHref: "/docs/components",
      };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-[var(--yl-primary)] uppercase">
        {copy.code}
      </p>
      <h1 className="mt-3 text-[34px] leading-tight font-semibold tracking-[-0.035em] text-foreground sm:text-[40px]">
        {copy.title}
      </h1>
      <p className="mt-3 text-[15px] leading-7 text-muted-foreground">{copy.description}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href={copy.homeHref}>{copy.home}</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href={copy.componentsHref}>{copy.components}</Link>
        </Button>
      </div>
    </div>
  );
}
