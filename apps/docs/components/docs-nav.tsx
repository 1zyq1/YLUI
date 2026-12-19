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

import {
  componentCategories,
  getComponentMeta,
  getComponentsByCategory,
} from "@/lib/component-meta";
import { foundationNav, guideNav } from "@/lib/site";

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

function NavSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h2 className="px-2 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
        {title}
      </h2>
      <div className="mt-2 flex flex-col gap-0.5">{children}</div>
    </div>
  );
}

function isLinkActive(pathname: string, href: string): boolean {
  if (href === "/docs") return pathname === "/docs";
  return pathname === href;
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Documentation" className="flex flex-col gap-6">
      <NavSection title="Getting Started">
        {guideNav.map((link) => (
          <SidebarLink
            key={link.href}
            link={link}
            active={isLinkActive(pathname, link.href)}
            onNavigate={onNavigate}
          />
        ))}
      </NavSection>

      <NavSection title="Foundations">
        {foundationNav.map((link) => (
          <SidebarLink
            key={link.href}
            link={link}
            active={isLinkActive(pathname, link.href)}
            onNavigate={onNavigate}
          />
        ))}
      </NavSection>

      <NavSection title="Components">
        <SidebarLink
          link={{ label: "Overview", href: "/docs/components" }}
          active={pathname === "/docs/components"}
          onNavigate={onNavigate}
        />
        {componentCategories.map((category) => {
          const items = getComponentsByCategory(category.name);
          return (
            <div key={category.name} className="mt-3 first-of-type:mt-2">
              <p className="px-3 pb-1 text-[11px] font-medium text-muted-foreground/80">
                {category.name}
              </p>
              <div className="flex flex-col gap-0.5">
                {items.map((item) => (
                  <SidebarLink
                    key={item.slug}
                    link={{ label: item.name, href: `/docs/components/${item.slug}` }}
                    active={pathname === `/docs/components/${item.slug}`}
                    onNavigate={onNavigate}
                    nested
                  />
                ))}
              </div>
            </div>
          );
        })}
      </NavSection>

      <NavSection title="More">
        <SidebarLink
          link={{ label: "Hooks", href: "/docs/hooks" }}
          active={pathname === "/docs/hooks"}
          onNavigate={onNavigate}
        />
        <SidebarLink
          link={{ label: "Changelog", href: "/docs/changelog" }}
          active={pathname === "/docs/changelog"}
          onNavigate={onNavigate}
        />
      </NavSection>
    </nav>
  );
}

export function DocsSidebar() {
  return (
    <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-[264px] shrink-0 overflow-y-auto border-r border-border px-4 py-6 lg:block">
      <SidebarNav />
      <p className="mt-8 px-2 text-[11px] leading-5 text-muted-foreground/80">
        YLUI v0.1.0 · React 19
        <br />
        Minimal. Consistent. Beautiful.
      </p>
    </aside>
  );
}

export function DocsMobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const slug = pathname.startsWith("/docs/components/")
    ? pathname.replace("/docs/components/", "")
    : null;
  const currentTitle = slug ? getComponentMeta(slug)?.name : null;

  return (
    <>
      <div className="sticky top-14 z-30 flex h-12 items-center justify-between gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-xl lg:hidden">
        <span className="truncate text-[13px] font-medium text-foreground">
          {currentTitle ?? "Documentation"}
        </span>
        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
          <Menu className="size-3.5" aria-hidden="true" />
          Browse docs
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[82dvh] max-w-[340px] overflow-y-auto p-5">
          <DialogHeader>
            <DialogTitle>Documentation</DialogTitle>
            <DialogDescription>Guides, foundations, components and hooks.</DialogDescription>
          </DialogHeader>
          <div className="mt-2">
            <SidebarNav onNavigate={() => setOpen(false)} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
