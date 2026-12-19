# YLUI

**Minimal. Consistent. Beautiful.**

YLUI is a modern React 19 UI component library with a restrained, Linear / Vercel inspired design language, a semantic theme system built on CSS variables, compiled standalone styles and first-class Next.js App Router support.

- **32 production-ready components** across three delivery phases
- **Light, dark and system themes** with no flash on load and scoped theming support
- **One compiled stylesheet** — `import "ylui/styles.css"` — no Tailwind CSS required
- **React Server Components ready** — static components stay on the server; interactive modules declare their own `"use client"` boundary
- **Tree-shakeable ESM** with complete TypeScript declarations and React as a peer dependency
- **Accessible primitives** powered by Radix UI and cmdk, covered by Vitest, Testing Library and Playwright
- **Bilingual documentation** — complete English and Simplified Chinese UI and docs with an EN / 中文 language switch

The official documentation site is built with Next.js App Router and uses YLUI itself. Every guide and component page is available in English (`/docs`) and Simplified Chinese (`/zh/docs`). The project intentionally has no logo mark: the site brand is plain text only.

---

## Quick start

```bash
npm install ylui
```

```tsx
import { Button, Card, CardContent, Input } from "ylui";
import "ylui/styles.css";

export function Example() {
  return (
    <Card>
      <CardContent className="grid gap-3 p-6">
        <Input placeholder="you@company.com" />
        <Button>Continue</Button>
      </CardContent>
    </Card>
  );
}
```

See the [installation guide](apps/docs/app/docs/installation/page.tsx) and the live documentation site for theming, hooks and every component.

## Repository structure

```text
ylui/
├── apps/
│   └── docs/                  # Official Next.js documentation site (MDX enabled)
│       ├── app/               # Routes: landing, guides, components, hooks, changelog (EN + /zh)
│       ├── components/        # Docs UI, previews and demos
│       ├── content/           # MDX content (changelog)
│       └── e2e/               # Playwright end-to-end tests
├── packages/
│   ├── ui/                    # The published "ylui" npm package
│   │   └── src/
│   │       ├── components/    # 32 components, each with CSS and tests
│   │       ├── hooks/         # 5 public hooks + internal hooks
│   │       ├── providers/     # ThemeProvider, ThemeScript, PortalContainerProvider
│   │       ├── styles/        # Shared CSS entry (bundled into dist/styles.css)
│   │       ├── utils/         # cn, theme helpers, date helpers
│   │       └── index.ts       # Public API surface
│   ├── tokens/                # Design tokens → TypeScript + semantic CSS variables
│   ├── themes/                # Accent presets and createThemeCSS()
│   └── config/                # Shared TypeScript base config
├── examples/
│   ├── next-app/              # Next.js App Router integration example
│   └── react-app/             # Vite + React 19 integration example
├── scripts/                   # Package verification (pack → npm install → bundle check)
├── .changeset/                # Changesets configuration
└── .github/workflows/         # CI pipeline
```

### Architecture notes

- **Tokens are the source of truth.** `packages/tokens/src/index.ts` defines every token and generates `packages/tokens/dist/tokens.css`. Theme selectors use zero-specificity `:where(...)` so application overrides always win.
- **`@ylui/themes` is bundled into `ylui`.** The UI package syncs the compiled theme helpers into its source at build time, keeping the npm package self-contained.
- **Modules are preserved.** The UI package builds with `tsc` (not a single bundle) so every interactive module keeps its own `"use client"` directive and unused components are tree-shaken away.
- **CSS is a separate artifact.** Component styles are plain CSS with semantic variables, wrapped into `@layer components` at build time. The JS entry never imports CSS.
- **App Router compatibility is verified by building a real Next.js example** that renders static YLUI components in a Server Component alongside interactive client islands.

## Development

Requirements: Node.js ≥ 20.9 and npm 10+ or pnpm 10.

The repository declares both `workspaces` (npm) and `pnpm-workspace.yaml` (pnpm), and internal dependencies use matching versions that link locally in either package manager. Builds work with both npm-based and pnpm-based hosts. A `package-lock.json` is committed so Node 22 / npm 10 hosts install deterministically without hitting npm 10's upstream arborist `edgesOut` crash; regenerate it with npm 11.6+ when dependencies change.

```bash
npm install           # or: pnpm install
npm run build:packages   # tokens → themes → ylui
npm run dev              # docs at http://localhost:3000
```

Common scripts (run with `npm run <script>` or `pnpm <script>`):

| Command | Description |
| --- | --- |
| `build` | Build packages and the docs site |
| `build:all` | Build packages, docs site and both examples |
| `build:packages` | Build tokens, themes and the `ylui` package |
| `dev` | Start the docs site in development mode |
| `lint` | Run ESLint across the monorepo |
| `typecheck` | Run TypeScript checks in every workspace |
| `test` | Run Vitest unit tests for `ylui` |
| `test:e2e` | Run Playwright tests against the docs site |
| `verify:package` | Pack `ylui`, `npm install` it in a clean project, SSR-render, check CSS and tree-shaking |
| `verify` | Lint → typecheck → unit tests → builds → package verification |

Before the first end-to-end run, install Playwright's Chromium binary:

```bash
pnpm --filter ylui-docs exec playwright install chromium
```

On a machine that already has Chrome installed, `PLAYWRIGHT_CHANNEL=chrome` lets Playwright use it without downloading a browser.

> `verify:package` requires network access the first time because it performs a real `npm install` of the packed tarball and its dependencies.

## Theming in 30 seconds

```tsx
// app/layout.tsx
import type { ReactNode } from "react";
import { ThemeProvider, ThemeScript } from "ylui";
import "ylui/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeScript />
        <ThemeProvider defaultTheme="system">{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

- `data-theme="light" | "dark" | "system"` can be set on `<html>` or any subtree.
- `useTheme()` exposes `theme`, `resolvedTheme`, `systemTheme`, `setTheme` and `toggleTheme`.
- `createThemeCSS({ accent, radius, overrides, fontSans, selector })` generates ready-to-use CSS.
- Accent presets: `violet`, `blue`, `emerald`, `amber`, `rose`, `neutral`.
- `PortalContainerProvider` keeps portaled overlays inside scoped themes.

## Components

**P0 — Foundations & forms:** Button, Input, Textarea, Label, Checkbox, Switch, RadioGroup, Badge, Avatar, Separator, Skeleton, Card

**P1 — Overlays, navigation & feedback:** Dialog, AlertDialog, DropdownMenu, Select, Popover, Tooltip, Tabs, Toast, Accordion, Command

**P2 — Data & advanced controls:** DataTable, DatePicker, Calendar, Combobox, Pagination, ContextMenu, NavigationMenu, Slider, Progress, ScrollArea

**Hooks:** `useTheme`, `useToast`, `useMediaQuery`, `useCopyToClipboard`, `useControllableState`

## Publishing with Changesets

The `ylui` package is versioned with [Changesets](https://github.com/changesets/changesets).

```bash
pnpm changeset          # describe a change and choose a bump
pnpm version-packages   # apply version bumps and update changelogs
pnpm release            # build packages and publish to npm
```

Only `packages/ui` (`ylui`) is publishable; `@ylui/tokens`, `@ylui/themes` and `@ylui/config` are private workspace packages. `packages/ui/package.json` includes `publishConfig.access = "public"` and publishes only `dist`, `README.md` and `LICENSE`.

## License

MIT © YLUI
