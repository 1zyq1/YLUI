import type { Metadata } from "next";

import { CodeBlock } from "@/components/code-block";
import { DocArticle, DocHeader } from "@/components/doc-shell";

export const metadata: Metadata = {
  title: "Typography",
  description: "Geist Sans and Geist Mono type scale, weights and custom font tokens for YLUI.",
};

const scale = [
  { token: "4xl", size: "2.25rem", px: "36px", lineHeight: "2.5rem", tracking: "-0.03em", sample: "Design with clarity" },
  { token: "3xl", size: "1.875rem", px: "30px", lineHeight: "2.25rem", tracking: "-0.025em", sample: "Design with clarity" },
  { token: "2xl", size: "1.5rem", px: "24px", lineHeight: "2rem", tracking: "-0.02em", sample: "Build consistent interfaces" },
  { token: "xl", size: "1.25rem", px: "20px", lineHeight: "1.75rem", tracking: "-0.01em", sample: "Build consistent interfaces" },
  { token: "lg", size: "1rem", px: "16px", lineHeight: "1.5rem", tracking: "0", sample: "Components that feel like one family" },
  { token: "md", size: "0.875rem", px: "14px", lineHeight: "1.25rem", tracking: "0", sample: "The quick brown fox jumps over the lazy dog." },
  { token: "sm", size: "0.8125rem", px: "13px", lineHeight: "1.25rem", tracking: "0.005em", sample: "The quick brown fox jumps over the lazy dog." },
  { token: "xs", size: "0.75rem", px: "12px", lineHeight: "1rem", tracking: "0.01em", sample: "The quick brown fox jumps over the lazy dog." },
];

const weights = [
  { value: "400", class: "Regular", usage: "Body copy, menu items, input values" },
  { value: "500", class: "Medium", usage: "Labels, buttons, table headers, navigation" },
  { value: "600", class: "Semibold", usage: "Card titles, section headings, page titles" },
  { value: "700", class: "Bold", usage: "Rare emphasis and marketing headlines" },
];

