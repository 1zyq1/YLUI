import type { Metadata } from "next";

import { QuickStartDemo } from "@/components/demos/quick-start-demo";
import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { ComponentPreview } from "@/components/component-preview";
import { DocArticle, DocHeader } from "@/components/doc-shell";

export const metadata: Metadata = {
  title: "Quick Start",
  description: "Install YLUI, load the stylesheet and build your first interface in a few minutes.",
};

const quickStartCode = `
"use client";

import { useState, type FormEvent } from "react";
import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  Button, Card, CardContent, CardDescription, CardHeader, CardTitle,
  Input, Label,
} from "ylui";

export function NewsletterCard() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Stay in the loop</CardTitle>
        <CardDescription>
          Get release notes and new component announcements.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <p role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
            <Check className="size-4 text-success" aria-hidden="true" />
            You&apos;re on the list — we&apos;ll email {email}.
          </p>
        ) : (
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-1.5">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              Subscribe
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
`;

const themeCode = `
import type { ReactNode } from "react";
import { ThemeProvider, ThemeScript, TooltipProvider, ToastProvider } from "ylui";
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
`;

export default function QuickStartPage() {
  return (
    <DocArticle>
      <DocHeader
        eyebrow="Getting Started"
        title="Quick Start"
        description="Go from an empty React or Next.js project to a polished, themeable interface in a few minutes."
      />

      <div className="docs-prose mt-8">
        <h2>1. Install the package</h2>
        <CodeBlock code="npm install ylui" title="Terminal" />

        <h2>2. Import the compiled stylesheet</h2>
        <p>
          Add one import to your root layout or application entry. YLUI ships all component styles
          in a single compiled CSS file, so you do not need Tailwind CSS or a CSS-in-JS runtime.
        </p>
        <CodeBlock code={`import "ylui/styles.css";`} title="app/layout.tsx" language="tsx" />

        <h2>3. Build with components</h2>
        <p>
          Import components from the package root. The example below uses a client component
          because it manages form state. <code>Card</code>, <code>Input</code>, <code>Label</code>{" "}
          and <code>Button</code> compose together without any extra providers.
        </p>
        <div className="not-prose mt-5">
          <ComponentPreview code={quickStartCode} minHeight={430}>
            <QuickStartDemo />
          </ComponentPreview>
        </div>

        <h2>4. Add light, dark and system themes</h2>
        <p>
          Wrap your application in <code>ThemeProvider</code> and render <code>ThemeScript</code>{" "}
          once near the top of <code>&lt;body&gt;</code>. The script applies the saved theme before
          first paint, and the provider keeps <code>data-theme</code> on{" "}
          <code>&lt;html&gt;</code> in sync with localStorage and the operating system.
        </p>
        <CodeBlock code={themeCode} title="app/layout.tsx" language="tsx" />

        <Callout tone="tip">
          <strong>Using Next.js App Router?</strong> Keep <code>ThemeScript</code> in your root
          layout and add <code>suppressHydrationWarning</code> to the <code>&lt;html&gt;</code>{" "}
          element. Static components such as <code>Card</code> and <code>Badge</code> can render in
          Server Components; interactive ones like <code>Dialog</code> and <code>Tabs</code>{" "}
          declare their own client boundary automatically.
        </Callout>

        <h2>5. Make it yours</h2>
        <p>
          Override semantic CSS variables, apply a preset accent with{" "}
          <code>createThemeCSS</code>, or customize individual components with{" "}
          <code>className</code>. Continue with the guides below.
        </p>
        <ul>
          <li>
            <a href="/docs/theming">Theming</a> — light, dark, system and custom tokens.
          </li>
          <li>
            <a href="/docs/components">Components</a> — live previews and complete API reference.
          </li>
          <li>
            <a href="/docs/customization">Customization</a> — class merging, <code>asChild</code>{" "}
            and portal containers.
          </li>
        </ul>
      </div>
    </DocArticle>
  );
}
