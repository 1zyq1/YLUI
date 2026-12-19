"use client";

import Link from "next/link";

import { getDictionary, localizeHref } from "@/lib/i18n/config";
import { useDocsLocale } from "@/lib/i18n/use-docs-locale";
import { siteConfig } from "@/lib/site";

interface FooterLink {
  label: string;
  href: string;
}

export function SiteFooter() {
  const locale = useDocsLocale();
  const t = getDictionary(locale);
  const localized = (href: string) => localizeHref(locale, href);

  const documentationLinks: FooterLink[] = [
    { label: t.guideTitles.introduction, href: "/docs" },
    { label: t.guideTitles.installation, href: "/docs/installation" },
    { label: t.guideTitles.quickStart, href: "/docs/quick-start" },
  ];

  const componentLinks: FooterLink[] = [
    { label: "Button", href: "/docs/components/button" },
    { label: "Input", href: "/docs/components/input" },
    { label: "Dialog", href: "/docs/components/dialog" },
    { label: "Select", href: "/docs/components/select" },
    { label: "DataTable", href: "/docs/components/data-table" },
    { label: t.footer.allComponents, href: "/docs/components" },
  ];

  const resourceLinks: FooterLink[] = [
    { label: t.nav.hooks, href: "/docs/hooks" },
    { label: t.guideTitles.accessibility, href: "/docs/accessibility" },
    { label: t.guideTitles.customization, href: "/docs/customization" },
    { label: t.nav.changelog, href: "/docs/changelog" },
    { label: t.guideTitles.theming, href: "/docs/theming" },
    { label: t.guideTitles.colors, href: "/docs/colors" },
  ];

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Link
              href={localized("/")}
              aria-label={t.header.homeLabel}
              className="inline-flex items-center gap-2 rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--yl-ring)]"
            >
              <span className="text-[15px] font-semibold tracking-[-0.025em] text-foreground">
                YLUI
              </span>
            </Link>
            <p className="mt-3 text-[13px] leading-6 text-muted-foreground">{t.footer.tagline}</p>
            <p className="mt-4 font-mono text-[11px] text-muted-foreground">
              v{siteConfig.version} · {t.footer.license}
            </p>
          </div>

          <FooterColumn title={t.footer.documentation} links={documentationLinks} localize={localized} />
          <FooterColumn title={t.footer.components} links={componentLinks} localize={localized} />
          <FooterColumn title={t.footer.explore} links={resourceLinks} localize={localized} />
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-[12px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} YLUI. {t.footer.rights}
          </p>
          <p className="inline-flex items-center gap-1.5">{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  localize,
}: {
  title: string;
  links: readonly FooterLink[];
  localize: (href: string) => string;
}) {
  return (
    <div>
      <h2 className="text-[12px] font-semibold tracking-[0.04em] text-foreground uppercase">
        {title}
      </h2>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={localize(link.href)}
              className="text-[13px] text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
