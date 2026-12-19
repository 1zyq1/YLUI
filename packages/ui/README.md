# YLUI

**Minimal. Consistent. Beautiful.**

A modern React 19 UI component library with a refined Linear / Vercel inspired design language, semantic CSS variable theming and first-class Next.js App Router support.

## Features

- 32 accessible, typed components: forms, overlays, navigation, a data table, date controls, combobox and more
- Light, dark and system themes with no flash on load, scoped themes and custom accent presets
- One compiled stylesheet — `import "ylui/styles.css"` — no Tailwind CSS required
- React Server Components compatible: static components render on the server, interactive modules declare `"use client"` individually
- Tree-shakeable ESM, strict TypeScript declarations and React 19 as a peer dependency
- Hooks: `useTheme`, `useToast`, `useMediaQuery`, `useCopyToClipboard`, `useControllableState`

## Installation

```bash
npm install ylui
# or
pnpm add ylui
# or
yarn add ylui
```

`react` and `react-dom` 19 are peer dependencies.

## Usage

Import the compiled stylesheet once in your app entry or root layout:

```tsx
import "ylui/styles.css";
```

Then use components from the package root:

```tsx
import { Button, Card, CardContent, Input } from "ylui";

export function Example() {
  return (
    <Card>
      <CardContent className="grid gap-3 p-6">
        <Input placeholder="you@company.com" aria-label="Email" />
        <Button>Continue</Button>
      </CardContent>
    </Card>
  );
}
```

### Next.js App Router

```tsx
// app/layout.tsx
import type { ReactNode } from "react";
import { ThemeProvider, ThemeScript, ToastProvider, TooltipProvider } from "ylui";
import "ylui/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeScript />
        <ThemeProvider defaultTheme="system">
          <TooltipProvider>
            <ToastProvider>{children}</ToastProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

- `Card`, `Badge`, `Input`, `Textarea`, `Label`, `Separator`, `Skeleton` and `Pagination` can render in Server Components.
- `Button`, `Dialog`, `DataTable`, `Calendar` and other interactive components are Client Components and work when imported from Server or Client Components.
- Add `"use client"` to your own file when passing event handlers or using hooks.

### Theming

Set `data-theme="light"`, `"dark"` or `"system"` on `<html>` or any ancestor. Use `useTheme()` inside `ThemeProvider` to switch and persist themes. Generate custom themes with `createThemeCSS()`:

```ts
import { createThemeCSS } from "ylui";

const css = createThemeCSS({
  accent: "blue",
  radius: 5,
  fontSans: '"Inter", system-ui, sans-serif',
});
```

Accent presets: `violet` (default), `blue`, `emerald`, `amber`, `rose`, `neutral`.

### Components

**General:** Button, Badge, Avatar, Separator, Skeleton, Card

**Forms:** Input, Textarea, Label, Checkbox, Switch, RadioGroup, Select, Combobox, DatePicker, Calendar, Slider

**Overlays:** Dialog, AlertDialog, DropdownMenu, Popover, Tooltip, Toast, ContextMenu

**Navigation:** Tabs, Accordion, Command, NavigationMenu, Pagination

**Data Display:** DataTable, Progress, ScrollArea

## Package details

- **ESM only**, with a typed root entry and a separate `./styles.css` export
- **CSS is not imported by JavaScript**; load `ylui/styles.css` yourself so it works with any bundler
- **`sideEffects`** only marks CSS files, so unused components are removed by tree-shaking
- **React is never bundled**; it stays an external peer dependency
- **CSS layers:** tokens are unlayered CSS variables; component styles live in `@layer components`, so Tailwind utilities or your own CSS can override them cleanly

## License

MIT © YLUI
