"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Monitor, Moon, Search, Sun } from "lucide-react";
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

function isActive(pathname: string, href: string): boolean {
  if (href === "/docs") return pathname === "/docs" || guidePaths.has(pathname);
  return pathname === href || pathname.startsWith(`${href}/`);
}

const themeOptions = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const ThemeIcon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center gap-2 px-4 sm:px-6">
          <Link
            href="/"
            aria-label="YLUI home"
            className="inline-flex items-center gap-2 rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--yl-ring)]"
          >
            <span className="text-[15px] font-semibold tracking-[-0.025em] text-foreground">
              YLUI
            </span>
            <span className="docs-kbd hidden sm:inline-flex">v0.1</span>
          </Link>

          <nav aria-label="Primary" className="ml-4 hidden items-center gap-0.5 md:flex">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex h-8 items-center rounded-[4px] px-3 text-[13px] font-medium outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)] ${
                    active
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Search documentation"
              className="hidden h-8 w-48 items-center gap-2 rounded-[6px] border border-border bg-surface px-2.5 text-[13px] text-muted-foreground shadow-[var(--yl-shadow-xs)] outline-none transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)] lg:inline-flex xl:w-60"
            >
              <Search className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="flex-1 text-left">Search docs…</span>
              <span className="docs-kbd">⌘K</span>
            </button>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Search documentation"
              onClick={() => setCommandOpen(true)}
            >
              <Search className="size-4" aria-hidden="true" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label={`Change theme, current: ${theme}`}>
                  <ThemeIcon className="size-4" aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuLabel>Theme</DropdownMenuLabel>
                <DropdownMenuRadioGroup
                  value={theme}
                  onValueChange={(value) => setTheme(value as Theme)}
                >
                  {themeOptions.map((option) => {
                    const Icon = option.icon;
                    return (
                      <DropdownMenuRadioItem key={option.value} value={option.value} closeOnSelect>
                        <Icon className="size-4" aria-hidden="true" />
                        {option.label}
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
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} />

      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogContent className="max-w-[340px] gap-5 p-5" closeLabel="Close navigation menu">
          <DialogHeader>
            <DialogTitle className="sr-only">Navigation menu</DialogTitle>
            <DialogDescription className="sr-only">
              Browse YLUI guides, components and resources.
            </DialogDescription>
          </DialogHeader>
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-10 items-center rounded-[6px] px-3 text-[14px] font-medium outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yl-ring)] ${
                    active
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                  }`}
                >
                  {item.label}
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
              Search documentation
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
