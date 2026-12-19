export const siteConfig = {
  name: "YLUI",
  tagline: "Minimal. Consistent. Beautiful.",
  version: "0.1.0",
  description:
    "A modern React 19 component library with a refined design language, seamless theming and first-class Next.js App Router support.",
} as const;

export const primaryNav = [
  { label: "Docs", href: "/docs" },
  { label: "Components", href: "/docs/components" },
  { label: "Hooks", href: "/docs/hooks" },
  { label: "Changelog", href: "/docs/changelog" },
] as const;

export const guideNav = [
  { label: "Introduction", href: "/docs" },
  { label: "Installation", href: "/docs/installation" },
  { label: "Quick Start", href: "/docs/quick-start" },
] as const;

export const foundationNav = [
  { label: "Theming", href: "/docs/theming" },
  { label: "Colors", href: "/docs/colors" },
  { label: "Typography", href: "/docs/typography" },
  { label: "Customization", href: "/docs/customization" },
  { label: "Accessibility", href: "/docs/accessibility" },
] as const;
