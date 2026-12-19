import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider, ThemeScript, ToastProvider, TooltipProvider } from "ylui";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "React UI library",
    "React 19",
    "Next.js App Router",
    "design system",
    "component library",
    "Tailwind CSS",
    "Radix UI",
    "TypeScript",
    "YLUI",
  ],
  authors: [{ name: "YLUI" }],
  creator: "YLUI",
  // The site intentionally has no logo or favicon artwork. An empty data URI
  // stops browsers from requesting a missing /favicon.ico and logging a 404.
  icons: { icon: "data:," },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111113" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <ThemeScript />
        <ThemeProvider defaultTheme="system" storageKey="ylui-docs-theme">
          <TooltipProvider delayDuration={200} skipDelayDuration={150}>
            <ToastProvider duration={4500} closeLabel="Dismiss notification">
              <div className="flex min-h-dvh flex-col">
                <a
                  href="#main-content"
                  className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[100] focus:rounded-[6px] focus:border focus:border-border focus:bg-background focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-foreground focus:shadow-lg"
                >
                  Skip to content
                </a>
                <SiteHeader />
                <main id="main-content" className="flex flex-1 flex-col">
                  {children}
                </main>
                <SiteFooter />
              </div>
            </ToastProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
