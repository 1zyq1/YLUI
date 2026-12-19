"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "ylui";

import { getDictionary, localizeHref, stripLocale, type Locale } from "@/lib/i18n/config";
import { useDocsLocale } from "@/lib/i18n/use-docs-locale";
import {
  componentCategories,
  getComponentMeta,
  getComponentsByCategory,
} from "@/lib/component-meta";

interface NavLink {
  label: string;
  href: string;
}

function SidebarLink({
  link,
  active,
  onNavigate,
  nested = false,
}: {
  link: NavLink;
  active: boolean;
  onNavigate?: () => void;
  nested?: boolean;
}) {
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`flex h-8 items-center rounded-[4px] px-2 text-[13px] outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--yl-ring)] ${
        nested ? "pl-3" : ""
      } ${
        active
          ? "bg-muted font-medium text-foreground"
          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
      }`}
    >
      {link.label}
    </Link>
  );
}

function NavSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="px-2 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
        {title}
      </h2>
      <div className="mt-2 flex flex-col gap-0.5">{children}</div>
    </div>
  );
}

function guideLinks(locale: Locale, t: ReturnType<typeof getDictionary>): NavLink[] {
  return [
    { label: t.guideTitles.introduction, href: localizeHref(locale, "/docs") },
    { label: t.guideTitles.installation, href: localizeHref(locale, "/docs/installation") },
    { label: t.guideTitles.quickStart, href: localizeHref(locale, "/docs/quick-start") },
  ];
}

function foundationLinks(locale: Locale, t: ReturnType<typeof getDictionary>): NavLink[] {
  return [
    { label: t.guideTitles.theming, href: localizeHref(locale, "/docs/theming") },
    { label: t.guideTitles.colors, href: localizeHref(locale, "/docs/colors") },
    { label: t.guideTitles.typography, href: localizeHref(locale, "/docs/typography") },
    { label: t.guideTitles.customization, href: localizeHref(locale, "/docs/customization") },
    { label: t.guideTitles.accessibility, href: localizeHref(locale, "/docs/accessibility") },
  ];
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const locale = useDocsLocale();
  const t = getDictionary(locale);
  const basePath = stripLocale(pathname);
  const isActive = (href: string) => basePath === href;

  return (
    <nav aria-label={t.nav.sidebarAria} className="flex flex-col gap-6">
      <NavSection title={t.nav.gettingStarted}>
        {guideLinks(locale, t).map((link) => (
          <SidebarLink
            key={link.href}
            link={link}
            active={isActive(stripLocale(link.href))}
            onNavigate={onNavigate}
          />
        ))}
      </NavSection>

      <NavSection title={t.nav.foundations}>
        {foundationLinks(locale, t).map((link) => (
          <SidebarLink
            key={link.href}
            link={link}
            active={isActive(stripLocale(link.href))}
            onNavigate={onNavigate}
          />
        ))}
      </NavSection>

      <NavSection title={t.nav.components}>
        <SidebarLink
          link={{ label: t.nav.overview, href: localizeHref(locale, "/docs/components") }}
          active={basePath === "/docs/components"}
          onNavigate={onNavigate}
        />
        {componentCategories.map((category) => {
          const items = getComponentsByCategory(category.name);
          return (
            <div key={category.name} className="mt-3 first-of-type:mt-2">
              <p className="px-3 pb-1 text-[11px] font-medium text-muted-foreground/80">
                {t.categoryNames[category.name]}
              </p>
              <div className="flex flex-col gap-0.5">
                {items.map((item) => (
                  <SidebarLink
                    key={item.slug}
                    link={{
                      label: item.name,
                      href: localizeHref(locale, `/docs/components/${item.slug}`),
                    }}
                    active={basePath === `/docs/components/${item.slug}`}
                    onNavigate={onNavigate}
                    nested
                  />
                ))}
              </div>
            </div>
          );
        })}
      </NavSection>

      <NavSection title={t.nav.more}>
        <SidebarLink
          link={{ label: t.nav.hooks, href: localizeHref(locale, "/docs/hooks") }}
          active={basePath === "/docs/hooks"}
          onNavigate={onNavigate}
        />
        <SidebarLink
          link={{ label: t.nav.changelog, href: localizeHref(locale, "/docs/changelog") }}
          active={basePath === "/docs/changelog"}
          onNavigate={onNavigate}
        />
      </NavSection>
    </nav>
  );
}

export function DocsSidebar() {
  const locale = useDocsLocale();
  const t = getDictionary(locale);
  return (
    <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-[264px] shrink-0 overflow-y-auto border-r border-border px-4 py-6 lg:block">
      <SidebarNav />
      <p className="mt-8 px-2 text-[11px] leading-5 text-muted-foreground/80">
        {t.nav.sidebarFooter}
        <br />
        {t.nav.sidebarSlogan}
      </p>
    </aside>
  );
}

export function DocsMobileNav() {
  const pathname = usePathname();
  const locale = useDocsLocale();
  const t = getDictionary(locale);
  const basePath = stripLocale(pathname);
  const [open, setOpen] = useState(false);

  const slug = basePath.startsWith("/docs/components/")
    ? basePath.replace("/docs/components/", "")
    : null;
  const currentTitle = slug ? getComponentMeta(slug)?.name : null;

  return (
    <>
      <div className="sticky top-14 z-30 flex h-12 items-center justify-between gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-xl lg:hidden">
        <span className="truncate text-[13px] font-medium text-foreground">
          {currentTitle ?? t.nav.docsTitle}
        </span>
        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
          <Menu className="size-3.5" aria-hidden="true" />
          {t.nav.browseDocs}
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[82dvh] max-w-[340px] overflow-y-auto p-5">
          <DialogHeader>
            <DialogTitle>{t.nav.mobileTitle}</DialogTitle>
            <DialogDescription>{t.nav.mobileDesc}</DialogDescription>
          </DialogHeader>
          <div className="mt-2">
            <SidebarNav onNavigate={() => setOpen(false)} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
