"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Menu, Monitor, Moon, Search, Sun } from "lucide-react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  useTheme,
  type Theme,
} from "ylui";

import {
  alternateLocaleHref,
  getDictionary,
  htmlLang,
  localizeHref,
  stripLocale,
  type Locale,
} from "@/lib/i18n/config";
import { useDocsLocale } from "@/lib/i18n/use-docs-locale";
import { primaryNav } from "@/lib/site";
import { CommandMenu } from "./command-menu";

const guidePaths = new Set([
  "/docs/installation",
  "/docs/quick-start",
  "/docs/theming",
  "/docs/colors",
  "/docs/typography",
  "/docs/customization",
  "/docs/accessibility",
]);

function isActive(normalizedPath: string, href: string): boolean {
  if (href === "/docs") return normalizedPath === "/docs" || guidePaths.has(normalizedPath);
  return normalizedPath === href || normalizedPath.startsWith(`${href}/`);
}

function navLabel(href: string, locale: Locale, t: ReturnType<typeof getDictionary>): string {
  if (href === "/docs") return t.nav.docs;
  if (href === "/docs/components") return t.nav.components;
  if (href === "/docs/hooks") return t.nav.hooks;
  return t.nav.changelog;
}

const themeOptions = [
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
  { value: "system", icon: Monitor },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const locale = useDocsLocale();
  const t = getDictionary(locale);
  const normalizedPath = stripLocale(pathname);
  const alt = alternateLocaleHref(pathname);
  const { theme, setTheme } = useTheme();
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = htmlLang(locale);
  }, [locale]);

  const ThemeIcon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;
  const themeLabel = t.themeLabels[theme];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center gap-2 px-4 sm:px-6">
          <Link
            href={localizeHref(locale, "/")}
            aria-label={t.header.homeLabel}
            className="inline-flex items-center gap-2 rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--yl-ring)]"
          >
            <span className="text-[15px] font-semibold tracking-[-0.025em] text-foreground">
              YLUI
            </span>
            <span className="docs-kbd hidden sm:inline-flex">v0.1</span>
          </Link>

          <nav aria-label="Primary" className="ml-4 hidden items-center gap-0.5 md:flex">
            {primaryNav.map((item) => {
              const active = isActive(normalizedPath, item.href);
              return (
                <Link
                  key={item.href}
                  href={localizeHref(locale, item.href)}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex h-8 items-center rounded-[4px] px-3 text-[13px] font-medium outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)] ${
                    active
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                  }`}
                >
                  {navLabel(item.href, locale, t)}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label={t.header.searchAria}
              className="hidden h-8 w-48 items-center gap-2 rounded-[6px] border border-border bg-surface px-2.5 text-[13px] text-muted-foreground shadow-[var(--yl-shadow-xs)] outline-none transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)] lg:inline-flex xl:w-60"
            >
              <Search className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="flex-1 text-left">{t.header.searchButton}</span>
              <span className="docs-kbd">⌘K</span>
            </button>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={t.header.searchAria}
              onClick={() => setCommandOpen(true)}
            >
              <Search className="size-4" aria-hidden="true" />
            </Button>

            <Button variant="ghost" size="sm" className="gap-1.5 px-2" asChild>
              <Link href={alt.href} aria-label={t.header.switchLanguage} title={t.header.switchLanguage}>
                <Languages className="size-4" aria-hidden="true" />
                <span className="hidden text-[12px] font-medium lg:inline">
                  {t.header.languageTarget}
                </span>
              </Link>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={
                    locale === "zh"
                      ? `${t.header.changeTheme}，当前：${themeLabel}`
                      : `${t.header.changeTheme}, current: ${themeLabel.toLowerCase()}`
                  }
                >
                  <ThemeIcon className="size-4" aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuLabel>{t.header.theme}</DropdownMenuLabel>
                <DropdownMenuRadioGroup
                  value={theme}
                  onValueChange={(value) => setTheme(value as Theme)}
                >
                  {themeOptions.map((option) => {
                    const Icon = option.icon;
                    return (
                      <DropdownMenuRadioItem key={option.value} value={option.value} closeOnSelect>
                        <Icon className="size-4" aria-hidden="true" />
                        {t.themeLabels[option.value]}
                      </DropdownMenuRadioItem>
                    );
                  })}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label={t.header.openMenu}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} />

      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogContent className="max-w-[340px] gap-5 p-5" closeLabel={t.header.closeMenu}>
          <DialogHeader>
            <DialogTitle className="sr-only">{t.nav.mobileNavTitle}</DialogTitle>
            <DialogDescription className="sr-only">{t.nav.mobileNavDesc}</DialogDescription>
          </DialogHeader>
          <nav aria-label={t.nav.mobileNavAria} className="flex flex-col gap-1">
            {primaryNav.map((item) => {
              const active = isActive(normalizedPath, item.href);
              return (
                <Link
                  key={item.href}
                  href={localizeHref(locale, item.href)}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-10 items-center rounded-[6px] px-3 text-[14px] font-medium outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)] ${
                    active
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                  }`}
                >
                  {navLabel(item.href, locale, t)}
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-border pt-4">
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={() => {
                setMobileOpen(false);
                setCommandOpen(true);
              }}
            >
              <Search className="size-4" aria-hidden="true" />
              {t.header.searchAria}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