export default function TypographyPage() {
  return (
    <DocArticle width="5xl">
      <DocHeader
        eyebrow="Foundations"
        title="Typography"
        description="YLUI is designed for Geist Sans and Geist Mono, with a complete system font fallback. Text sizes, line heights, tracking and weights are managed as tokens so every component reads with the same rhythm."
      />

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-[12px] border border-border bg-surface p-6 shadow-[var(--yl-shadow-xs)]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[12px] font-medium tracking-[0.06em] text-muted-foreground uppercase">
              Sans
            </p>
            <code className="font-mono text-[11px] text-muted-foreground">--yl-font-sans</code>
          </div>
          <p className="mt-4 text-[46px] leading-none font-semibold tracking-[-0.045em] text-foreground">
            Aa
          </p>
          <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
            Geist Sans is a modern, geometric sans-serif designed for interfaces. It stays crisp
            at small sizes and feels calm at display sizes.
          </p>
          <p className="mt-3 text-[12px] text-muted-foreground">
            Used for all UI, body copy and headings.
          </p>
        </div>

        <div className="rounded-[12px] border border-border bg-surface p-6 shadow-[var(--yl-shadow-xs)]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[12px] font-medium tracking-[0.06em] text-muted-foreground uppercase">
              Mono
            </p>
            <code className="font-mono text-[11px] text-muted-foreground">--yl-font-mono</code>
          </div>
          <p className="mt-4 font-mono text-[42px] leading-none font-medium tracking-[-0.04em] text-foreground">
            {"{ }"}
          </p>
          <p className="mt-4 font-mono text-[13px] leading-6 text-muted-foreground">
            npm install ylui
            <br />
            data-theme=&quot;dark&quot;
          </p>
          <p className="mt-3 text-[12px] text-muted-foreground">
            Used for code, tokens, shortcuts and version labels.
          </p>
        </div>
      </div>

      <div className="docs-prose mt-10">
        <h2>Type scale</h2>
        <p>
          Each step is available as CSS variables for size, line height and tracking — for example{" "}
          <code>--yl-text-md-size</code>, <code>--yl-text-md-leading</code> and{" "}
          <code>--yl-text-md-tracking</code>.
        </p>
      </div>

      <div className="mt-5 overflow-hidden rounded-[12px] border border-border bg-background shadow-[var(--yl-shadow-xs)]">
        {scale.map((step) => (
          <div
            key={step.token}
            className="grid gap-3 border-b border-border p-5 last:border-b-0 lg:grid-cols-[190px_1fr] lg:items-center"
          >
            <div>
              <p className="font-mono text-[12px] font-medium text-foreground">
                text-{step.token}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                {step.px} / {parseFloat(step.lineHeight) * 16}px · {step.tracking}
              </p>
            </div>
            <p
              className="min-w-0 text-foreground"
              style={{
                fontSize: `var(--yl-text-${step.token}-size)`,
                lineHeight: `var(--yl-text-${step.token}-leading)`,
                letterSpacing: `var(--yl-text-${step.token}-tracking)`,
                fontWeight: ["4xl", "3xl", "2xl", "xl"].includes(step.token) ? 600 : 400,
                overflowWrap: "anywhere",
              }}
            >
              {step.sample}
            </p>
          </div>
        ))}
      </div>

      <div className="docs-prose mt-10">
        <h2>Font weights</h2>
        <p>
          Four weights cover every interface need. Buttons, labels and navigation use medium (500);
          titles use semibold (600); regular (400) is reserved for body text and values.
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {weights.map((weight) => (
          <div
            key={weight.value}
            className="rounded-[10px] border border-border bg-surface p-4 shadow-[var(--yl-shadow-xs)]"
          >
            <div className="flex items-center justify-between gap-3">
              <p
                className="text-[20px] tracking-[-0.02em] text-foreground"
                style={{ fontWeight: Number(weight.value) }}
              >
                {weight.class}
              </p>
              <code className="font-mono text-[11px] text-muted-foreground">
                --yl-font-weight-{weight.class.toLowerCase()}
              </code>
            </div>
            <p className="mt-1.5 text-[12.5px] text-muted-foreground">{weight.usage}</p>
          </div>
        ))}
      </div>

      <div className="docs-prose mt-10">
        <h2>Font stack</h2>
        <p>
          The default sans stack is <code>&quot;Geist&quot;, &quot;Geist Sans&quot;, ui-sans-serif,
          system-ui, -apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, sans-serif</code>. The
          docs site loads Geist through the <code>geist</code> font package; applications can load
          Geist with <code>next/font</code>, a local file or any font host. If Geist is unavailable,
          the system UI font is used automatically.
        </p>

        <h2>Custom fonts</h2>
        <p>
          Set the font tokens once and every component follows. With Next.js fonts, pass the CSS
          variable exposed by the loader:
        </p>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <CodeBlock
          title="app/layout.tsx"
          language="tsx"
          code={`
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "ylui/styles.css";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={GeistSans.variable + " " + GeistMono.variable}>
      <body>{children}</body>
    </html>
  );
}
`}
        />
        <CodeBlock
          title="globals.css"
          language="css"
          code={`
:root {
  --yl-font-sans: var(--font-geist-sans), "Geist", ui-sans-serif, system-ui, sans-serif;
  --yl-font-mono: var(--font-geist-mono), "Geist Mono", ui-monospace, monospace;
}

/* Or scope a custom font to a subtree */
[data-yl-theme="editorial"] {
  --yl-font-sans: "Inter", system-ui, sans-serif;
}
`}
        />
      </div>

      <div className="docs-prose mt-10">
        <h2>Guidelines</h2>
        <ul>
          <li>
            <strong>Keep line length comfortable.</strong> Body copy works best between 55 and 75
            characters per line. Use <code>max-w-2xl</code> or <code>max-w-3xl</code> for prose.
          </li>
          <li>
            <strong>Use tracking intentionally.</strong> Display sizes tighten up to{" "}
            <code>-0.035em</code>; small text opens slightly for legibility.
          </li>
          <li>
            <strong>Do not skip heading levels.</strong> Use one <code>h1</code> per page and keep
            document outline order in mind for both SEO and screen readers.
          </li>
          <li>
            <strong>Prefer tokens over magic numbers.</strong> Component sizes already pair each
            font size with a matching line height.
          </li>
        </ul>
      </div>
    </DocArticle>
  );
}
