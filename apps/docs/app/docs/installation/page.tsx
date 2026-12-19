import type { Metadata } from "next";

import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";
import { InstallTabs } from "@/components/install-tabs";

export const metadata: Metadata = {
  title: "Installation",
  description:
    "Install ylui, import the compiled stylesheet and configure Next.js, Vite or any React 19 application.",
};

const nextLayoutCode = `
import type { ReactNode } from "react";
import { ThemeProvider, ThemeScript, ToastProvider, TooltipProvider } from "ylui";
import "ylui/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeScript />
        <ThemeProvider defaultTheme="system">
          <TooltipProvider delayDuration={200}>
            <ToastProvider>{children}</ToastProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
`;

const nextPageCode = `
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "ylui";

export default function Page() {
  return (
    <main className="mx-auto max-w-xl p-8">
      <Card>
        <CardHeader>
          <CardTitle>Server rendered card</CardTitle>
          <CardDescription>This markup is rendered on the server.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-3">
          <Badge variant="success">No client JavaScript</Badge>
          <Button>Interactive button</Button>
        </CardContent>
      </Card>
    </main>
  );
}
`;

const viteCode = `
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider, ToastProvider, TooltipProvider } from "ylui";
import "ylui/styles.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system">
      <TooltipProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>,
);
`;

const importCode = `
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
`;

export default function InstallationPage() {
  return (
    <DocArticle>
      <DocHeader
        eyebrow="Getting Started"
        title="Installation"
        description="Add YLUI to a Next.js App Router project, a Vite React app, or any React 19 setup. The package is ESM-only and ships compiled CSS, so no extra build configuration is required."
      />

      <div className="docs-prose mt-8">
        <h2>Install the package</h2>
        <p>
          Install <code>ylui</code> with your preferred package manager. React 19 and React DOM 19
          are declared as peer dependencies and are not bundled into the library.
        </p>
        <div className="not-prose mt-5">
          <InstallTabs />
        </div>
        <Callout tone="info">
          Using npm 7 or newer? Peer dependencies are installed automatically. With pnpm, make sure
          React 19 is listed in your application if it is not already.
        </Callout>

        <h2>Import the stylesheet once</h2>
        <p>
          Import <code>ylui/styles.css</code> once at your application entry point. The file
          contains design tokens as CSS custom properties, base utilities and every component
          style, grouped in the <code>components</code> cascade layer.
        </p>
        <CodeBlock code={`import "ylui/styles.css";`} title="app/layout.tsx" language="tsx" />
        <Callout tone="tip">
          <strong>No Tailwind CSS required.</strong> Your application does not need Tailwind or a
          PostCSS setup to use YLUI. If you already use Tailwind CSS 4, it works alongside the
          compiled stylesheet and utilities can override component styles cleanly.
        </Callout>

        <h2>Next.js App Router</h2>
        <p>
          Render <code>ThemeScript</code> once near the top of <code>&lt;body&gt;</code> and wrap
          your tree in <code>ThemeProvider</code>. Add <code>suppressHydrationWarning</code> to the{" "}
          <code>&lt;html&gt;</code> element because the inline script sets{" "}
          <code>data-theme</code> before React hydrates.
        </p>
        <CodeBlock code={nextLayoutCode} title="app/layout.tsx" language="tsx" />
        <p>
          You can now use static components such as <code>Card</code>, <code>Badge</code>,{" "}
          <code>Input</code> and <code>Skeleton</code> directly inside Server Components.
          Interactive components like <code>Dialog</code>, <code>Tabs</code> and{" "}
          <code>DataTable</code> are already marked as client modules, so importing them from the
          same package entry works without extra wrappers.
        </p>
        <CodeBlock code={nextPageCode} title="app/page.tsx" language="tsx" />
        <Callout tone="warning">
          <strong>Event handlers belong in Client Components.</strong> If you pass <code>onClick</code>{" "}
          or manage state, add <code>&quot;use client&quot;</code> at the top of that file, just as
          you would with any React component in the App Router.
        </Callout>

        <h2>Vite or any React 19 app</h2>
        <p>
          Wrap your root render with the optional providers. <code>ThemeProvider</code> is only
          needed for theme switching, <code>TooltipProvider</code> for tooltips and{" "}
          <code>ToastProvider</code> for the <code>useToast</code> hook.
        </p>
        <CodeBlock code={viteCode} title="src/main.tsx" language="tsx" />

        <h2>Use components</h2>
        <CodeBlock code={importCode} title="components/example.tsx" language="tsx" />

        <h2>Package format</h2>
        <ul>
          <li>
            <strong>ESM only</strong> with a single typed entry point and{" "}
            <code>import</code>-based exports. No CommonJS build is needed for modern React 19
            tooling.
          </li>
          <li>
            <strong>Compiled CSS</strong> exported at <code>ylui/styles.css</code>. React and
            React DOM are never bundled.
          </li>
          <li>
            <strong>Tree-shakeable</strong> module-per-component output. Only CSS is declared in{" "}
            <code>sideEffects</code>, so unused components are removed by your bundler.
          </li>
          <li>
            <strong>Types included</strong> — all props, component refs and exported helpers ship
            with declaration files.
          </li>
        </ul>

        <h2>Troubleshooting</h2>
        <h3>Styles are missing</h3>
        <p>
          Make sure <code>import &quot;ylui/styles.css&quot;</code> is present in the entry that
          renders your app. If your bundler restricts CSS imports from packages, allow{" "}
          <code>ylui</code> in its CSS handling rules.
        </p>
        <h3>Theme flashes on load</h3>
        <p>
          Place <code>ThemeScript</code> before your providers and keep{" "}
          <code>suppressHydrationWarning</code> on <code>&lt;html&gt;</code>. Both should use the
          same <code>storageKey</code> and <code>defaultTheme</code> as <code>ThemeProvider</code>.
        </p>
        <h3>A component throws about hooks or event handlers</h3>
        <p>
          <code>Button</code>, <code>Dialog</code>, <code>DataTable</code> and other interactive
          components are Client Components. If a parent Server Component passes an event handler
          to them, move that usage into a file marked with <code>&quot;use client&quot;</code>.
        </p>
      </div>
    </DocArticle>
  );
}
